"""API request handlers for tinyleaf.

Handlers are pure functions: they receive parsed data (config, body, params)
and return dicts (auto-coerced to JSON by the server) or Response objects.
Errors are raised via abort() / HTTPException.
"""

import io
import json
import os
import re
import shutil
import stat
import subprocess
import tempfile
import threading
import time
import zipfile

from tinyleaf import compiler, git_ops, registry, vendor
from tinyleaf._vendor import synctex
from tinyleaf._vendor.httpserver import FileResponse, JSONResponse, Response, abort

# Project config file name
CONFIG_FILE = ".tinyleaf.json"
SETTINGS_FILE = "settings.json"

# Serialises settings read-modify-write cycles across request threads.
_settings_lock = threading.Lock()


# ── Helpers ──


def _api_error(status, error, code=None, detail=None):
    """Build an :class:`APIError` without a module-level server import."""
    from tinyleaf.server import APIError

    return APIError(status, error, code, detail)


def _get_project_dir(config, name):
    """Resolve project name to directory path. Raises on failure."""
    if config["mode"] == "single":
        return config["project_path"]

    override = config.get("project_overrides", {}).get(name)
    if override:
        project_dir = override
    else:
        project_dir = registry.get_project_path(config["config_dir"], name)
    if not project_dir:
        abort(404, f"Project not found: {name}")
    if not os.path.isdir(project_dir):
        abort(404, f"Project directory missing: {project_dir}")
    return project_dir


def _read_project_config(project_dir):
    """Read .tinyleaf.json from a project directory."""
    config_path = os.path.join(project_dir, CONFIG_FILE)
    if os.path.exists(config_path):
        with open(config_path) as f:
            return json.load(f)
    return {}


def _write_project_config(project_dir, config_data):
    """Write .tinyleaf.json to a project directory."""
    config_path = os.path.join(project_dir, CONFIG_FILE)
    with open(config_path, "w") as f:
        json.dump(config_data, f, indent=2, ensure_ascii=False)


def _detect_main_file(project_dir):
    """Auto-detect the main .tex file by looking for \\documentclass."""
    candidates = []
    for fname in os.listdir(project_dir):
        if not fname.endswith(".tex"):
            continue
        fpath = os.path.join(project_dir, fname)
        try:
            with open(fpath, encoding="utf-8", errors="ignore") as f:
                content = f.read(4096)
            if "\\documentclass" in content:
                candidates.append(fname)
        except OSError:
            continue

    if len(candidates) == 1:
        return candidates[0]
    if "main.tex" in candidates:
        return "main.tex"
    return candidates[0] if candidates else "main.tex"


def _read_settings(config_dir):
    """Read global settings from config_dir/settings.json."""
    path = os.path.join(config_dir, SETTINGS_FILE)
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def _write_settings(config_dir, data):
    """Write global settings to config_dir/settings.json atomically."""
    path = os.path.join(config_dir, SETTINGS_FILE)
    tmp_path = path + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    os.replace(tmp_path, path)


def _is_within_project(project_dir, full_path):
    """Return True when full_path resolves inside project_dir.

    Uses realpath so a symlink cannot escape the project, and commonpath so
    a sibling directory such as ``/a/proj-secret`` is not mistaken for
    ``/a/proj`` (a plain string-prefix check allowed that).
    """
    base = os.path.realpath(project_dir)
    target = os.path.realpath(full_path)
    try:
        return os.path.commonpath([base, target]) == base
    except ValueError:
        return False


def _ensure_within_project(project_dir, file_path):
    """Validate that file_path resolves inside project_dir."""
    full_path = os.path.join(project_dir, file_path)
    if not _is_within_project(project_dir, full_path):
        abort(403, "Access denied")
    return full_path


# ── Mode ──


def handle_get_mode(config):
    from tinyleaf import __version__

    result = {
        "mode": config["mode"],
        "docker": config["use_docker"],
        "image": config["docker_image"],
        "version": __version__,
    }
    if config["mode"] == "single" and config.get("project_path"):
        # Avoid a second /api/projects round trip during single-project startup.
        result["project"] = {"name": os.path.basename(config["project_path"])}
    return result


# ── Docker ──

_DOCKER_IMAGE_PREFIX = "oaklight/texlive"

_KNOWN_TAGS = [
    "latest",
    "alpine-science",
    "alpine-science-cn",
    "alpine-science-jp",
    "alpine-science-kr",
    "alpine-base",
    "alpine-base-cn",
    "alpine-base-jp",
    "alpine-base-kr",
    "debian-science",
    "debian-science-cn",
    "debian-science-jp",
    "debian-science-kr",
    "debian-base",
    "debian-base-cn",
    "debian-base-jp",
    "debian-base-kr",
]


def _allowed_docker_images(config):
    """Return the Docker images this server may pull, run, or remove."""
    allowed = {f"{_DOCKER_IMAGE_PREFIX}:{tag}" for tag in _KNOWN_TAGS}
    default = config.get("docker_image")
    if default:
        allowed.add(default)
    return allowed


def _validate_docker_image(image, config):
    """Reject images that are not the server default or a known tag.

    The compile and pull APIs accept an image name from the browser. Without
    this check a same-origin script could make the server run an arbitrary
    container with the project mounted.
    """
    if image not in _allowed_docker_images(config):
        abort(
            400,
            f"Docker image not allowed: {image}. "
            "Use a known oaklight/texlive tag or start tinyleaf with --image.",
        )
    return image


def handle_list_docker_images():
    local_tags = set()
    try:
        result = subprocess.run(
            ["docker", "images", "--format", "{{.Repository}}:{{.Tag}}", _DOCKER_IMAGE_PREFIX],
            capture_output=True,
            text=True,
            timeout=10,
        )
        if result.returncode == 0:
            for line in result.stdout.strip().split("\n"):
                line = line.strip()
                if line and "<none>" not in line:
                    local_tags.add(line)
    except Exception:
        pass

    all_tags = []
    for name in _KNOWN_TAGS:
        full = f"{_DOCKER_IMAGE_PREFIX}:{name}"
        all_tags.append({"tag": full, "name": name, "local": full in local_tags})
    return JSONResponse(all_tags)


async def handle_docker_pull(body, config):
    image = body.get("image")
    if not image:
        abort(400, "Missing image")
    _validate_docker_image(image, config)

    config_dir = config.get("config_dir")
    registry_mirror = None
    if config_dir:
        settings = _read_settings(config_dir)
        registry_mirror = settings.get("registry_mirror") or None

    success, msg = await compiler.docker_pull_image(image, registry_mirror=registry_mirror)
    return {"success": success, "message": msg}


