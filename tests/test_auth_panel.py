"""Panel-managed API authentication persistence and endpoint security."""

import json
import os
import stat

import pytest

from tinyleaf import auth, server
from tinyleaf._vendor.httpserver import HTTPException, Request

TOKEN = "0123456789abcdef0123456789abcdef"
NEW_TOKEN = "abcdef0123456789abcdef0123456789"


def _request(method="GET", body=None, client="127.0.0.1"):
    payload = b"" if body is None else json.dumps(body).encode()
    return Request(
        method,
        "/api/auth/settings",
        "",
        {"host": "127.0.0.1:14159"},
        payload,
        (client, 1234),
        server.app,
    )


@pytest.fixture
def config(tmp_path, monkeypatch):
    value = {
        "host": "127.0.0.1",
        "config_dir": str(tmp_path),
        "token": "",
        "token_source": "panel",
        "allow_insecure": False,
        "read_only": False,
        "ssl_cert": None,
        "allowed_hosts": [],
    }
    monkeypatch.setattr(server, "_config", value)
    return value


def test_auth_file_is_owner_only_and_disable_clears_token(tmp_path):
    auth.save_panel_auth(str(tmp_path), True, TOKEN)
    path = tmp_path / auth.AUTH_FILE
    assert stat.S_IMODE(path.stat().st_mode) == 0o600
    assert auth.load_panel_auth(str(tmp_path)) == {"enabled": True, "token": TOKEN}

    auth.save_panel_auth(str(tmp_path), False)

    assert auth.load_panel_auth(str(tmp_path)) == {"enabled": False, "token": ""}
    assert TOKEN not in path.read_text(encoding="utf-8")
    assert stat.S_IMODE(path.stat().st_mode) == 0o600


def test_launch_token_takes_precedence_over_panel(tmp_path):
    auth.save_panel_auth(str(tmp_path), True, TOKEN)
    assert auth.resolve_token(str(tmp_path), NEW_TOKEN) == (NEW_TOKEN, "launch")
    assert auth.resolve_token(str(tmp_path), "") == (TOKEN, "panel")


def test_invalid_stored_state_fails_closed(tmp_path):
    (tmp_path / auth.AUTH_FILE).write_text("not json", encoding="utf-8")
    with pytest.raises(ValueError):
        auth.resolve_token(str(tmp_path), "")


def test_status_contains_no_token_and_is_not_cached(config):
    config["token"] = TOKEN
    response = server.api_auth_settings_get(_request())
    assert response.status_code == 200
    assert TOKEN not in response.body.decode()
    assert response.headers["Cache-Control"] == "no-store"
    assert json.loads(response.body)["enabled"] is True


def test_enable_persists_and_refreshes_session_without_returning_token(config):
    response = server.api_auth_settings_put(_request("PUT", {"enabled": True, "token": TOKEN}))

    assert response.status_code == 200
    assert json.loads(response.body) == {"enabled": True, "source": "panel"}
    assert TOKEN not in response.body.decode()
    assert config["token"] == TOKEN
    assert auth.load_panel_auth(config["config_dir"])["token"] == TOKEN
    cookie = "; ".join(response._cookie_headers)
    assert f"tinyleaf_session={TOKEN}" in cookie
    assert "HttpOnly" in cookie
    assert "SameSite=Strict" in cookie


def test_disable_clears_runtime_and_persisted_token(config):
    config["token"] = TOKEN
    auth.save_panel_auth(config["config_dir"], True, TOKEN)

    response = server.api_auth_settings_put(_request("PUT", {"enabled": False}))

    assert response.status_code == 200
    assert config["token"] == ""
    assert auth.load_panel_auth(config["config_dir"]) == {"enabled": False, "token": ""}
    assert "Max-Age=0" in "; ".join(response._cookie_headers)


def test_remote_client_cannot_change_auth(config):
    with pytest.raises(HTTPException) as excinfo:
        server.api_auth_settings_put(
            _request("PUT", {"enabled": True, "token": TOKEN}, "192.0.2.1")
        )
    assert excinfo.value.status_code == 403


def test_launch_managed_auth_is_read_only(config):
    config["token_source"] = "launch"
    with pytest.raises(HTTPException) as excinfo:
        server.api_auth_settings_put(_request("PUT", {"enabled": False}))
    assert excinfo.value.status_code == 409


def test_non_loopback_bind_cannot_disable_required_auth(config):
    config["host"] = "0.0.0.0"
    with pytest.raises(HTTPException) as excinfo:
        server.api_auth_settings_put(_request("PUT", {"enabled": False}))
    assert excinfo.value.status_code == 409


def test_invalid_token_is_rejected_without_creating_state(config):
    response = server.api_auth_settings_put(_request("PUT", {"enabled": True, "token": "short"}))
    assert response.status_code == 400
    assert not os.path.exists(os.path.join(config["config_dir"], auth.AUTH_FILE))


def test_existing_token_still_protects_settings_route(config):
    config["token"] = TOKEN
    response = server.enforce_access(_request("PUT", {"enabled": False}))
    assert response.status_code == 401
