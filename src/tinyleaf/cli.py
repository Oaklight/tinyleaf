"""CLI entry point for tinyleaf."""

import argparse
import json
import logging
import os
import shutil
import socket
import sys
import webbrowser
from urllib.parse import urlsplit

from tinyleaf import __version__, auth, connectivity, registry
from tinyleaf.server import run_server

DEFAULT_CONFIG_DIR = os.path.join(os.path.expanduser("~"), ".config", "tinyleaf")
DEFAULT_PORT = 14159
DEFAULT_HOST = "127.0.0.1"

_LOG_LEVELS = {"DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"}


def _get_pypi_latest(pkg: str = "tinyleaf") -> str | None:
    """Query PyPI for the latest stable version of a package.

    Returns:
        Version string or None if the query fails.
    """
    import json
    import urllib.request

    try:
        url = f"https://pypi.org/pypi/{pkg}/json"
        req = urllib.request.Request(url, headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=5) as resp:
            data = json.loads(resp.read())
            return data.get("info", {}).get("version")
    except Exception:
        return None


def _parse_version(v: str) -> tuple[int, ...]:
    """Parse a version string like '0.4.0' into a comparable tuple."""
    return tuple(int(x) for x in v.split(".") if x.isdigit())


def _print_version():
    """Print version with update check."""
    print(f"tinyleaf {__version__}")
    latest = _get_pypi_latest()
    if latest is None:
        print("  (could not check for updates)")
    elif _parse_version(latest) > _parse_version(__version__):
        print(f"  Update available: {__version__} → {latest}")
        print("  Run: pip install --upgrade tinyleaf")
    else:
        print("  ✓ up to date")


def _check_port_available(host: str, port: int):
    """Exit with a clean message if the port is already in use."""
    import errno
    import socket

    info = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    if not info:
        print(f"Error: cannot resolve host {host!r}.", file=sys.stderr)
        sys.exit(1)

    af, socktype, proto, _canonname, sa = info[0]
    try:
        with socket.socket(af, socktype, proto) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            s.bind(sa)
    except OSError as e:
        if e.errno == errno.EADDRINUSE:
            print(
                f"Error: port {port} is already in use. Use --port to specify a different port.",
                file=sys.stderr,
            )
        else:
            print(f"Error: cannot bind to {host}:{port}: {e}", file=sys.stderr)
        sys.exit(1)


def _is_loopback(host: str) -> bool:
    """Return True for loopback addresses and ``localhost``."""
    import ipaddress

    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return host == "localhost"


def _resolve_browse_roots(explicit, project_path, projects_dir):
    """Resolve the directories the file browser may access.

    Explicit ``--browse-root`` values replace the defaults. Otherwise the
    browser may access the home directory plus the active project (single
    mode) and the legacy ``--projects-dir``. Those are paths tinyleaf already
    serves, so the Open Folder dialog can reach them without an extra flag.

    Args:
        explicit: Values from ``--browse-root`` (None or a list).
        project_path: Active project in single mode, else None.
        projects_dir: Legacy projects directory, else None.

    Returns:
        Absolute directory paths, in priority order.
    """
    if explicit:
        return [os.path.abspath(os.path.expanduser(path)) for path in explicit]

    roots = [os.path.abspath(os.path.expanduser("~"))]
    for extra in (project_path, projects_dir):
        if not extra:
            continue
        path = os.path.abspath(os.path.expanduser(extra))
        if os.path.isdir(path) and path not in roots:
            roots.append(path)
    return roots


def _auth_policy_error(host: str, token: str, insecure_no_auth: bool) -> str | None:
    """Return an error when a bind would expose an unauthenticated API."""
    if _is_loopback(host) or token or insecure_no_auth:
        return None
    return (
        f"refusing to bind to {host} without an API token. "
        "Pass --token or set TINYLEAF_TOKEN, or pass --insecure-no-auth."
    )


def _validate_token(token: str) -> str | None:
    """Backward-compatible wrapper around the shared token validator."""
    return auth.validate_token(token)


def _resolve_port(host: str, port: int) -> int:
    """Return ``port``, resolving ``0`` to a free port before startup."""
    if port:
        return port
    info = socket.getaddrinfo(host, 0, type=socket.SOCK_STREAM)
    af, socktype, proto, _canonname, sa = info[0]
    with socket.socket(af, socktype, proto) as sock:
        sock.bind(sa)
        return sock.getsockname()[1]


