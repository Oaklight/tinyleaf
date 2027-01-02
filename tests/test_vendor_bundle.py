"""Release-bundle fallback and per-user precedence for vendor routes."""

import json

from tinyleaf import server, vendor
from tinyleaf._vendor.httpserver import Request


def _request():
    return Request(
        "GET",
        "/vendor/cm-view.js",
        "",
        {"host": "127.0.0.1"},
        b"",
        ("127.0.0.1", 1234),
        server.app,
    )


def _complete_vendor(directory):
    directory.mkdir(parents=True)
    (directory / vendor.MANIFEST_FILE).write_text(
        json.dumps({"version": 2, "files": {}}), encoding="utf-8"
    )
    for _, name in vendor.VENDOR_PACKAGES + vendor.PDFJS_FILES:
        (directory / name).write_bytes(b"module")


def test_route_uses_release_bundle_without_user_download(tmp_path, monkeypatch):
    bundle = tmp_path / "bundle"
    bundle.mkdir()
    (bundle / "cm-view.js").write_bytes(b"bundled")
    monkeypatch.setattr(vendor, "bundled_vendor_dir", lambda: str(bundle))
    monkeypatch.setattr(server, "_config", {"config_dir": str(tmp_path / "config")})

    response = server.serve_vendor(_request(), "cm-view.js")

    assert response.status_code == 200
    assert response.body == b"bundled"


def test_route_prefers_complete_user_vendor(tmp_path, monkeypatch):
    config = tmp_path / "config"
    user = config / "vendor"
    _complete_vendor(user)
    (user / "cm-view.js").write_bytes(b"user")
    bundle = tmp_path / "bundle"
    bundle.mkdir()
    (bundle / "cm-view.js").write_bytes(b"bundled")
    monkeypatch.setattr(vendor, "bundled_vendor_dir", lambda: str(bundle))
    monkeypatch.setattr(server, "_config", {"config_dir": str(config)})

    response = server.serve_vendor(_request(), "cm-view.js")

    assert response.body == b"user"


def test_route_ignores_partial_user_vendor(tmp_path, monkeypatch):
    config = tmp_path / "config"
    user = config / "vendor"
    user.mkdir(parents=True)
    (user / "cm-view.js").write_bytes(b"partial")
    bundle = tmp_path / "bundle"
    bundle.mkdir()
    (bundle / "cm-view.js").write_bytes(b"bundled")
    monkeypatch.setattr(vendor, "bundled_vendor_dir", lambda: str(bundle))
    monkeypatch.setattr(server, "_config", {"config_dir": str(config)})

    response = server.serve_vendor(_request(), "cm-view.js")

    assert response.body == b"bundled"