async def handle_docker_rmi(body, config):
    image = body.get("image")
    if not image:
        abort(400, "Missing image")
    _validate_docker_image(image, config)
    success, msg = await compiler.docker_remove_image(image)
    return {"success": success, "message": msg}


def handle_cancel_docker_pull(body):
    image = body.get("image")
    if not image:
        abort(400, "Missing image")
    cancelled = compiler.cancel_docker_pull(image)
    return {"cancelled": cancelled}


def handle_docker_pull_status(query_params, config):
    """Return live progress for a manual Docker image pull."""
    image = query_params.get("image", [None])[0]
    if not image:
        abort(400, "Missing image")
    _validate_docker_image(image, config)

    state = compiler.get_pull_state(image)
    if state is None:
        return {"known": False, "image": image}

    return {
        "known": True,
        "image": state["image"],
        "lines": list(state["lines"]),
        "layers_done": state["layers_done"],
        "done": state["done"],
        "success": state["success"],
        "message": state["message"],
        "elapsed": round(time.time() - state["started_at"], 2),
    }


# ── Projects ──


def handle_list_projects(config):
    if config["mode"] == "single":
        return JSONResponse(
            [
                {
                    "name": os.path.basename(config["project_path"]),
                    "path": config["project_path"],
                    "exists": True,
                    "git": git_ops.has_git(config["project_path"]),
                }
            ]
        )

    projects = registry.list_projects(config["config_dir"])
    overrides = config.get("project_overrides", {})
    for p in projects:
        active_path = overrides.get(p["name"], p["path"])
        p["path"] = active_path
        p["exists"] = os.path.isdir(active_path)
        p["git"] = git_ops.has_git(active_path) if p["exists"] else False
    return JSONResponse(projects)


def handle_create_project(body, config):
    if config["mode"] == "single":
        abort(400, "Cannot create projects in single mode")

    name = body.get("name", "").strip()
    path = body.get("path", "").strip()

    if not name or "/" in name or name.startswith("."):
        abort(400, "Invalid project name")
    if not path:
        abort(400, "Project path required")

    path = os.path.abspath(path)
    full_dir = os.path.join(path, name)

    if os.path.exists(full_dir):
        abort(409, "Directory already exists")

    os.makedirs(full_dir)
    main_tex = os.path.join(full_dir, "main.tex")
    with open(main_tex, "w") as f:
        f.write(
            "\\documentclass{article}\n\n\\begin{document}\n\nHello, World!\n\n\\end{document}\n"
        )

    try:
        registry.register_project(config["config_dir"], name, full_dir)
    except ValueError as e:
        abort(400, str(e))

    return {"name": name, "path": full_dir}, 201


def handle_register_project(body, config):
    if config["mode"] == "single":
        abort(400, "Cannot register projects in single mode")

    path = body.get("path", "").strip()
    if not path:
        abort(400, "Path required")

    path = os.path.abspath(path)
    name = body.get("name", "").strip() or os.path.basename(path)

    try:
        entry = registry.register_project(config["config_dir"], name, path)
    except ValueError as e:
        abort(400, str(e))

    return {"name": name, "path": path, "added_at": entry["added_at"]}, 201


def handle_delete_project(body, config, name):
    if config["mode"] == "single":
        abort(400, "Cannot delete project in single mode")

    delete_files = body.get("delete_files", False)
    if delete_files and config.get("project_overrides", {}).get(name):
        abort(400, "Cannot delete files while a worktree override is active")

    try:
        registry.unregister_project(config["config_dir"], name, delete_files=delete_files)
    except KeyError:
        abort(404, f"Project not found: {name}")
    config.get("project_overrides", {}).pop(name, None)

    return {"deleted": name, "files_deleted": delete_files}


def handle_rename_project(body, config, name):
    if config["mode"] == "single":
        abort(400, "Cannot rename project in single mode")

    new_name = body.get("new_name", "").strip()
    if not new_name:
        abort(400, "new_name is required")

    try:
        registry.rename_project(config["config_dir"], name, new_name)
    except KeyError:
        abort(404, f"Project not found: {name}")
    except ValueError as e:
        abort(400, str(e))

    overrides = config.get("project_overrides", {})
    if name in overrides:
        overrides[new_name] = overrides.pop(name)
    return {"old_name": name, "new_name": new_name}


def _is_within_roots(path, roots):
    """Return True when ``path`` resolves inside one of ``roots``."""
    for root in roots:
        root_real = os.path.realpath(os.path.expanduser(root))
        try:
            if os.path.commonpath([root_real, path]) == root_real:
                return True
        except ValueError:
            # Different drives on Windows.
            continue
    return False


def _truthy(query_params, key):
    return query_params.get(key, [""])[0].lower() in ("1", "true", "yes")


def _resolve_browse_path(query_params, roots):
    path = os.path.expanduser(query_params.get("path", [roots[0]])[0])
    if not _is_within_roots(os.path.realpath(path), roots):
        abort(403, "Path is outside the allowed browse roots")
    if not os.path.isdir(path):
        abort(400, f"Not a directory: {path}")
    return path


def handle_browse_filesystem(query_params, config):
    roots = config.get("browse_roots") or [os.path.expanduser("~")]
    path = _resolve_browse_path(query_params, roots)
    show_hidden = _truthy(query_params, "show_hidden")

    entries = []
    try:
        for item in sorted(os.listdir(path), key=str.lower):
            if item.startswith(".") and not show_hidden:
                continue
            if os.path.isdir(os.path.join(path, item)):
                entries.append(item)
    except PermissionError:
        abort(403, "Permission denied")

    return {
        "path": path,
        "dirs": entries,
        "roots": [os.path.realpath(os.path.expanduser(r)) for r in roots],
    }


SEARCH_MAX_RESULTS = 100
SEARCH_MAX_VISITED = 20000
SEARCH_MAX_DEPTH = 5
SEARCH_RAW_CAP = 2000
SEARCH_TIME_BUDGET = 2.0
# Directories that are large and never hold a project the user is looking for.
SEARCH_SKIP_DIRS = (
    "node_modules",
    "__pycache__",
    "site-packages",
    ".git",
    ".cache",
    ".npm",
    ".cargo",
    ".rustup",
    ".conda",
    ".venv",
    "venv",
    ".tox",
    "target",
    "Library",
    "snap",
    ".local",
    ".mozilla",
    ".config",
)


def _run_search_command(cmd, cwd):
    """Run a search binary, streaming stdout; stop at the result or time cap.

    Returns ``(lines, truncated)``. The process is killed when the cap or the
    time budget is hit, so a slow or huge tree cannot keep it running.
    """
    try:
        proc = subprocess.Popen(
            cmd, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True
        )
    except OSError:
        return None, False
    stdout = proc.stdout
    assert stdout is not None
    timed_out = threading.Event()

    def expire():
        timed_out.set()
        proc.kill()

    timer = threading.Timer(SEARCH_TIME_BUDGET, expire)
    timer.start()
    lines = []
    capped = False
    try:
        for line in stdout:
            line = line.rstrip("\n")
            if line:
                lines.append(line)
            if len(lines) >= SEARCH_RAW_CAP:
                capped = True
                break
    finally:
        timer.cancel()
        proc.kill()
        stdout.close()
        proc.wait()
    return lines, capped or timed_out.is_set()


