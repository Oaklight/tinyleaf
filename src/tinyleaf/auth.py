"""Persistent, panel-managed API authentication state.

Explicit CLI/environment tokens always take precedence. This module never
returns token values through status APIs and writes panel state as owner-only
JSON using an atomic replace.
"""

import json
import os
import re
import secrets
import threading

AUTH_FILE = "auth.json"
_TOKEN_RE = re.compile(r"[A-Za-z0-9._~+/=-]{16,}")
_lock = threading.Lock()


def validate_token(token):
    """Return an error for an unsafe token, or None when it is valid."""
    if not token:
        return None
    if _TOKEN_RE.fullmatch(token):
        return None
    return "invalid API token: use at least 16 ASCII characters from A-Z a-z 0-9 . _ ~ + / = -"


def generate_token():
    """Return a URL-safe token with 256 bits of entropy."""
    return secrets.token_urlsafe(32)


def _path(config_dir):
    return os.path.join(config_dir, AUTH_FILE)


def load_panel_auth(config_dir):
    """Read panel state, rejecting malformed or unsafe persisted values."""
    try:
        with open(_path(config_dir), encoding="utf-8") as file:
            state = json.load(file)
    except FileNotFoundError:
        return {"enabled": False, "token": ""}
    except (OSError, json.JSONDecodeError) as exc:
        raise ValueError("invalid API auth state") from exc

    if not isinstance(state, dict) or not isinstance(state.get("enabled"), bool):
        raise ValueError("invalid API auth state")
    token = state.get("token", "")
    if not isinstance(token, str) or validate_token(token):
        raise ValueError("invalid API auth state")
    if state["enabled"] and not token:
        raise ValueError("invalid API auth state")
    return {"enabled": state["enabled"], "token": token if state["enabled"] else ""}


def save_panel_auth(config_dir, enabled, token=""):
    """Atomically persist panel state with owner-only permissions."""
    if enabled and validate_token(token):
        raise ValueError(validate_token(token))
    state = {"enabled": bool(enabled), "token": token if enabled else ""}
    path = _path(config_dir)
    tmp_path = f"{path}.{os.getpid()}.tmp"
    with _lock:
        os.makedirs(config_dir, exist_ok=True)
        try:
            fd = os.open(tmp_path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as file:
                json.dump(state, file, indent=2)
                file.write("\n")
                file.flush()
                os.fsync(file.fileno())
            os.replace(tmp_path, path)
            os.chmod(path, 0o600)
        finally:
            try:
                os.remove(tmp_path)
            except FileNotFoundError:
                pass


def resolve_token(config_dir, launch_token=""):
    """Return (token, source), with explicit launch configuration taking priority."""
    if launch_token:
        return launch_token, "launch"
    state = load_panel_auth(config_dir)
    return (state["token"] if state["enabled"] else ""), "panel"
