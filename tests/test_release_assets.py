"""Release manifests must include every HTML entry point in every binary format."""

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def test_nuitka_native_and_musl_include_login_page():
    makefile = (ROOT / "Makefile").read_text(encoding="utf-8")
    login_flag = "--include-data-files=src/tinyleaf/static/login.html=tinyleaf/static/login.html"

    assert makefile.count(login_flag) == 2


def test_python_package_includes_all_html_entry_points():
    pyproject = (ROOT / "pyproject.toml").read_text(encoding="utf-8")

    assert '"static/*.html"' in pyproject
    assert (ROOT / "src/tinyleaf/static/index.html").is_file()
    assert (ROOT / "src/tinyleaf/static/login.html").is_file()