def _search_with_fd(binary, base, needle, show_hidden):
    cmd = [
        binary,
        "--type",
        "d",
        "--max-depth",
        str(SEARCH_MAX_DEPTH),
        "--no-ignore",
        "--fixed-strings",
        "--ignore-case",
        "--color",
        "never",
        "--absolute-path",
    ]
    if show_hidden:
        cmd.append("--hidden")
    for name in SEARCH_SKIP_DIRS:
        cmd += ["--exclude", f"**/{name}/*"]
    # "--" ends option parsing so a query like "--exec=x" stays a pattern.
    cmd += ["--", needle, "."]
    return _run_search_command(cmd, base)


def _search_with_find(binary, base, needle, show_hidden):
    def glob_escape(text):
        return re.sub(r"([\\*?\[])", r"\\\1", text)

    pattern = ["-iname", f"*{glob_escape(needle)}*"]

    def any_name(names):
        expr = ["("]
        for i, name in enumerate(names):
            if i:
                expr.append("-o")
            expr += ["-name", name]
        return expr + [")"]

    cmd = [binary, base, "-mindepth", "1", "-maxdepth", str(SEARCH_MAX_DEPTH)]
    if not show_hidden:
        cmd += any_name([".*"]) + ["-prune", "-o"]
    # A noise directory may match itself, but is not entered.
    cmd += any_name(SEARCH_SKIP_DIRS) + ["-type", "d", "-prune", "-a", "("]
    cmd += ["(", *pattern, "-print", ")", "-o", "-true", ")", "-o"]
    cmd += ["-type", "d", *pattern, "-print"]
    return _run_search_command(cmd, base)


def _search_with_python(base, needle, show_hidden):
    results = []
    visited = 0
    truncated = False
    deadline = time.monotonic() + SEARCH_TIME_BUDGET
    level = [base]
    depth = 0
    while level and depth < SEARCH_MAX_DEPTH and not truncated:
        nxt = []
        for current in level:
            try:
                entries = sorted(os.scandir(current), key=lambda e: e.name.lower())
            except OSError:
                continue
            for entry in entries:
                name = entry.name
                if name.startswith(".") and not show_hidden:
                    continue
                try:
                    if entry.is_symlink() or not entry.is_dir():
                        continue
                except OSError:
                    continue
                visited += 1
                if needle in name.lower():
                    results.append(entry.path)
                if (
                    len(results) >= SEARCH_RAW_CAP
                    or visited >= SEARCH_MAX_VISITED
                    or time.monotonic() > deadline
                ):
                    return results, True
                if name not in SEARCH_SKIP_DIRS:
                    nxt.append(entry.path)
        level = nxt
        depth += 1
    return results, truncated


def handle_search_filesystem(query_params, config):
    """Find directories under ``path`` matching ``q`` (case-insensitive).

    A query without ``/`` matches the directory name. A query with ``/``
    matches the path relative to ``path`` (``projects/krino`` finds
    ``<path>/projects/krino-paper``); if it also names an existing directory
    directly, that directory is listed first.

    The scan is always bounded: at most ``SEARCH_MAX_DEPTH`` levels below
    ``path``, never from the filesystem root, with noise directories skipped
    and a hard time and result cap. ``fd`` or ``find`` does the walk when
    installed; otherwise a bounded Python walk does. Symlinks are not followed,
    which also keeps results inside the allowed roots.
    """
    roots = config.get("browse_roots") or [os.path.expanduser("~")]
    base = _resolve_browse_path(query_params, roots)
    if os.path.realpath(base) == os.path.abspath(os.sep):
        abort(400, "Search from a narrower folder than the filesystem root")
    raw = re.sub(r"/+", "/", query_params.get("q", [""])[0].strip()).strip("/")
    query = raw.lower()
    if not query:
        return {"path": base, "results": [], "truncated": False}
    show_hidden = _truthy(query_params, "show_hidden")
    by_path = "/" in query
    # The binaries match one directory name; a path query is narrowed after.
    needle = query.rsplit("/", 1)[-1]

    found = None
    truncated = False
    fd_bin = shutil.which("fd") or shutil.which("fdfind")
    find_bin = shutil.which("find")
    if fd_bin:
        found, truncated = _search_with_fd(fd_bin, base, needle, show_hidden)
    if found is None and find_bin:
        found, truncated = _search_with_find(find_bin, base, needle, show_hidden)
    if found is None:
        found, truncated = _search_with_python(base, needle, show_hidden)

    results = []
    seen = set()
    direct = os.path.normpath(os.path.join(base, raw))
    if by_path:
        if (
            direct.startswith(base.rstrip(os.sep) + os.sep)
            and os.path.isdir(direct)
            and _is_within_roots(os.path.realpath(direct), roots)
        ):
            results.append(direct)
            seen.add(direct)
    for item in found:
        full = os.path.normpath(os.path.join(base, item))
        if full in seen or full == base:
            continue
        rel = os.path.relpath(full, base).lower()
        if by_path and query not in rel:
            continue
        seen.add(full)
        results.append(full)
    # The direct hit (if any) stays first; the rest go shallow then alphabetical.
    lead = results[:1] if by_path and results and results[0] == direct else []
    rest = sorted(results[len(lead) :], key=lambda p: (p.count(os.sep), p.lower()))
    results = lead + rest
    return {
        "path": base,
        "results": results[:SEARCH_MAX_RESULTS],
        "truncated": truncated or len(results) > SEARCH_MAX_RESULTS,
    }


# ── Vendor ──


def handle_vendor_status(config):
    config_dir = config.get("config_dir")
    vendor_dir = os.path.join(config_dir, "vendor") if config_dir else None
    bundle_dir = vendor.bundled_vendor_dir()
    bundle_ready = vendor.is_vendor_ready(bundle_dir)
    ready = vendor.is_vendor_available(config_dir)
    if not config_dir and not ready:
        return {"ready": False, "reason": "single mode"}

    proxy = vendor.load_proxy(config_dir) or "" if config_dir else ""
    result = {"ready": ready, "proxy": proxy, "bundled": bundle_ready}
    manifest = vendor.get_manifest(vendor_dir) if vendor_dir else None
    if not manifest:
        manifest = vendor.get_manifest(bundle_dir)
    if manifest:
        result["manifest"] = manifest
    return result


