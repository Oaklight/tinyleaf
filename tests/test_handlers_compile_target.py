"""Tests for resolving which TeX file a compile targets."""

import asyncio

from tinyleaf import handlers


def _project(tmp_path):
    project = tmp_path / "proj"
    (project / "chapters").mkdir(parents=True)
    (project / "main.tex").write_text("\\documentclass{article}\n", encoding="utf-8")
    (project / "chapters" / "ch1.tex").write_text("\\section{One}\n", encoding="utf-8")
    (project / "notes.md").write_text("# notes\n", encoding="utf-8")
    return project


def _config(project):
    return {
        "mode": "single",
        "project_path": str(project),
        "use_docker": False,
        "docker_image": "oaklight/texlive:alpine-science-cn",
    }


def test_current_tex_file_wins_over_selected_main(tmp_path):
    project = _project(tmp_path)
    body = {"current_file": "chapters/ch1.tex", "main_file": "main.tex"}

    assert handlers._resolve_compile_main_file(str(project), body, {}) == "chapters/ch1.tex"


def test_non_tex_current_file_falls_back_to_selected_main(tmp_path):
    project = _project(tmp_path)
    body = {"current_file": "notes.md", "main_file": "chapters/ch1.tex"}

    assert handlers._resolve_compile_main_file(str(project), body, {}) == "chapters/ch1.tex"


def test_missing_current_tex_falls_back_to_config_main(tmp_path):
    project = _project(tmp_path)
    body = {"current_file": "missing.tex"}

    assert (
        handlers._resolve_compile_main_file(str(project), body, {"main_file": "chapters/ch1.tex"})
        == "chapters/ch1.tex"
    )


def test_current_path_outside_project_falls_back(tmp_path):
    project = _project(tmp_path)
    outside = tmp_path / "outside.tex"
    outside.write_text("x", encoding="utf-8")
    body = {"current_file": "../outside.tex", "main_file": "main.tex"}

    assert handlers._resolve_compile_main_file(str(project), body, {}) == "main.tex"


def test_absolute_current_path_falls_back(tmp_path):
    project = _project(tmp_path)
    body = {"current_file": str(project / "chapters" / "ch1.tex"), "main_file": "main.tex"}

    assert handlers._resolve_compile_main_file(str(project), body, {}) == "main.tex"


def test_no_current_file_falls_back(tmp_path):
    project = _project(tmp_path)
    body = {"main_file": "chapters/ch1.tex"}

    assert handlers._resolve_compile_main_file(str(project), body, {}) == "chapters/ch1.tex"


def test_handle_compile_uses_current_tex_file(tmp_path, monkeypatch):
    project = _project(tmp_path)
    seen = {}

    async def fake_start_compile(**kwargs):
        seen.update(kwargs)
        return "compile-1"

    monkeypatch.setattr(handlers.compiler, "start_compile", fake_start_compile)

    result = asyncio.run(
        handlers.handle_compile(
            {"current_file": "chapters/ch1.tex", "main_file": "main.tex"},
            _config(project),
            "proj",
        )
    )

    assert seen["main_file"] == "chapters/ch1.tex"
    assert result["main_file"] == "chapters/ch1.tex"
