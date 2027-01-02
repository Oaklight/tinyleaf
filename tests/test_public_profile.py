"""Default-deny and transport checks for the opt-in public profile."""

import json

import pytest

from tinyleaf import server
from tinyleaf._vendor.httpserver import HTTPException, Request

TOKEN = "0123456789abcdef0123456789abcdef"


def _request(method="GET", path="/", headers=None, body=b"", query=""):
    lowered = {key.lower(): value for key, value in (headers or {}).items()}
    lowered.setdefault("host", "editor.example.com")
    return Request(method, path, query, lowered, body, ("127.0.0.1", 1234), server.app)


@pytest.fixture
def public_config(monkeypatch):
    value = {
        "host": "127.0.0.1",
        "public_profile": True,
        "public_origin": "https://editor.example.com",
        "token": TOKEN,
        "token_source": "launch",
        "allowed_hosts": ["editor.example.com"],
        "read_only": False,
        "ssl_cert": None,
        "config_dir": "/tmp/tinyleaf-public-test",
    }
    monkeypatch.setattr(server, "_config", value)
    return value


def test_login_entry_and_assets_are_available_without_session(public_config):
    assert server.enforce_access(_request(path="/")) is None
    assert server.enforce_access(_request(path="/static/login.html")) is None
    assert server.enforce_access(_request(path="/static/js/login.js")) is None
    response = server.serve_index(_request(path="/"))
    assert response.status_code == 200
    assert b"login-form" in response.body


def test_ui_static_vendor_and_api_are_default_deny(public_config):
    for path in (
        "/static/js/app.js",
        "/static/css/app.css",
        "/vendor/cm-view.js",
        "/api/projects",
        "/api/health",
        "/api/schema",
    ):
        response = server.enforce_access(_request(path=path))
        assert response.status_code == 401, path


def test_valid_bearer_allows_application_assets(public_config):
    request = _request(path="/static/js/app.js", headers={"Authorization": f"Bearer {TOKEN}"})
    assert server.enforce_access(request) is None


def test_query_token_login_is_disabled(public_config):
    response = server.serve_index(_request(path="/", query=f"token={TOKEN}"))
    assert response.status_code == 403


def test_public_origin_requires_exact_scheme_host_and_port(public_config):
    assert server._origin_allowed(
        _request("POST", headers={"Origin": "https://editor.example.com"}), public_config
    )
    assert not server._origin_allowed(
        _request("POST", headers={"Origin": "http://editor.example.com"}), public_config
    )
    assert not server._origin_allowed(
        _request("POST", headers={"Origin": "https://editor.example.com:444"}), public_config
    )
    assert not server._origin_allowed(
        _request("POST", headers={"Origin": "https://evil.example"}), public_config
    )


def test_cookie_mutation_requires_origin_in_public_mode(public_config):
    request = _request("POST", headers={"Cookie": f"tinyleaf_session={TOKEN}"})
    assert not server._origin_allowed(request, public_config)


def test_public_session_cookie_is_secure_and_hsts_is_set(public_config):
    request = _request("POST", "/api/auth/session", body=json.dumps({"token": TOKEN}).encode())
    response = server.api_auth_session(request)
    cookie = "; ".join(response._cookie_headers)
    assert "Secure" in cookie
    assert "HttpOnly" in cookie
    assert "SameSite=Strict" in cookie

    server.add_response_headers(request, response)
    assert "Strict-Transport-Security" in response.headers


def test_public_auth_settings_are_locked_even_from_loopback(public_config):
    with pytest.raises(HTTPException) as excinfo:
        server.api_auth_settings_get(_request(path="/api/auth/settings"))
    assert excinfo.value.status_code == 403