def handle_update_vendor(body, config):
    config_dir = config.get("config_dir")
    if not config_dir:
        abort(400, "Not available in single mode")
    proxy = body.get("proxy", "").strip() if body else ""
    vendor.save_proxy(config_dir, proxy)
    vendor_dir = os.path.join(config_dir, "vendor")
    failures = []
    try:
        manifest = vendor.download_vendor(vendor_dir, proxy=proxy or None, failures=failures)
        return {
            "ok": not failures,
            "ready": vendor.is_vendor_ready(vendor_dir),
            "manifest": manifest,
            "failed": failures,
        }
    except Exception as e:
        abort(500, str(e))


# ── Global Settings ──


def handle_get_settings(config):
    config_dir = config.get("config_dir")
    if not config_dir:
        return {}
    return _read_settings(config_dir)


def handle_put_settings(body, config):
    config_dir = config.get("config_dir")
    if not config_dir:
        abort(400, "Not available in single mode")
    with _settings_lock:
        existing = _read_settings(config_dir)
        existing.update(body)
        _write_settings(config_dir, existing)
    return existing


# ── Files ──


def handle_list_files(config, name):
    project_dir = _get_project_dir(config, name)
    return JSONResponse(_build_file_tree(project_dir, project_dir))


def _build_file_tree(base_dir, current_dir):
    entries = []
    try:
        items = sorted(os.listdir(current_dir))
    except OSError:
        return entries

    dirs_list = []
    files_list = []

    for item in items:
        if item in (".git", "__pycache__"):
            continue

        full = os.path.join(current_dir, item)
        rel = os.path.relpath(full, base_dir)

        try:
            st = os.lstat(full)
        except OSError:
            # The entry vanished between listdir and lstat (for example a
            # worktree being created or removed concurrently).
            continue

        if stat.S_ISLNK(st.st_mode):
            # Never follow symlinks: a self-referential link would recurse
            # forever, and a link can point outside the project. Present a
            # symlinked directory as an empty directory.
            if os.path.isdir(full):
                dirs_list.append({"name": item, "path": rel, "type": "dir", "children": []})
            else:
                files_list.append(
                    {
                        "name": item,
                        "path": rel,
                        "type": "file",
                        "mtime": st.st_mtime,
                    }
                )
            continue

        if stat.S_ISDIR(st.st_mode):
            children = _build_file_tree(base_dir, full)
            dirs_list.append({"name": item, "path": rel, "type": "dir", "children": children})
        else:
            files_list.append({"name": item, "path": rel, "type": "file", "mtime": st.st_mtime})

    return dirs_list + files_list


def handle_read_file(config, name, file_path):
    project_dir = _get_project_dir(config, name)
    full_path = _ensure_within_project(project_dir, file_path)

    if not os.path.exists(full_path):
        abort(404, "File not found")

    try:
        with open(full_path, encoding="utf-8") as f:
            content = f.read()
        return {"path": file_path, "content": content, "mtime": os.path.getmtime(full_path)}
    except UnicodeDecodeError:
        abort(400, "Binary file, cannot read as text")


def handle_check_file(config, name, file_path):
    project_dir = _get_project_dir(config, name)
    full_path = _ensure_within_project(project_dir, file_path)

    if not os.path.exists(full_path):
        return {"exists": False}

    return {"path": file_path, "mtime": os.path.getmtime(full_path)}


def handle_write_file(body, config, name, file_path):
    project_dir = _get_project_dir(config, name)
    full_path = _ensure_within_project(project_dir, file_path)

    content = body.get("content", "")
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

    return {"path": file_path, "saved": True}


def handle_delete_file(config, name, file_path):
    project_dir = _get_project_dir(config, name)
    full_path = _ensure_within_project(project_dir, file_path)

    # "." and "sub/.." resolve to the project root; rmtree would wipe the
    # whole project. Refuse before checking existence.
    if os.path.realpath(full_path) == os.path.realpath(project_dir):
        abort(400, "Cannot delete the project root")

    if not os.path.exists(full_path):
        abort(404, "File not found")

    import shutil

    if os.path.isdir(full_path):
        shutil.rmtree(full_path)
    else:
        os.remove(full_path)
    return {"path": file_path, "deleted": True}


def handle_mkdir(body, config, name):
    project_dir = _get_project_dir(config, name)

    dir_path = body.get("path", "").strip()
    if not dir_path:
        abort(400, "Directory path required")

    full_path = _ensure_within_project(project_dir, dir_path)

    if os.path.exists(full_path):
        abort(409, "Path already exists")

    os.makedirs(full_path, exist_ok=True)
    return {"path": dir_path, "created": True}


def handle_rename_path(body, config, name):
    project_dir = _get_project_dir(config, name)

    old_path = body.get("old_path", "").strip()
    new_path = body.get("new_path", "").strip()
    if not old_path or not new_path:
        abort(400, "old_path and new_path required")

    old_full = _ensure_within_project(project_dir, old_path)
    new_full = _ensure_within_project(project_dir, new_path)

    if os.path.realpath(old_full) == os.path.realpath(project_dir):
        abort(400, "Cannot rename the project root")

    if not os.path.exists(old_full):
        abort(404, "Source not found")

    if os.path.exists(new_full):
        abort(409, "Destination already exists")

    os.makedirs(os.path.dirname(new_full), exist_ok=True)
    os.rename(old_full, new_full)
    return {"old_path": old_path, "new_path": new_path, "renamed": True}


def _parse_multipart_headers(raw_headers):
    """Return ``(field_name, filename)`` from multipart part headers."""
    disposition = ""
    for line in re.split(r"\r?\n", raw_headers.decode("utf-8", errors="replace")):
        if line.lower().startswith("content-disposition:"):
            disposition = line.split(":", 1)[1].strip()
            break
    name_match = re.search(r'name="([^"]*)"', disposition)
    filename_match = re.search(r'filename="([^"]*)"', disposition)
    name = name_match.group(1) if name_match else ""
    filename = filename_match.group(1) if filename_match else None
    return name, filename


