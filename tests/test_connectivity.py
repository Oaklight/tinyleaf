"""Validation for externally managed public connectivity profiles."""

import http.client
import http.server
import socket
import subprocess
import sys
import threading

import pytest

from tinyleaf import connectivity


def test_https_origin_is_normalized():
    assert (
        connectivity.validate_public_origin("https://editor.example.com/")
        == "https://editor.example.com"
    )


@pytest.mark.parametrize(
    "origin",
    [
        "http://editor.example.com",
        "https://editor.example.com/path",
        "https://user:pass@example.com",
        "",
    ],
)
def test_unsafe_origins_are_rejected(origin):
    with pytest.raises(connectivity.ConnectivityError):
        connectivity.validate_public_origin(origin)


def test_public_profile_requires_loopback_https_launch_token_and_no_insecure_flag():
    provider = connectivity.validate_public_profile(
        "127.0.0.1", 14159, "https://editor.example.com", "launch", False, "reverse-tunnel"
    )
    exposure = provider.start()
    assert exposure.target == "127.0.0.1:14159"
    assert exposure.public_origin == "https://editor.example.com"
    assert provider.is_alive() is False
    provider.close()
    assert provider.exposure.status == "closed"


@pytest.mark.parametrize("host", ["0.0.0.0", "::", "192.0.2.1"])
def test_public_profile_rejects_non_loopback_bind(host):
    with pytest.raises(connectivity.ConnectivityError):
        connectivity.validate_public_profile(
            host, 14159, "https://editor.example.com", "launch", False, "reverse-tunnel"
        )


def test_public_profile_rejects_insecure_or_panel_managed_auth():
    with pytest.raises(connectivity.ConnectivityError):
        connectivity.validate_public_profile(
            "127.0.0.1", 14159, "https://editor.example.com", "launch", True, "reverse-tunnel"
        )
    with pytest.raises(connectivity.ConnectivityError):
        connectivity.validate_public_profile(
            "127.0.0.1", 14159, "https://editor.example.com", "panel", False, "reverse-tunnel"
        )


class _Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"{self.path}|{self.headers.get('Host', '')}".encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def _http_server():
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), _Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, thread


def test_loopback_relay_forwards_http_and_closes_cleanly():
    target, target_thread = _http_server()
    provider = connectivity.ReverseTunnelProvider(
        "127.0.0.1", target.server_address[1], "https://editor.example.com", 0
    )
    try:
        exposure = provider.start()
        connection = http.client.HTTPConnection("127.0.0.1", exposure.ingress_port, timeout=3)
        connection.request("GET", "/api/health", headers={"Host": "editor.example.com"})
        response = connection.getresponse()
        body = response.read().decode()
        connection.close()

        assert response.status == 200
        assert body == "/api/health|editor.example.com"
        assert exposure.target == f"127.0.0.1:{exposure.ingress_port}"
        assert provider.is_alive() is True
    finally:
        provider.close()
        target.shutdown()
        target.server_close()
        target_thread.join(timeout=2)

    assert provider.is_alive() is False
    with pytest.raises(OSError):
        socket.create_connection(("127.0.0.1", exposure.ingress_port), timeout=0.2)


def test_relay_enforces_connection_limit():
    target, target_thread = _http_server()
    provider = connectivity.ReverseTunnelProvider(
        "127.0.0.1", target.server_address[1], "https://editor.example.com", 0, max_connections=1
    )
    first = None
    try:
        exposure = provider.start()
        first = socket.create_connection(("127.0.0.1", exposure.ingress_port), timeout=2)
        first.sendall(b"GET /slow HTTP/1.1\r\nHost: editor.example.com\r\n")
        second = socket.create_connection(("127.0.0.1", exposure.ingress_port), timeout=2)
        second.sendall(b"GET / HTTP/1.1\r\nHost: editor.example.com\r\n\r\n")
        response = second.recv(4096)
        second.close()
        assert b"503 Service Unavailable" in response
    finally:
        if first is not None:
            first.close()
        provider.close()
        target.shutdown()
        target.server_close()
        target_thread.join(timeout=2)


def test_relay_reports_target_failure():
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
    sock.close()
    provider = connectivity.ReverseTunnelProvider(
        "127.0.0.1", port, "https://editor.example.com", 0
    )
    try:
        provider.start()
        assert provider.is_alive() is False
    finally:
        provider.close()


def test_cli_rejects_public_options_without_public_profile():
    result = subprocess.run(
        [sys.executable, "-m", "tinyleaf.cli", "--public-origin", "https://editor.example.com"],
        capture_output=True,
        text=True,
        timeout=10,
    )
    assert result.returncode != 0
    assert "require --public-profile" in result.stderr


def test_cli_help_includes_public_profile_options():
    result = subprocess.run(
        [sys.executable, "-m", "tinyleaf.cli", "--help"],
        capture_output=True,
        text=True,
        timeout=10,
    )
    assert result.returncode == 0
    assert "--public-profile" in result.stdout
    assert "--public-origin" in result.stdout
