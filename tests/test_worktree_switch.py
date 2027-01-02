"""Session-local worktree switching for single and multi project modes."""

import json
import os
import subprocess

import pytest

from tinyleaf import handlers, registry
from tinyleaf._vendor.httpserver import HTTPException


def _git(path, *args):
    subprocess.run(["git", "-C", str(path), *args], check=True, capture_output=True)


def _repo(path):
    path.mkdir()
    _git(path, "init", "-b", "master")
    _git(path, "config", "user.name", "Test User")
    _git(path, "config", "user.email", "test@example.invalid")
    (path / "main.tex").write_text("main", encoding="utf-8")
    _git(path, "add", "main.tex")
    _git(path, "commit", "-m", "initial")
    return path


def _multi_config(tmp_path, project):
    config_dir = tmp_path / "config"
    registry.ensure_config_dir(str(config_dir))
    registry.register_project(str(config_dir), "proj", str(project))
    return {
        "mode": "multi",
        "config_dir": str(config_dir),
        "project_overrides": {},
    }


def test_multi_switch_uses_session_override_without_changing_registry(tmp_path):
    project = _repo(tmp_path / "project")
    worktree = tmp_path / "feature"
    _git(project, "worktree", "add", "-b", "feature", str(worktree))
    config = _multi_config(tmp_path, project)

    result = handlers.handle_git_worktree_switch({"path": str(worktree)}, config, "proj")

    assert result["success"] is True
    assert config["project_overrides"]["proj"] == os.path.realpath(worktree)
    assert registry.get_project_path(config["config_dir"], "proj") == str(project)
    assert handlers._get_project_dir(config, "proj") == os.path.realpath(worktree)

    response = handlers.handle_git_worktree_list(config, "proj")
    worktrees = json.loads(response.body)
    current = {item["path"]: item["is_current"] for item in worktrees}
    assert current[str(worktree)] is True
    assert current[str(project)] is False

    projects = json.loads(handlers.handle_list_projects(config).body)
    assert projects[0]["path"] == os.path.realpath(worktree)
    assert registry.get_project_path(config["config_dir"], "proj") == str(project)


def test_override_rejects_delete_files_but_allows_unregister(tmp_path):
    project = _repo(tmp_path / "project")
    worktree = tmp_path / "feature"
    _git(project, "worktree", "add", "-b", "feature", str(worktree))
    config = _multi_config(tmp_path, project)
    handlers.handle_git_worktree_switch({"path": str(worktree)}, config, "proj")

    with pytest.raises(HTTPException) as excinfo:
        handlers.handle_delete_project({"delete_files": True}, config, "proj")
    assert excinfo.value.status_code == 400
    assert project.exists()
    assert worktree.exists()

    result = handlers.handle_delete_project({"delete_files": False}, config, "proj")
    assert result["deleted"] == "proj"
    assert project.exists()
    assert worktree.exists()
    assert config["project_overrides"] == {}


def test_multi_switch_rejects_unrelated_repository(tmp_path):
    project = _repo(tmp_path / "project")
    unrelated = _repo(tmp_path / "unrelated")
    config = _multi_config(tmp_path, project)

    with pytest.raises(HTTPException) as excinfo:
        handlers.handle_git_worktree_switch({"path": str(unrelated)}, config, "proj")

    assert excinfo.value.status_code == 400
    assert config["project_overrides"] == {}


def test_rename_moves_session_override(tmp_path):
    project = _repo(tmp_path / "project")
    worktree = tmp_path / "feature"
    _git(project, "worktree", "add", "-b", "feature", str(worktree))
    config = _multi_config(tmp_path, project)
    handlers.handle_git_worktree_switch({"path": str(worktree)}, config, "proj")

    handlers.handle_rename_project({"new_name": "renamed"}, config, "proj")

    assert config["project_overrides"] == {"renamed": os.path.realpath(worktree)}
    assert registry.get_project_path(config["config_dir"], "renamed") == str(project)


def test_single_switch_still_updates_project_path(tmp_path):
    project = _repo(tmp_path / "project")
    worktree = tmp_path / "feature"
    _git(project, "worktree", "add", "-b", "feature", str(worktree))
    config = {"mode": "single", "project_path": str(project)}

    handlers.handle_git_worktree_switch({"path": str(worktree)}, config, "proj")

    assert config["project_path"] == os.path.realpath(worktree)


def test_switch_rejects_missing_directory(tmp_path):
    project = _repo(tmp_path / "project")
    config = _multi_config(tmp_path, project)
    with pytest.raises(HTTPException) as excinfo:
        handlers.handle_git_worktree_switch({"path": str(tmp_path / "missing")}, config, "proj")
    assert excinfo.value.status_code == 404