async def handle_upload(request, config, name):
    """Stream a multipart upload straight to disk.

    The upload route opts into ``stream_body=True`` so ``request.body`` is not
    buffered as one 50 MB blob. File bytes are written to a temporary file in
    the project as they arrive and moved into place after the multipart body
    has been parsed; the memory cost is one chunk per request.
    """
    project_dir = _get_project_dir(config, name)

    content_type = request.headers.get("content-type", "")
    if "multipart/form-data" not in content_type:
        abort(400, "Expected multipart/form-data")

    boundary = None
    for part in content_type.split(";"):
        part = part.strip()
        if part.startswith("boundary="):
            boundary = part[9:].strip('"')
            break

    if not boundary:
        abort(400, "Missing boundary")
    assert boundary is not None

    boundary_bytes = boundary.encode("utf-8", errors="replace")
    first_delim = b"--" + boundary_bytes
    marker = b"\r\n--" + boundary_bytes

    buf = b""
    state = "preamble"
    part_filename = None
    field_chunks: list[bytes] | None = None
    target_dir = ""
    current_file = None
    temp_path = None
    pending: list[tuple[str, str]] = []
    all_temps: list[str] = []

    try:
        async for chunk in request.body_stream():
            buf += chunk
            progressed = True
            while progressed:
                progressed = False
                if state == "preamble":
                    idx = buf.find(first_delim)
                    if idx < 0:
                        keep = len(first_delim) - 1
                        if len(buf) > keep:
                            buf = buf[-keep:]
                        break
                    buf = buf[idx + len(first_delim) :]
                    state = "after_delim"
                    progressed = True
                elif state == "after_delim":
                    if len(buf) < 2:
                        break
                    if buf.startswith(b"\r\n"):
                        buf = buf[2:]
                        state = "headers"
                        progressed = True
                    elif buf.startswith(b"\n"):
                        buf = buf[1:]
                        state = "headers"
                        progressed = True
                    elif buf.startswith(b"--"):
                        state = "done"
                        buf = b""
                    else:
                        abort(400, "Malformed multipart boundary")
                elif state == "headers":
                    sep_len = 4
                    idx = buf.find(b"\r\n\r\n")
                    if idx < 0:
                        idx = buf.find(b"\n\n")
                        sep_len = 2
                    if idx < 0:
                        break
                    raw_headers = buf[:idx]
                    buf = buf[idx + sep_len :]
                    part_name, part_filename = _parse_multipart_headers(raw_headers)
                    if part_filename:
                        fd, temp_path = tempfile.mkstemp(
                            prefix=".tinyleaf-upload-", dir=project_dir
                        )
                        all_temps.append(temp_path)
                        current_file = os.fdopen(fd, "wb")
                        part_filename = os.path.basename(part_filename)
                        state = "file"
                    else:
                        field_chunks = [] if part_name == "target_dir" else None
                        state = "field"
                    progressed = True
                elif state == "field":
                    idx = buf.find(marker)
                    if idx >= 0:
                        if field_chunks is not None:
                            field_chunks.append(buf[:idx])
                            target_dir = (
                                b"".join(field_chunks).decode("utf-8", errors="replace").strip()
                            )
                        buf = buf[idx + len(marker) :]
                        field_chunks = None
                        state = "after_delim"
                        progressed = True
                    else:
                        keep = len(marker) - 1
                        if len(buf) > keep:
                            if field_chunks is not None:
                                field_chunks.append(buf[:-keep])
                            buf = buf[-keep:]
                        break
                elif state == "file":
                    idx = buf.find(marker)
                    if idx >= 0:
                        assert current_file is not None
                        assert temp_path is not None
                        current_file.write(buf[:idx])
                        current_file.close()
                        current_file = None
                        pending.append((part_filename or "", temp_path))
                        temp_path = None
                        buf = buf[idx + len(marker) :]
                        state = "after_delim"
                        progressed = True
                    else:
                        keep = len(marker) - 1
                        if len(buf) > keep:
                            assert current_file is not None
                            current_file.write(buf[:-keep])
                            buf = buf[-keep:]
                        break
                elif state == "done":
                    buf = b""
                    break

        if state != "done":
            abort(400, "Incomplete multipart upload")

        uploaded = []
        for filename, tmp_path in pending:
            rel_path = os.path.join(target_dir, filename) if target_dir else filename
            full_path = os.path.join(project_dir, rel_path)
            if not _is_within_project(project_dir, full_path):
                continue
            os.makedirs(os.path.dirname(full_path), exist_ok=True)
            os.replace(tmp_path, full_path)
            uploaded.append(rel_path)

        return {"uploaded": uploaded, "count": len(uploaded)}
    finally:
        if current_file is not None:
            current_file.close()
        for tmp_path in all_temps:
            try:
                os.unlink(tmp_path)
            except OSError:
                pass


# ── Config ──


def handle_get_config(config, name):
    project_dir = _get_project_dir(config, name)

    if config["mode"] == "multi":
        registry.touch_project(config["config_dir"], name)

    config_data = _read_project_config(project_dir)
    if "main_file" not in config_data:
        config_data["main_file"] = _detect_main_file(project_dir)
    if "engine" not in config_data:
        config_data["engine"] = "pdflatex"

    return config_data


def handle_put_config(body, config, name):
    project_dir = _get_project_dir(config, name)

    existing = _read_project_config(project_dir)
    existing.update(body)
    if "docker_image" in body:
        _validate_docker_image(body["docker_image"], config)
    _write_project_config(project_dir, existing)
    return existing


# ── Compile ──


def _resolve_compile_main_file(project_dir, body, config_data):
    """Pick the TeX file to compile.

    The currently open .tex file wins when it exists inside the project.
    Otherwise fall back to the selected main file or auto-detection.
    """
    current = body.get("current_file")
    if isinstance(current, str) and current.lower().endswith(".tex"):
        full = os.path.join(project_dir, current)
        try:
            if (
                not os.path.isabs(current)
                and _is_within_project(project_dir, full)
                and os.path.isfile(full)
            ):
                return os.path.relpath(full, project_dir)
        except OSError:
            pass
    return body.get("main_file") or config_data.get("main_file") or _detect_main_file(project_dir)


async def handle_compile(body, config, name):
    project_dir = _get_project_dir(config, name)

    config_data = _read_project_config(project_dir)

    main_file = _resolve_compile_main_file(project_dir, body, config_data)
    engine = body.get("engine") or config_data.get("engine", "pdflatex")

    use_docker = body.get("use_docker", config_data.get("use_docker", config["use_docker"]))
    docker_image = (
        body.get("docker_image") or config_data.get("docker_image") or config["docker_image"]
    )
    if use_docker:
        _validate_docker_image(docker_image, config)
    config_dir = config.get("config_dir")
    registry_mirror = None
    if config_dir:
        settings = _read_settings(config_dir)
        registry_mirror = settings.get("registry_mirror") or None

    compile_id = await compiler.start_compile(
        project_dir=project_dir,
        main_file=main_file,
        engine=engine,
        use_docker=use_docker,
        docker_image=docker_image,
        registry_mirror=registry_mirror,
    )

    return {"compile_id": compile_id, "main_file": main_file, "engine": engine}


def handle_cancel_compile(compile_id):
    cancelled = compiler.cancel_compile(compile_id)
    return {"cancelled": cancelled}


