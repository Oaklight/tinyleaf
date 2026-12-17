"""Tests for word count working directory resolution."""

from tinyleaf import handlers


class _Result:
    returncode = 0
    stderr = ""
    stdout = "Words in text: 12\n"


def _config(project, use_docker):
    return {
        "mode": "single",
        "project_path": str(project),
        "config_dir": str(project),
        "use_docker": use_docker,
        "docker_image": "oaklight/texlive:latest",
    }


def _write_nested_project(project):
    main_dir = project / "paper1" / "arxiv"
    main_dir.mkdir(parents=True)
    (main_dir / "paper.tex").write_text("\\documentclass{article}", encoding="utf-8")
    (project / ".tinyleaf.json").write_text(
        '{"main_file": "paper1/arxiv/paper.tex"}', encoding="utf-8"
    )


def test_word_count_runs_from_main_file_directory(tmp_path, monkeypatch):
    _write_nested_project(tmp_path)
    calls = []

    def fake_run(cmd, **kwargs):
        calls.append((cmd, kwargs.get("cwd")))
        return _Result()

    monkeypatch.setattr(handlers.subprocess, "run", fake_run)

    result = handlers.handle_word_count(_config(tmp_path, use_docker=False), "project")

    assert result["words_in_text"] == 12
    assert calls == [
        (
            ["texcount", "-inc", "-sum", "-merge", "paper.tex"],
            str(tmp_path / "paper1" / "arxiv"),
        )
    ]


def test_word_count_docker_workdir_is_main_file_directory(tmp_path, monkeypatch):
    _write_nested_project(tmp_path)
    calls = []

    def fake_run(cmd, **kwargs):
        calls.append((cmd, kwargs.get("cwd")))
        return _Result()

    monkeypatch.setattr(handlers.subprocess, "run", fake_run)

    handlers.handle_word_count(_config(tmp_path, use_docker=True), "project")

    assert len(calls) == 1
    cmd, cwd = calls[0]
    assert cwd is None
    assert "-w" in cmd
    assert cmd[cmd.index("-w") + 1] == "/workspace/paper1/arxiv"
    assert cmd[-1] == "paper.tex"
    assert cmd[-5:] == ["texcount", "-inc", "-sum", "-merge", "paper.tex"]