def _configure_logging(log_file: str | None, level: str) -> None:
    """Send logs to stderr and, when given, to a file."""
    handlers: list[logging.Handler] = [logging.StreamHandler()]
    if log_file:
        handlers.append(logging.FileHandler(log_file, encoding="utf-8"))
    logging.basicConfig(
        level=getattr(logging, level),
        handlers=handlers,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
        force=True,
    )


def _startup_payload(mode, url, host, port, use_docker, config_dir, read_only):
    """Build the machine-readable startup object for ``--json``."""
    return {
        "status": "ok",
        "mode": mode,
        "url": url,
        "host": host,
        "port": port,
        "pid": os.getpid(),
        "version": __version__,
        "docker": bool(use_docker),
        "config_dir": config_dir,
        "read_only": bool(read_only),
    }


def _write_pid_file(path: str) -> None:
    with open(path, "w", encoding="utf-8") as pid_file:
        pid_file.write(f"{os.getpid()}\n")


def _remove_pid_file(path: str) -> None:
    try:
        os.remove(path)
    except FileNotFoundError:
        pass


def main():
    parser = argparse.ArgumentParser(
        prog="tinyleaf",
        description="Lightweight web-based LaTeX editor",
    )
    parser.add_argument(
        "-V",
        "--version",
        action="store_true",
        help="Show version and check for updates",
    )
    parser.add_argument(
        "project_path",
        nargs="?",
        help="Single project directory to open",
    )
    parser.add_argument(
        "--projects-dir",
        metavar="DIR",
        help="Legacy: migrate subdirs into registry, then use registry mode",
    )
    parser.add_argument(
        "--config-dir",
        metavar="DIR",
        default=DEFAULT_CONFIG_DIR,
        help=f"Config directory for project registry (default: {DEFAULT_CONFIG_DIR})",
    )
    parser.add_argument(
        "--browse-root",
        metavar="DIR",
        action="append",
        help=(
            "Directory the file browser may access (repeatable; default: $HOME, "
            "the active project, and --projects-dir)"
        ),
    )
    parser.add_argument(
        "--token",
        help="API token for non-loopback binds (default: TINYLEAF_TOKEN)",
    )
    parser.add_argument(
        "--token-file",
        metavar="FILE",
        help="Read the API token from a file instead of the command line",
    )
    parser.add_argument(
        "--allowed-host",
        metavar="HOST",
        action="append",
        help="Additional hostname to accept; any port is ignored (repeatable)",
    )
    parser.add_argument(
        "--read-only",
        action="store_true",
        help="Reject every mutating API request",
    )
    parser.add_argument(
        "--public-profile",
        action="store_true",
        help="Require authenticated HTTPS ingress and protect UI/static assets",
    )
    parser.add_argument(
        "--connectivity",
        choices=["reverse-tunnel"],
        help="Externally managed ingress type for --public-profile",
    )
    parser.add_argument(
        "--public-origin",
        help="HTTPS origin of the externally managed ingress",
    )
    parser.add_argument(
        "--ingress-port",
        type=int,
        help="Loopback port for the reverse relay (0 assigns a free port)",
    )
    parser.add_argument(
        "--insecure-no-auth",
        action="store_true",
        help="Allow a non-loopback bind without a token (not recommended)",
    )
    parser.add_argument(
        "--json",
        action="store_true",
        help="Print one JSON startup object to stdout; do not open a browser",
    )
    parser.add_argument(
        "--print-url",
        action="store_true",
        help="Print only the server URL to stdout; do not open a browser",
    )
    parser.add_argument(
        "--pid-file",
        metavar="PATH",
        help="Write the server PID to PATH and remove it on clean exit",
    )
    parser.add_argument(
        "--log-file",
        metavar="PATH",
        help="Also write logs to PATH",
    )
    parser.add_argument(
        "--log-level",
        default=os.environ.get("TINYLEAF_LOG_LEVEL", "INFO"),
        metavar="LEVEL",
        help="Log level: DEBUG, INFO, WARNING, ERROR, CRITICAL (default: INFO)",
    )
    parser.add_argument(
        "--docker",
        action=argparse.BooleanOptionalAction,
        default=True,
        help="Use Docker for compilation (default: enabled)",
    )
    parser.add_argument(
        "--image",
        default="oaklight/texlive:alpine-science-cn",
        help="Docker image to use (default: oaklight/texlive:alpine-science-cn)",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=int(os.environ.get("TINYLEAF_PORT", DEFAULT_PORT)),
        help=f"Server port (default: {DEFAULT_PORT}, env: TINYLEAF_PORT)",
    )
    parser.add_argument(
        "--host",
        default=os.environ.get("TINYLEAF_HOST", DEFAULT_HOST),
        help=f"Server host (default: {DEFAULT_HOST}, env: TINYLEAF_HOST)",
    )
    parser.add_argument(
        "--no-browser",
        action="store_true",
        help="Don't auto-open browser on start",
    )
    parser.add_argument(
        "--ssl-cert",
        metavar="FILE",
        help="TLS certificate file; enables HTTPS",
    )
    parser.add_argument(
        "--ssl-key",
        metavar="FILE",
        help="TLS private key file (optional if the certificate file contains it)",
    )

    args = parser.parse_args()

    if not args.public_profile and (
        args.connectivity or args.public_origin or args.ingress_port is not None
    ):
        parser.error("--connectivity, --public-origin, and --ingress-port require --public-profile")
    if args.public_profile and not args.connectivity:
        parser.error("--public-profile requires --connectivity reverse-tunnel")

    if args.version:
        _print_version()
        sys.exit(0)

    if args.json and args.print_url:
        parser.error("--json and --print-url are mutually exclusive")
    args.log_level = args.log_level.upper()
    if args.log_level not in _LOG_LEVELS:
        parser.error(f"invalid --log-level: {args.log_level}")
    try:
        _configure_logging(args.log_file, args.log_level)
    except OSError as exc:
        print(f"Error: cannot open --log-file: {exc}", file=sys.stderr)
        sys.exit(1)

    port = _resolve_port(args.host, args.port)

    # Validate TLS options
    if args.ssl_key and not args.ssl_cert:
        parser.error("--ssl-key requires --ssl-cert")
    if args.ssl_cert and not os.path.isfile(args.ssl_cert):
        print(f"Error: TLS certificate not found: {args.ssl_cert}", file=sys.stderr)
        sys.exit(1)
    if args.ssl_key and not os.path.isfile(args.ssl_key):
        print(f"Error: TLS private key not found: {args.ssl_key}", file=sys.stderr)
        sys.exit(1)

    if args.token and args.token_file:
        parser.error("--token and --token-file are mutually exclusive")
    token = args.token or os.environ.get("TINYLEAF_TOKEN", "")
    if args.token_file:
        try:
            with open(args.token_file, encoding="utf-8") as token_file:
                token = token_file.read().strip()
        except OSError as exc:
            print(f"Error: cannot read --token-file: {exc}", file=sys.stderr)
            sys.exit(1)
        if not token:
            print("Error: --token-file is empty", file=sys.stderr)
            sys.exit(1)

    # Validate
    if args.project_path and args.projects_dir:
        parser.error("Cannot specify both project_path and --projects-dir")

    config_dir = os.path.abspath(args.config_dir)
    registry.ensure_config_dir(config_dir)
    try:
        token, token_source = auth.resolve_token(config_dir, token)
    except ValueError as exc:
        print(
            f"Error: {exc}; fix or remove {os.path.join(config_dir, auth.AUTH_FILE)}",
            file=sys.stderr,
        )
        sys.exit(1)
    token_error = _validate_token(token)
    if token_error:
        print(f"Error: {token_error}", file=sys.stderr)
        sys.exit(1)
    policy_error = _auth_policy_error(args.host, token, args.insecure_no_auth)
    if policy_error:
        print(f"Error: {policy_error}", file=sys.stderr)
        sys.exit(1)
    exposure = None
    if args.public_profile:
        try:
            provider = connectivity.validate_public_profile(
                args.host,
                port,
                args.public_origin,
                token_source,
                args.insecure_no_auth,
                args.connectivity,
                args.ingress_port,
            )
            exposure = provider.start()
        except connectivity.ConnectivityError as exc:
            print(f"Error: {exc}", file=sys.stderr)
            sys.exit(1)

    # Determine mode
    if args.project_path:
        mode = "single"
        project_path = os.path.abspath(args.project_path)
        if not os.path.isdir(project_path):
            print(f"Error: '{project_path}' is not a directory", file=sys.stderr)
            sys.exit(1)
    else:
        mode = "multi"
        project_path = None

        # Backward compat: migrate --projects-dir subdirs into registry
        if args.projects_dir:
            projects_dir = os.path.abspath(args.projects_dir)
            if os.path.isdir(projects_dir):
                count = _migrate_projects_dir(config_dir, projects_dir)
                if count:
                    print(
                        f"  Migrated {count} project(s) from {projects_dir}",
                        file=sys.stderr,
                    )

    # Auto-download vendor JS modules on first start
    from tinyleaf import vendor

    vendor_dir = os.path.join(config_dir, "vendor")
    if not vendor.is_vendor_available(config_dir):
        proxy = vendor.load_proxy(config_dir)
        if proxy:
            print(f"  Using proxy: {proxy}", file=sys.stderr)

        def _progress(done, total, name):
            print(
                f"\r  Downloading JS modules... {done}/{total}\033[K",
                end="",
                flush=True,
                file=sys.stderr,
            )

        try:
            vendor.download_vendor(vendor_dir, proxy=proxy, progress=_progress)
            print("\r  JS modules ready\033[K", file=sys.stderr)
        except Exception as e:
            print(file=sys.stderr)
            print(f"  Warning: failed to download JS modules: {e}", file=sys.stderr)
            print("  Editor will try CDN as fallback", file=sys.stderr)

    # Check compilation backend
    use_docker = args.docker
    if not use_docker and not shutil.which("latexmk"):
        print(
            "Warning: 'latexmk' not found in PATH. Add --docker to use Docker for compilation.",
            file=sys.stderr,
        )
        print("Continuing anyway — compilation will fail without latexmk.", file=sys.stderr)

    if use_docker and not shutil.which("docker"):
        print("Error: --docker specified but 'docker' not found in PATH", file=sys.stderr)
        sys.exit(1)

    browse_roots = _resolve_browse_roots(args.browse_root, project_path, args.projects_dir)
    for root in browse_roots:
        if not os.path.isdir(root):
            print(f"Error: --browse-root is not a directory: {root}", file=sys.stderr)
            sys.exit(1)

    allowed_hosts = list(args.allowed_host or [])
    if exposure:
        allowed_hosts.append(urlsplit(exposure.public_origin).netloc)

    config = {
        "mode": mode,
        "project_path": project_path,
        "config_dir": config_dir,
        "use_docker": use_docker,
        "docker_image": args.image,
        "host": args.host,
        "port": port,
        "ssl_cert": args.ssl_cert,
        "ssl_key": args.ssl_key,
        "browse_roots": browse_roots,
        "token": token,
        "token_source": token_source,
        "allow_insecure": args.insecure_no_auth,
        "public_profile": args.public_profile,
        "public_origin": exposure.public_origin if exposure else None,
        "connectivity": exposure,
        "allowed_hosts": allowed_hosts,
        "read_only": args.read_only,
    }

    scheme = "https" if args.ssl_cert else "http"
    url = f"{scheme}://{args.host}:{port}"

    _check_port_available(args.host, port)

    if not _is_loopback(args.host) and not token:
        print(
            f"Warning: --insecure-no-auth is set. Binding to {args.host} "
            "exposes project files and compile controls without authentication.",
            file=sys.stderr,
        )

    if args.pid_file:
        try:
            _write_pid_file(args.pid_file)
        except OSError as exc:
            print(f"Error: cannot write --pid-file: {exc}", file=sys.stderr)
            sys.exit(1)

    if args.json:
        print(
            json.dumps(
                _startup_payload(
                    mode,
                    url,
                    args.host,
                    port,
                    use_docker,
                    config_dir,
                    args.read_only,
                )
            ),
            flush=True,
        )
    elif args.print_url:
        print(url, flush=True)
    else:
        print(f"Starting tinyleaf ({mode} mode)")
        if use_docker:
            print(f"  Compiler: Docker ({args.image})")
        else:
            print("  Compiler: local latexmk")
        if mode == "single":
            print(f"  Project:  {project_path}")
        else:
            print(f"  Config:   {config_dir}")
        if args.ssl_cert:
            print(f"  TLS:      {args.ssl_cert}")
        if token:
            print("  Auth:     bearer token or session cookie")
        if args.read_only:
            print("  Read-only: yes")
        print(f"  URL:      {url}")

    if not (args.no_browser or args.json or args.print_url or exposure):
        webbrowser.open(url)

    try:
        run_server(config)
    finally:
        if exposure:
            provider.close()
        if args.pid_file:
            _remove_pid_file(args.pid_file)


def _migrate_projects_dir(config_dir, projects_dir):
    """Migrate subdirectories of a projects dir into the registry."""
    count = 0
    for entry in sorted(os.listdir(projects_dir)):
        full = os.path.join(projects_dir, entry)
        if not os.path.isdir(full) or entry.startswith("."):
            continue
        try:
            registry.register_project(config_dir, entry, full)
            count += 1
        except ValueError:
            pass  # name collision, skip
    return count


if __name__ == "__main__":
    main()
