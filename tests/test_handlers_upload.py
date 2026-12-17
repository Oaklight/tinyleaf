"""Tests for streaming multipart uploads in handlers.handle_upload."""

import asyncio

import pytest

from tinyleaf import handlers
from tinyleaf._vendor.httpserver import HTTPException


class _FakeRequest:
    def __init__(self, content_type, chunks):
        self.headers = {"content-type": content_type}
        self._chunks = chunks

    async def body_stream(self):
        for chunk in self._chunks:
            yield chunk


def _multipart(parts, boundary=b"testboundary"):
    body = b""
    for name, filename, content in parts:
        body += b"--" + boundary + b"\r\n"
        disposition = f'Content-Disposition: form-data; name="{name}"'
        if filename is not None:
            disposition += f'; filename="{filename}"'
        body += disposition.encode() + b"\r\n\r\n" + content + b"\r\n"
    body += b"--" + boundary + b"--\r\n"
    return "multipart/form-data; boundary=" + boundary.decode(), body


def _upload(project, parts, chunk_size=7, truncate=0):
    content_type, body = _multipart(parts)
    if truncate:
        body = body[:-truncate]
    chunks = [body[i : i + chunk_size] for i in range(0, len(body), chunk_size)]
    request = _FakeRequest(content_type, chunks)
    config = {"mode": "single", "project_path": str(project)}
    return asyncio.run(handlers.handle_upload(request, config, "proj"))


def _temp_files(project):
    return [p.name for p in project.iterdir() if p.name.startswith(".tinyleaf-upload-")]


def test_streamed_upload_survives_chunk_boundaries(tmp_path):
    content = b"line1\r\n--fakeboundary\r\n\x00\xff binary \r\n" * 20
    result = _upload(
        tmp_path,
        [
            ("target_dir", None, b"chapters/intro"),
            ("file", "chapter.bin", content),
        ],
        chunk_size=5,
    )

    assert result == {"uploaded": ["chapters/intro/chapter.bin"], "count": 1}
    assert (tmp_path / "chapters/intro/chapter.bin").read_bytes() == content
    assert _temp_files(tmp_path) == []


def test_streamed_upload_multiple_files_at_root(tmp_path):
    result = _upload(
        tmp_path,
        [
            ("file", "a.txt", b"aaa"),
            ("file", "b.txt", b"bbb"),
        ],
        chunk_size=3,
    )

    assert result["count"] == 2
    assert sorted(result["uploaded"]) == ["a.txt", "b.txt"]
    assert (tmp_path / "a.txt").read_bytes() == b"aaa"
    assert (tmp_path / "b.txt").read_bytes() == b"bbb"
    assert _temp_files(tmp_path) == []


def test_streamed_upload_rejects_escaping_target_dir(tmp_path):
    result = _upload(
        tmp_path,
        [
            ("target_dir", None, b"../../outside"),
            ("file", "evil.txt", b"nope"),
        ],
    )

    assert result == {"uploaded": [], "count": 0}
    assert not (tmp_path.parent.parent / "outside" / "evil.txt").exists()
    assert _temp_files(tmp_path) == []


def test_streamed_upload_rejects_incomplete_body_and_cleans_temp(tmp_path):
    with pytest.raises(HTTPException) as exc:
        _upload(tmp_path, [("file", "partial.txt", b"x" * 100)], truncate=20)

    assert exc.value.status_code == 400
    assert not (tmp_path / "partial.txt").exists()
    assert _temp_files(tmp_path) == []
