"""Tests for compile-job lifecycle helpers."""

import types

from tinyleaf import compiler


class _FakeProc:
    def __init__(self):
        self.returncode = None
        self.killed = False

    def kill(self):
        self.killed = True
        self.returncode = -9


def _make_job(name="t-shutdown"):
    return compiler.CompileJob(
        name,
        "/tmp",
        "main.tex",
        "pdflatex",
        use_docker=True,
        docker_image="oaklight/texlive:alpine-science-cn",
    )


def test_shutdown_all_cancels_running_jobs_and_pulls():
    job = _make_job()
    proc = _FakeProc()
    compiler._jobs[job.compile_id] = job
    compiler._pull_procs["oaklight/texlive:alpine-science-cn"] = proc
    try:
        compiler.shutdown_all()

        assert job.status == "cancelled"
        assert job.is_done
        assert proc.killed
        assert "oaklight/texlive:alpine-science-cn" not in compiler._pull_procs
    finally:
        compiler._jobs.pop(job.compile_id, None)
        compiler._pull_procs.pop("oaklight/texlive:alpine-science-cn", None)


def test_shutdown_all_leaves_finished_jobs_alone():
    job = _make_job("t-finished")
    job.finish("success")
    compiler._jobs[job.compile_id] = job
    try:
        compiler.shutdown_all()

        assert job.status == "success"
    finally:
        compiler._jobs.pop(job.compile_id, None)


def test_shutdown_all_ignores_exited_pull_process():
    proc = _FakeProc()
    proc.returncode = 0
    compiler._pull_procs["done-image"] = proc
    try:
        compiler.shutdown_all()

        assert not proc.killed
        assert "done-image" not in compiler._pull_procs
    finally:
        compiler._pull_procs.pop("done-image", None)


def test_docker_run_uses_invoking_user(monkeypatch):
    monkeypatch.setattr(compiler.os, "getuid", lambda: 1234, raising=False)
    monkeypatch.setattr(compiler.os, "getgid", lambda: 5678, raising=False)

    prefix = compiler._docker_run_prefix("/tmp/proj", "img:tag")

    assert prefix[:3] == ["docker", "run", "--rm"]
    assert prefix[3:7] == ["--user", "1234:5678", "-e", "HOME=/tmp"]
    assert prefix[-5:] == ["-v", "/tmp/proj:/workspace", "-w", "/workspace", "img:tag"]


def test_docker_run_prefix_without_posix_uid(monkeypatch):
    # Windows has no os.getuid; the container keeps the image default user.
    monkeypatch.setattr(compiler, "os", types.SimpleNamespace(getgid=lambda: 1))

    prefix = compiler._docker_run_prefix("/tmp/proj", "img:tag")

    assert "--user" not in prefix
    assert "HOME=/tmp" not in prefix
    assert prefix[-5:] == ["-v", "/tmp/proj:/workspace", "-w", "/workspace", "img:tag"]


def test_needs_bibtex_reuses_current_bibliography(tmp_path):
    aux = tmp_path / "main.aux"
    bbl = tmp_path / "main.bbl"
    aux.write_text("\\bibdata{refs}\n\\citation{key1}\n", encoding="utf-8")

    # Missing .bbl requires bibtex.
    assert compiler._needs_bibtex(str(aux), str(bbl), str(tmp_path)) is True

    bbl.write_text("\\begin{thebibliography}{1}\\bibitem{key1} X\n", encoding="utf-8")
    assert compiler._needs_bibtex(str(aux), str(bbl), str(tmp_path)) is False

    # A new citation key is not in the existing .bbl.
    aux.write_text("\\bibdata{refs}\n\\citation{key1,key2}\n", encoding="utf-8")
    assert compiler._needs_bibtex(str(aux), str(bbl), str(tmp_path)) is True

    # A .bib source newer than the .bbl forces bibtex even when keys match.
    aux.write_text("\\bibdata{refs}\n\\citation{key1}\n", encoding="utf-8")
    bib = tmp_path / "refs.bib"
    bib.write_text("@misc{key1, title={X}}\n", encoding="utf-8")
    newer = bbl.stat().st_mtime + 10
    import os

    os.utime(bib, (newer, newer))
    assert compiler._needs_bibtex(str(aux), str(bbl), str(tmp_path)) is True


def test_log_needs_rerun_markers(tmp_path):
    log = tmp_path / "main.log"
    log.write_text("Output written on main.pdf (1 page).\n", encoding="utf-8")
    assert compiler._log_needs_rerun(str(log)) is False
    log.write_text("LaTeX Warning: Label(s) may have changed. Rerun to get...\n", encoding="utf-8")
    assert compiler._log_needs_rerun(str(log)) is True


def test_fallback_compile_is_incremental(tmp_path, monkeypatch):
    import asyncio
    import os

    bindir = tmp_path / "bin"
    bindir.mkdir()
    calls = tmp_path / "calls.log"

    engine = bindir / "pdflatex"
    engine.write_text(
        """#!/bin/sh
echo "pdflatex $@" >> "$TLOG"
for last; do :; done
base="${last%.tex}"
if [ ! -f "$base.aux" ]; then
  printf '\\\\relax\\n\\\\bibdata{refs}\\n\\\\citation{key1}\\n' > "$base.aux"
fi
: > "$base.pdf"
echo "Output written on $base.pdf" > "$base.log"
exit 0
""",
        encoding="utf-8",
    )
    engine.chmod(0o755)
    bibtex = bindir / "bibtex"
    bibtex.write_text(
        """#!/bin/sh
echo "bibtex $@" >> "$TLOG"
base="$1"
printf '\\\\begin{thebibliography}{1}\\\\bibitem{key1} X\\n' > "$base.bbl"
exit 0
""",
        encoding="utf-8",
    )
    bibtex.chmod(0o755)

    project = tmp_path / "project"
    project.mkdir()
    (project / "main.tex").write_text("x\n", encoding="utf-8")
    (project / "refs.bib").write_text("@misc{key1, title={X}}\n", encoding="utf-8")

    monkeypatch.setenv("PATH", f"{bindir}{os.pathsep}{os.environ['PATH']}")
    monkeypatch.setenv("TLOG", str(calls))

    def run_once():
        job = compiler.CompileJob(
            "fallback-test",
            str(project),
            "main.tex",
            "pdflatex",
            use_docker=False,
            docker_image="unused",
        )
        rc = asyncio.run(compiler._run_fallback_compile(job, [], "pdflatex", "main.tex"))
        assert rc == 0

    run_once()
    first = calls.read_text(encoding="utf-8").splitlines()
    assert sum(1 for c in first if c.startswith("pdflatex")) == 2
    assert sum(1 for c in first if c.startswith("bibtex")) == 1

    calls.write_text("", encoding="utf-8")
    run_once()
    second = calls.read_text(encoding="utf-8").splitlines()
    # Unchanged bibliography and settled references need one engine pass only.
    assert sum(1 for c in second if c.startswith("pdflatex")) == 1
    assert not any(c.startswith("bibtex") for c in second)