async def sse_compile_stream(compile_id, name):
    """Async generator that yields SSE events for a compile job.

    Caller must verify the job exists before invoking this generator.
    """
    job = compiler.get_job(compile_id)

    async for entry in job.log_stream():
        yield _sse_frame(entry, event="log")

    done_data = {"status": job.status}
    if job.pdf_path:
        done_data["pdf_url"] = f"/api/projects/{name}/output/{job.pdf_path}"
    yield _sse_frame(done_data, event="done")


def _sse_frame(data, event=None):
    """Format a single SSE frame as bytes."""
    lines = []
    if event:
        lines.append(f"event: {event}")
    if isinstance(data, dict):
        lines.append(f"data: {json.dumps(data, ensure_ascii=False)}")
    else:
        lines.append(f"data: {data}")
    lines.append("")
    lines.append("")
    return "\n".join(lines)


# ── Output ──

_OUTPUT_MIME_MAP = {
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".bmp": "image/bmp",
    ".ico": "image/x-icon",
}


def handle_get_output(config, name, file_path):
    project_dir = _get_project_dir(config, name)
    full_path = _ensure_within_project(project_dir, file_path)

    if not os.path.isfile(full_path):
        abort(404, "Output file not found")

    ext = os.path.splitext(file_path)[1].lower()
    content_type = _OUTPUT_MIME_MAP.get(ext, "application/octet-stream")

    from pathlib import Path

    return FileResponse(Path(full_path), content_type=content_type)


# ── SyncTeX ──


def _find_synctex_file(project_dir):
    """Find the .synctex.gz or .synctex file for a project."""
    config_data = _read_project_config(project_dir)
    main_file = config_data.get("main_file") or _detect_main_file(project_dir)
    if not main_file:
        abort(404, "No main file found")

    base = os.path.splitext(main_file)[0]
    synctex_gz = os.path.join(project_dir, base + ".synctex.gz")
    synctex_plain = os.path.join(project_dir, base + ".synctex")

    if os.path.exists(synctex_gz):
        return synctex_gz
    if os.path.exists(synctex_plain):
        return synctex_plain

    abort(404, "SyncTeX file not found. Compile with -synctex=1")


def handle_synctex_query(query_params, config, name):
    project_dir = _get_project_dir(config, name)

    try:
        page = int(query_params.get("page", [None])[0])
        x = float(query_params.get("x", [None])[0])
        y = float(query_params.get("y", [None])[0])
    except (TypeError, ValueError, IndexError):
        abort(400, "Missing or invalid page/x/y parameters")

    synctex_path = _find_synctex_file(project_dir)

    try:
        data = synctex.parse_synctex(synctex_path, strip_prefix="/workspace/")
        result = synctex.inverse_search(data, page, x, y)
    except Exception as exc:
        raise _api_error(
            422,
            "SyncTeX parse error",
            "processing_failed",
            {"reason": str(exc)[:2000]},
        ) from exc

    if result is None:
        abort(404, "No match found")

    return result


def handle_synctex_forward(query_params, config, name):
    project_dir = _get_project_dir(config, name)

    file_param = query_params.get("file", [None])[0]
    line_param = query_params.get("line", [None])[0]

    if not file_param or not line_param:
        abort(400, "Missing file or line parameter")

    try:
        line_num = int(line_param)
    except ValueError:
        abort(400, "Invalid line parameter")

    synctex_path = _find_synctex_file(project_dir)

    try:
        data = synctex.parse_synctex(synctex_path, strip_prefix="/workspace/")
        result = synctex.forward_search(data, file_param, line_num)
    except Exception as exc:
        raise _api_error(
            422,
            "SyncTeX parse error",
            "processing_failed",
            {"reason": str(exc)[:2000]},
        ) from exc

    if result is None:
        abort(404, "No match found")

    return result


# ── Clean ──

_CLEAN_EXTENSIONS = git_ops.ARTIFACT_EXTENSIONS - {".synctex.gz"}


def handle_clean(config, name):
    project_dir = _get_project_dir(config, name)

    removed = []
    for root, dirs, filenames in os.walk(project_dir):
        dirs[:] = [d for d in dirs if not d.startswith(".")]
        for fname in filenames:
            if git_ops.artifact_extension(fname) not in _CLEAN_EXTENSIONS:
                continue
            full = os.path.join(root, fname)
            rel = os.path.relpath(full, project_dir)
            try:
                os.remove(full)
                removed.append(rel)
            except OSError:
                pass

    return {"removed": removed, "count": len(removed)}


# ── Word Count ──


def handle_word_count(config, name):
    project_dir = _get_project_dir(config, name)

    config_data = _read_project_config(project_dir)
    main_file = config_data.get("main_file") or _detect_main_file(project_dir)

    use_docker = config_data.get("use_docker", config["use_docker"])
    docker_image = config_data.get("docker_image") or config["docker_image"]
    if use_docker:
        _validate_docker_image(docker_image, config)

    # texcount resolves \input and \include relative to the working directory,
    # not relative to the main file. Run it from the main file's directory so
    # projects with the main file in a subdirectory count included files.
    main_dir = os.path.dirname(main_file)
    if main_dir == ".":
        main_dir = ""
    main_name = os.path.basename(main_file)
    texcount_cmd = ["texcount", "-inc", "-sum", "-merge", main_name]

    if use_docker:
        workdir = f"/workspace/{main_dir}" if main_dir else "/workspace"
        cmd = [
            "docker",
            "run",
            "--rm",
            "-v",
            f"{project_dir}:/workspace",
            "-w",
            workdir,
            docker_image,
        ] + texcount_cmd
        cwd = None
    else:
        cmd = texcount_cmd
        cwd = os.path.join(project_dir, main_dir) if main_dir else project_dir

    try:
        result = subprocess.run(
            cmd,
            cwd=cwd,
            capture_output=True,
            text=True,
            timeout=30,
        )
    except FileNotFoundError:
        dependency = "docker" if use_docker else "texcount"
        hint = (
            "Pull the configured image or enable Docker."
            if use_docker
            else "Enable Docker or install texcount locally."
        )
        raise _api_error(
            503,
            f"{dependency} not found",
            "dependency_missing",
            {"dependency": dependency, "hint": hint},
        )
    except subprocess.TimeoutExpired:
        raise _api_error(504, "texcount timed out", "timeout", {"dependency": "texcount"})

    if result.returncode != 0:
        stderr = result.stderr.strip() or result.stdout.strip()
        raise _api_error(
            422,
            "texcount failed",
            "processing_failed",
            {"stderr": stderr[:2000]},
        )

    return _parse_texcount_output(result.stdout)


