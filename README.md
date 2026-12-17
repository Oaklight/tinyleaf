<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/Oaklight/tinyleaf@master/assets/brand/tinyleaf-leafpen-readme-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://cdn.jsdelivr.net/gh/Oaklight/tinyleaf@master/assets/brand/tinyleaf-leafpen-readme-light.svg">
    <img src="https://cdn.jsdelivr.net/gh/Oaklight/tinyleaf@master/assets/brand/tinyleaf-leafpen-readme.svg" alt="Tinyleaf" width="560">
  </picture>
</p>

<p align="center">
  <a href="https://pypi.org/project/tinyleaf/"><img src="https://img.shields.io/pypi/v/tinyleaf?color=green" alt="PyPI version"></a>
  <a href="https://github.com/Oaklight/tinyleaf/releases/latest"><img src="https://img.shields.io/github/v/release/Oaklight/tinyleaf?color=green" alt="GitHub release"></a>
  <a href="https://github.com/Oaklight/tinyleaf/actions/workflows/lint.yml"><img src="https://github.com/Oaklight/tinyleaf/actions/workflows/lint.yml/badge.svg" alt="CI"></a>
  <a href="https://www.gnu.org/licenses/agpl-3.0"><img src="https://img.shields.io/badge/License-AGPL_v3-blue.svg" alt="License: AGPL v3"></a>
  <a href="https://tinyleaf.readthedocs.io"><img src="https://img.shields.io/badge/docs-readthedocs-blue" alt="Documentation"></a>
</p>

<p align="center">
  <a href="https://github.com/Oaklight/tinyleaf/blob/master/README_zh.md">中文版</a> ·
  <a href="https://tinyleaf.readthedocs.io">Documentation</a> ·
  <a href="https://github.com/Oaklight/tinyleaf/blob/master/BRAND.md">Brand assets</a>
</p>

**Tinyleaf is a tiny, local-first TeX editor that runs in your browser.**

It gives you an Overleaf-like editing experience without a full Overleaf stack.
Install one Python package, point it at a LaTeX project, and edit from a clean web
UI with PDF preview, compile logs, Git tools, search, outline, and multi-tab
editing.

```bash
pip install tinyleaf

# Open one project. Docker-based TeX Live compilation is enabled by default.
tinyleaf /path/to/my-thesis

# Or use a local TeX installation instead.
tinyleaf /path/to/my-thesis --no-docker

# Launch the project registry.
tinyleaf
```

## Why Tinyleaf?

Tinyleaf sits between a local editor and a full collaborative LaTeX platform:

- **Local-first** — your projects stay on your filesystem
- **Self-hosted** — run it on your laptop, workstation, lab server, or VPS
- **Small runtime** — Python standard library only; no database, Node.js service, Redis, or MongoDB
- **Browser UI** — CodeMirror editor, PDF preview, file tree, Git panel, and settings
- **Flexible compilation** — Dockerized TeX Live by default, or local `latexmk` with `--no-docker`
- **Single-user focused** — designed for individual writing workflows, not a multi-user SaaS clone

## Features

### Editing

- CodeMirror 6 editor with LaTeX syntax highlighting
- Multi-tab editing with quick open and command palette (`Ctrl+P`)
- Auto-pair `\begin{...}` / `\end{...}`
- Find in file and project-wide search
- LaTeX outline sidebar with recursive `\input` / `\include` support
- `\ref{}`, `\cite{}`, and `\label{}` autocomplete from project symbols
- Deep links to a project, file, and line
- English and Chinese UI, 7 UI themes with light/dark mode

### PDF and compilation

- PDF.js preview with live reload
- Page navigation, zoom controls, and PDF text search
- Real-time compile logs over SSE
- Clickable `file.tex:line` entries in compile output
- SyncTeX forward/reverse search
- Word/page statistics via `texcount`
- Export project as ZIP

### Projects and workflow

- Single-project mode: open any directory directly
- Multi-project registry stored at `~/.config/tinyleaf/projects.json`
- Project cards with compile status and quick actions
- File tree with create, upload, rename, delete, and search
- Artifact-aware file tree and Git changes list
- Git status, diff, commit, push, pull, log, branches, and worktrees
- Ignore build artifacts from the Git panel

## Installation

```bash
pip install tinyleaf
```

Tinyleaf has **zero Python runtime dependencies** beyond the standard library.
The web editor assets are bundled with the package.

For compilation, choose one of:

| Backend | Command | Requirements |
|---|---|---|
| Docker TeX Live | `tinyleaf /path/to/project` | Docker installed |
| Local TeX Live | `tinyleaf /path/to/project --no-docker` | `latexmk` available in `PATH` |

## Usage

