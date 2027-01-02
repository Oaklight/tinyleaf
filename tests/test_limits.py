"""Authentication throttling and Retry-After behavior."""

import json

from tinyleaf import server
from tinyleaf.limits import AuthThrottle
from tinyleaf._vendor.httpserver import Request

TOKEN = "0123456789abcdef0123456789abcdef"


def test_throttle_blocks_after_client_limit_and_expires():
    now = [0.0]
    throttle = AuthThrottle(client_limit=2, global_limit=10, block_seconds=60, clock=lambda: now[0])
    throttle.record_failure("client")
    assert throttle.retry_after("client") == 0
    throttle.record_failure("client")
    assert throttle.retry_after("client") == 60
    now[0] = 61
    assert throttle.retry_after("client") == 0


def test_success_clears_client_failures():
    throttle = AuthThrottle(client_limit=1)
    throttle.record_failure("client")
    throttle.record_success("client")
    assert throttle.retry_after("client") == 0


def test_global_failures_do_not_block_other_clients(monkeypatch):
    throttle = AuthThrottle(client_limit=1, global_limit=1)
    monkeypatch.setattr(server, "_auth_throttle", throttle)
    monkeypatch.setattr(server, "_config", {"token": TOKEN})

    def attempt(client):
        return Request(
            "POST",
            "/api/auth/session",
            "",
            {"host": "127.0.0.1"},
            json.dumps({"token": "wrong"}).encode(),
            (client, 1234),
            server.app,
        )

    assert server.api_auth_session(attempt("192.0.2.1")).status_code == 401
    assert server.api_auth_session(attempt("192.0.2.1")).status_code == 429
    assert server.api_auth_session(attempt("192.0.2.2")).status_code == 401


def test_session_returns_429_with_retry_after(monkeypatch):
    throttle = AuthThrottle(client_limit=1, global_limit=10)
    monkeypatch.setattr(server, "_auth_throttle", throttle)
    monkeypatch.setattr(server, "_config", {"token": TOKEN})
    request = Request(
        "POST",
        "/api/auth/session",
        "",
        {"host": "127.0.0.1"},
        json.dumps({"token": "wrong"}).encode(),
        ("127.0.0.1", 1234),
        server.app,
    )
    assert server.api_auth_session(request).status_code == 401
    response = server.api_auth_session(request)
    assert response.status_code == 429
    assert int(response.headers["Retry-After"]) > 0
    assert response.headers["Cache-Control"] == "no-store"