def _parse_texcount_output(output):
    stats = {
        "words_in_text": 0,
        "words_in_headers": 0,
        "words_outside_text": 0,
        "words_in_captions": 0,
        "math_inline": 0,
        "math_display": 0,
    }

    patterns = {
        "words_in_text": r"Words in text:\s*(\d+)",
        "words_in_headers": r"Words in headers:\s*(\d+)",
        "words_outside_text": r"Words outside text.*?:\s*(\d+)",
        "words_in_captions": r"Words in float captions:\s*(\d+)",
        "math_inline": r"Number of math inlines:\s*(\d+)",
        "math_display": r"Number of math displayed:\s*(\d+)",
    }

    for key, pattern in patterns.items():
        match = re.search(pattern, output)
        if match:
            stats[key] = int(match.group(1))

    stats["total"] = (
        stats["words_in_text"] + stats["words_in_headers"] + stats["words_outside_text"]
    )

    return stats


# ── Export ──

_EXPORT_SKIP_DIRS = {".git", "__pycache__", ".tinyleaf"}

_EXPORT_SKIP_EXTS = git_ops.ARTIFACT_EXTENSIONS


def handle_export_zip(config, name):
    project_dir = _get_project_dir(config, name)

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(project_dir):
            dirs[:] = [d for d in dirs if d not in _EXPORT_SKIP_DIRS]
            for fname in files:
                if fname == CONFIG_FILE:
                    continue
                if git_ops.artifact_extension(fname) in _EXPORT_SKIP_EXTS:
                    continue
                full = os.path.join(root, fname)
                arcname = os.path.relpath(full, project_dir)
                zf.write(full, arcname)

    data = buf.getvalue()
    safe_name = name.replace(" ", "_") if name else "project"
    return Response(
        body=data,
        status_code=200,
        content_type="application/zip",
        headers={
            "Content-Disposition": f'attachment; filename="{safe_name}.zip"',
        },
    )


# ── Search ──

_SEARCH_SKIP_DIRS = {".git", "__pycache__", ".ruff_cache", "node_modules"}
_SEARCH_BINARY_EXTS = {
    ".pdf",
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".svg",
    ".webp",
    ".bmp",
    ".ico",
    ".zip",
    ".tar",
    ".gz",
    ".bz2",
    ".xz",
    ".7z",
    ".rar",
    ".exe",
    ".dll",
    ".so",
    ".dylib",
    ".o",
    ".a",
    ".woff",
    ".woff2",
    ".ttf",
    ".otf",
    ".eot",
    ".mp3",
    ".mp4",
    ".avi",
    ".mov",
    ".wav",
    ".flac",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
}


def handle_search_files(query_params, config, name):
    project_dir = _get_project_dir(config, name)

    query = query_params.get("q", [None])[0]
    if not query:
        abort(400, "Missing search query")

    case_sensitive = query_params.get("case", ["0"])[0] == "1"
    max_results = 500

    flags = 0 if case_sensitive else re.IGNORECASE
    try:
        pattern = re.compile(re.escape(query), flags)
    except re.error:
        abort(400, "Invalid search pattern")

    results = {}
    total = 0

    for root, dirs, filenames in os.walk(project_dir):
        dirs[:] = [d for d in dirs if d not in _SEARCH_SKIP_DIRS]
        for fname in sorted(filenames):
            if fname.endswith(".synctex.gz"):
                continue
            ext = os.path.splitext(fname)[1].lower()
            if ext in _SEARCH_BINARY_EXTS:
                continue

            full = os.path.join(root, fname)
            rel = os.path.relpath(full, project_dir)

            try:
                with open(full, encoding="utf-8") as f:
                    for line_num, line_text in enumerate(f, 1):
                        if pattern.search(line_text):
                            if rel not in results:
                                results[rel] = []
                            results[rel].append(
                                {
                                    "line": line_num,
                                    "text": line_text.rstrip("\n\r")[:300],
                                }
                            )
                            total += 1
                            if total >= max_results:
                                break
            except (UnicodeDecodeError, OSError):
                continue

            if total >= max_results:
                break
        if total >= max_results:
            break

    return {
        "query": query,
        "case_sensitive": case_sensitive,
        "results": results,
        "total": total,
        "truncated": total >= max_results,
    }


# ── Symbols (labels & citations) ──

_SYMBOLS_SKIP_DIRS = {".git", "__pycache__", ".ruff_cache", "node_modules"}


def handle_project_symbols(config, name):
    project_dir = _get_project_dir(config, name)

    labels = []
    citations = []

    for root, dirs, files in os.walk(project_dir):
        dirs[:] = [d for d in dirs if d not in _SYMBOLS_SKIP_DIRS]
        for fname in files:
            full = os.path.join(root, fname)
            rel = os.path.relpath(full, project_dir)

            if fname.endswith(".tex"):
                try:
                    with open(full, encoding="utf-8", errors="replace") as fh:
                        for i, line in enumerate(fh, 1):
                            for m in re.finditer(r"\\label\{([^}]+)\}", line):
                                labels.append(
                                    {
                                        "key": m.group(1),
                                        "file": rel,
                                        "line": i,
                                        "context": line.strip()[:80],
                                    }
                                )
                except OSError:
                    continue

            elif fname.endswith(".bib"):
                try:
                    with open(full, encoding="utf-8", errors="replace") as fh:
                        content = fh.read()
                except OSError:
                    continue

                for m in re.finditer(r"@\w+\{([^,\s]+),", content):
                    key = m.group(1)
                    pos = m.end()
                    window = content[pos : pos + 500]
                    title_m = re.search(r"title\s*=\s*[{\"]([^}\"]+)", window)
                    author_m = re.search(r"author\s*=\s*[{\"]([^}\"]+)", window)
                    year_m = re.search(r"year\s*=\s*[{\"](\d{4})", window)
                    citations.append(
                        {
                            "key": key,
                            "title": title_m.group(1).strip() if title_m else "",
                            "author": author_m.group(1).strip()[:50] if author_m else "",
                            "year": year_m.group(1) if year_m else "",
                            "file": rel,
                        }
                    )

    return {"labels": labels, "citations": citations}


# ── Git ──


def handle_git_branches(query_params, config, name):
    """List branches, optionally fetching first."""
    project_dir = _get_project_dir(config, name)

    fetch_info = None
    if query_params.get("fetch", [""])[0] == "true":
        fetch_info = git_ops.fetch(project_dir)
    result = git_ops.list_branches(project_dir)
    if fetch_info is not None:
        result["fetch"] = fetch_info
    return result


def handle_git_switch_branch(body, config, name):
    project_dir = _get_project_dir(config, name)
    branch = body.get("branch", "").strip()
    if not branch:
        abort(400, "Branch name required")
    force = body.get("force", False)
    return git_ops.switch_branch(project_dir, branch, force=force)


def handle_git_create_branch(body, config, name):
    project_dir = _get_project_dir(config, name)
    branch_name = body.get("name", "").strip()
    if not branch_name:
        abort(400, "Branch name required")
    start_point = body.get("start_point", "").strip() or None
    return git_ops.create_branch(project_dir, branch_name, start_point=start_point)