```text
usage: tinyleaf [-h] [-V] [--projects-dir DIR] [--config-dir DIR]
                [--browse-root DIR] [--token TOKEN] [--token-file FILE]
                [--allowed-host HOST] [--read-only] [--insecure-no-auth]
                [--json] [--print-url] [--pid-file PATH] [--log-file PATH]
                [--docker | --no-docker] [--image IMAGE] [--port PORT]
                [--host HOST] [--no-browser] [--ssl-cert FILE]
                [--ssl-key FILE]
                [project_path]
```

Common examples:

```bash
# Open a project and compile with Docker.
tinyleaf ~/papers/my-paper

# Use local latexmk instead of Docker.
tinyleaf ~/papers/my-paper --no-docker

# Bind to all interfaces on a server. Off loopback a token is required.
printf '%s' "$(openssl rand -hex 24)" > ~/.tinyleaf-token
chmod 600 ~/.tinyleaf-token
tinyleaf ~/papers/my-paper --host 0.0.0.0 --port 14159 \
    --token-file ~/.tinyleaf-token --allowed-host papers.example.com

# First browser login: open http://SERVER:14159/?token=THE_TOKEN once.
# Scripts can send: Authorization: Bearer THE_TOKEN

# Start the multi-project registry view.
tinyleaf
```

By default Tinyleaf binds to `127.0.0.1` with no authentication. Binding to a
non-loopback address requires a token; use `--allowed-host` when serving behind
a hostname or reverse proxy, and `--read-only` to reject every mutating request.

## Multi-project registry

When launched without a `project_path`, Tinyleaf opens a project registry. The
registry maps project names to absolute paths anywhere on the filesystem.

From the project page you can:

- **Open Folder** — register an existing directory
- **New Project** — create a new project at a chosen location
- **Remove** — unregister a project, optionally deleting files
- **Switch views** — grid/list layout with persistent preferences

## Keyboard shortcuts

On macOS, the Mod key is `Cmd` instead of `Ctrl`.

| Shortcut | Action |
|---|---|
| `Ctrl+S` | Save current file |
| `Ctrl+F` / `Ctrl+H` | Find / replace in file |
| `Ctrl+Enter` | Compile |
| `Ctrl+\`` | Toggle compile log |
| `Ctrl+P` | Quick open / command palette |
| `Ctrl+B` | Toggle sidebar |
| `Ctrl+Shift+E` / `G` / `F` / `O` | Files / Git / Search / Outline tab |
| `Ctrl+Tab` / `Ctrl+Shift+Tab` | Next / previous tab |
| `Ctrl+W` | Close tab |
| `Ctrl+Shift+Alt+C` | Git commit |
| `Ctrl+Shift+Alt+P` | Git push |
| `Ctrl+Shift+Enter` | SyncTeX forward search |
| `Ctrl+F` (PDF pane) | Search PDF text |
| `Ctrl+Shift+1` / `2` / `3` | Editor / split / PDF layout |
| `Ctrl+/` | Shortcut help |

Shortcuts can be overridden in Settings.

## Docker Compose

For a simple containerized setup:

```bash
export TINYLEAF_TOKEN="$(openssl rand -hex 24)"
docker compose up
```

Compose refuses to start without `TINYLEAF_TOKEN` because the container binds
`0.0.0.0`. Tinyleaf starts at `http://localhost:14159`; the first browser visit
must include the token:

```text
http://localhost:14159/?token=$TINYLEAF_TOKEN
```

If clients use a different hostname or IP, set `TINYLEAF_ALLOWED_HOST` to that
value before starting Compose.

## Tinyleaf vs. Overleaf CE

| | Tinyleaf | Overleaf CE |
|---|---|---|
| Primary use case | Personal/local TeX editing | Multi-user collaborative platform |
| Install | `pip install tinyleaf` | Docker Compose stack |
| Runtime services | Python stdlib server | MongoDB, Redis, Node.js, CLSI, etc. |
| Project storage | Your filesystem | Application-managed storage |
| Compilation | Docker TeX Live or local `latexmk` | CLSI service |
| Git workflow | Built-in lightweight UI | Git Bridge |
| Collaboration | Single-user focused | Multi-user |

Tinyleaf is not trying to replace the full Overleaf collaboration model. It is
for writers who want a fast, self-hosted browser editor for their own TeX
projects.

## Documentation

- [Documentation](https://tinyleaf.readthedocs.io)
- [Brand assets](https://github.com/Oaklight/tinyleaf/blob/master/BRAND.md)
- [Trademark and naming policy](https://github.com/Oaklight/tinyleaf/blob/master/TRADEMARKS.md)

## License

AGPL-3.0-or-later
