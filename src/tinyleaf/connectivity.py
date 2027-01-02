"""Validated connectivity profiles and an optional loopback TCP relay.

No public tunnel is created by default. A reverse-tunnel relay starts only
when an ingress port is explicitly configured. The application and relay
sockets must remain loopback-only, and the public origin must use HTTPS.
"""

from dataclasses import dataclass
import ipaddress
import selectors
import socket
import socketserver
import threading
from typing import cast
from urllib.parse import urlsplit


class ConnectivityError(ValueError):
    """Raised when a connectivity profile is unsafe or incomplete."""


@dataclass(frozen=True)
class Exposure:
    public_origin: str
    target: str
    status: str = "configured"
    ingress_port: int | None = None


def _is_loopback(host):
    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return host == "localhost"


def validate_public_origin(origin):
    """Return a normalized HTTPS origin or raise ConnectivityError."""
    if not origin:
        raise ConnectivityError("--public-origin is required in public mode")
    parsed = urlsplit(origin)
    if parsed.scheme != "https" or not parsed.netloc:
        raise ConnectivityError("public origin must be an HTTPS URL")
    if parsed.query or parsed.fragment or parsed.path not in ("", "/"):
        raise ConnectivityError("public origin must not include a path, query, or fragment")
    if parsed.username or parsed.password:
        raise ConnectivityError("public origin must not include credentials")
    try:
        parsed.port
    except ValueError as exc:
        raise ConnectivityError("public origin has an invalid port") from exc
    return f"https://{parsed.netloc}"


class _RelayServer(socketserver.ThreadingTCPServer):
    daemon_threads = True
    allow_reuse_address = True
    block_on_close = False
    target_host: str
    target_port: int
    connection_slots: threading.BoundedSemaphore


class _RelayHandler(socketserver.BaseRequestHandler):
    """Relay raw TCP streams with bounded connections and idle timeouts."""

    def handle(self) -> None:
        server = cast(_RelayServer, self.server)
        if not server.connection_slots.acquire(blocking=False):
            try:
                self.request.sendall(
                    b"HTTP/1.1 503 Service Unavailable\r\n"
                    b"Content-Length: 0\r\nConnection: close\r\n\r\n"
                )
            except OSError:
                pass
            return

        target = None
        try:
            target = socket.create_connection((server.target_host, server.target_port), timeout=10)
            self.request.settimeout(30)
            target.settimeout(30)
            self._relay(target)
        except (OSError, TimeoutError):
            pass
        finally:
            if target is not None:
                target.close()
            server.connection_slots.release()

    def _relay(self, target: socket.socket) -> None:
        client = cast(socket.socket, self.request)
        with selectors.DefaultSelector() as selector:
            selector.register(client, selectors.EVENT_READ, "client")
            selector.register(target, selectors.EVENT_READ, "target")
            open_streams = 2
            while open_streams:
                events = selector.select(timeout=30)
                if not events:
                    break
                for key, _ in events:
                    source = cast(socket.socket, key.fileobj)
                    destination = target if source is client else client
                    data = source.recv(64 * 1024)
                    if data:
                        destination.sendall(data)
                        continue
                    selector.unregister(source)
                    open_streams -= 1
                    try:
                        destination.shutdown(socket.SHUT_WR)
                    except OSError:
                        pass


class ReverseTunnelProvider:
    """Manage an optional loopback relay for an externally managed ingress."""

    name = "reverse-tunnel"

    def __init__(self, host, port, public_origin, ingress_port=None, max_connections=32):
        self.host = host
        self.port = port
        self.public_origin = validate_public_origin(public_origin)
        self.ingress_port = ingress_port
        self.max_connections = max_connections
        self.exposure = None
        self._relay_server = None
        self._relay_thread = None

    def validate(self):
        if not _is_loopback(self.host):
            raise ConnectivityError("public mode requires a loopback application bind")
        if not isinstance(self.port, int) or not 1 <= self.port <= 65535:
            raise ConnectivityError("invalid application port")
        if self.ingress_port is not None and (
            not isinstance(self.ingress_port, int) or not 0 <= self.ingress_port <= 65535
        ):
            raise ConnectivityError("invalid ingress port")
        if not isinstance(self.max_connections, int) or not 1 <= self.max_connections <= 256:
            raise ConnectivityError("invalid connection limit")
        return self

    def start(self):
        """Start the optional relay, or only record an unopened configuration."""
        self.validate()
        if self.ingress_port is None:
            self.exposure = Exposure(
                public_origin=self.public_origin,
                target=f"127.0.0.1:{self.port}",
                status="configured",
            )
            return self.exposure

        try:
            server = _RelayServer(("127.0.0.1", self.ingress_port), _RelayHandler)
            server.target_host = self.host
            server.target_port = self.port
            server.connection_slots = threading.BoundedSemaphore(self.max_connections)
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            self._relay_server = server
            self._relay_thread = thread
            ingress_port = server.server_address[1]
            self.exposure = Exposure(
                public_origin=self.public_origin,
                target=f"127.0.0.1:{ingress_port}",
                status="listening",
                ingress_port=ingress_port,
            )
            thread.start()
        except OSError as exc:
            self.close()
            raise ConnectivityError(f"failed to start loopback relay: {exc}") from exc
        return self.exposure

    def close(self):
        server = self._relay_server
        thread = self._relay_thread
        self._relay_server = None
        self._relay_thread = None
        if server is not None:
            if thread is not None and thread.is_alive():
                server.shutdown()
            server.server_close()
        if thread is not None and thread.is_alive():
            thread.join(timeout=2)
        if self.exposure:
            self.exposure = Exposure(
                public_origin=self.exposure.public_origin,
                target=self.exposure.target,
                status="closed",
                ingress_port=self.exposure.ingress_port,
            )

    def is_alive(self):
        """Check both the relay thread and a fresh loopback target connection."""
        thread = self._relay_thread
        if (
            thread is None
            or not thread.is_alive()
            or not self.exposure
            or self.exposure.status != "listening"
        ):
            return False
        try:
            with socket.create_connection((self.host, self.port), timeout=0.25):
                return True
        except OSError:
            return False


def validate_public_profile(
    host, port, public_origin, token_source, insecure, connectivity, ingress_port=None
):
    """Validate CLI public-profile options before opening any socket."""
    if connectivity != "reverse-tunnel":
        raise ConnectivityError("public mode requires --connectivity reverse-tunnel")
    if insecure:
        raise ConnectivityError("--insecure-no-auth is forbidden in public mode")
    if token_source != "launch":
        raise ConnectivityError("public mode requires a launch-managed API token")
    return ReverseTunnelProvider(host, port, public_origin, ingress_port).validate()