def handle_git_delete_branch(body, config, name, branch_name):
    project_dir = _get_project_dir(config, name)
    force = body.get("force", False)
    return git_ops.delete_branch(project_dir, branch_name, force=force)


def handle_git_stash(config, name):
    project_dir = _get_project_dir(config, name)
    return git_ops.stash(project_dir)


def handle_git_stash_pop(config, name):
    project_dir = _get_project_dir(config, name)
    return git_ops.stash_pop(project_dir)


def handle_git_status(query_params, config, name):
    project_dir = _get_project_dir(config, name)
    include = query_params.get("include_artifacts", ["0"])[0].lower()
    return git_ops.status(project_dir, include_artifacts=include in ("1", "true", "yes"))


def _parse_diff_qs(query_params):
    staged_raw = query_params.get("staged", ["both"])[0]
    staged = staged_raw if staged_raw in ("both", "staged", "unstaged") else "both"
    fmt_raw = query_params.get("format", ["text"])[0]
    fmt = "json" if fmt_raw == "json" else "text"
    return staged, fmt


def handle_git_diff(query_params, config, name):
    project_dir = _get_project_dir(config, name)
    commit = query_params.get("commit", [""])[0] if query_params else ""
    if commit:
        result = git_ops.show_commit(project_dir, commit)
        return Response(
            body=result.encode("utf-8"),
            content_type="text/plain; charset=utf-8",
        )
    staged, fmt = _parse_diff_qs(query_params)
    result = git_ops.diff(project_dir, staged=staged, fmt=fmt)
    if fmt == "json":
        return result
    return Response(
        body=result.encode("utf-8"),
        content_type="text/plain; charset=utf-8",
    )


def handle_git_diff_file(query_params, config, name, file_path):
    project_dir = _get_project_dir(config, name)
    staged, fmt = _parse_diff_qs(query_params)
    result = git_ops.diff(project_dir, file_path=file_path, staged=staged, fmt=fmt)
    if fmt == "json":
        return result
    return Response(
        body=result.encode("utf-8"),
        content_type="text/plain; charset=utf-8",
    )


def handle_git_commit(body, config, name):
    project_dir = _get_project_dir(config, name)

    message = body.get("message", "").strip()
    if not message:
        abort(400, "Commit message required")

    allow_artifacts = body.get("allow_artifacts") is True
    files = body.get("files")
    if files is not None and (
        not isinstance(files, list) or not all(isinstance(path, str) and path for path in files)
    ):
        raise _api_error(400, "files must be a list of paths", "bad_request")
    if not allow_artifacts:
        if files:
            blocked = [path for path in files if git_ops.is_build_artifact(path)]
            if blocked:
                raise _api_error(
                    400,
                    "Refusing to commit build artifacts",
                    "artifacts_not_allowed",
                    {"paths": blocked},
                )
        else:
            status = git_ops.status(project_dir, include_artifacts=True)
            files = [
                entry["path"]
                for entry in status.get("files", [])
                if not git_ops.is_build_artifact(entry["path"])
            ]
            if not files:
                return {"success": False, "message": "No files to commit"}
    return git_ops.commit(project_dir, message, files=files)


def handle_git_ignore_artifacts(body, config, name):
    """Write artifact patterns to .gitignore and optionally untrack them."""
    project_dir = _get_project_dir(config, name)
    if not isinstance(body, dict):
        raise _api_error(400, "Request body must be a JSON object", "bad_request")
    if not git_ops.has_git(project_dir):
        raise _api_error(400, "Not a git repository", "not_a_git_repository")
    dry_run = body.get("dry_run", False)
    untrack = body.get("untrack", True)
    if not isinstance(dry_run, bool) or not isinstance(untrack, bool):
        raise _api_error(400, "dry_run and untrack must be booleans", "bad_request")
    return git_ops.ignore_build_artifacts(project_dir, dry_run=dry_run, untrack=untrack)


def handle_git_push(config, name):
    project_dir = _get_project_dir(config, name)
    return git_ops.push(project_dir)


def handle_git_pull(config, name):
    project_dir = _get_project_dir(config, name)
    return git_ops.pull(project_dir)


def handle_git_log(config, name):
    project_dir = _get_project_dir(config, name)
    return JSONResponse(git_ops.log(project_dir))


# ── Git Worktrees ──


def handle_git_worktree_list(config, name):
    project_dir = _get_project_dir(config, name)
    worktrees = git_ops.worktree_list(project_dir)
    active_path = os.path.realpath(project_dir)
    for worktree in worktrees:
        worktree["is_current"] = os.path.realpath(worktree["path"]) == active_path
    return JSONResponse(worktrees)


def handle_git_worktree_add(body, config, name):
    project_dir = _get_project_dir(config, name)
    branch = body.get("branch", "").strip()
    if not branch:
        abort(400, "Branch name required")
    # Default path: sibling directory named <project>--<branch>
    wt_name = body.get("name", "").strip() or branch.replace("/", "-")
    if os.sep in wt_name or wt_name.startswith(".") or ".." in wt_name:
        abort(400, "Invalid worktree name")
    parent_dir = os.path.dirname(os.path.abspath(project_dir))
    project_basename = os.path.basename(os.path.abspath(project_dir))
    wt_path = os.path.join(parent_dir, f"{project_basename}--{wt_name}")
    return git_ops.worktree_add(project_dir, wt_path, branch)


def handle_git_worktree_remove(body, config, name):
    project_dir = _get_project_dir(config, name)
    path = body.get("path", "").strip()
    if not path:
        abort(400, "Worktree path required")
    force = body.get("force", False)
    return git_ops.worktree_remove(project_dir, path, force=force)


def handle_git_worktree_switch(body, config, name):
    """Switch the active worktree for this server session only.

    Multi-project overrides live in memory and never modify the project
    registry. The target must belong to the current repository's worktrees.
    """
    project_dir = _get_project_dir(config, name)
    path = body.get("path", "").strip()
    if not path:
        abort(400, "Worktree path required")
    if not os.path.isdir(path):
        abort(404, f"Worktree directory not found: {path}")
    if not git_ops.has_git(path):
        abort(400, f"Not a git repository or worktree: {path}")

    allowed = {
        os.path.realpath(worktree["path"]) for worktree in git_ops.worktree_list(project_dir)
    }
    resolved = os.path.realpath(path)
    if resolved not in allowed:
        abort(400, "Target is not a worktree of the current project")

    if config["mode"] == "single":
        config["project_path"] = resolved
    else:
        config.setdefault("project_overrides", {})[name] = resolved
    return {"success": True, "path": resolved}
