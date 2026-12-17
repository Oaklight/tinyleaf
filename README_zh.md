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
  <a href="https://github.com/Oaklight/tinyleaf/blob/master/README.md">English Version</a> ·
  <a href="https://tinyleaf.readthedocs.io">文档</a> ·
  <a href="https://github.com/Oaklight/tinyleaf/blob/master/BRAND.md">品牌资产</a>
</p>

**Tinyleaf 是一个 tiny、local-first 的 TeX 浏览器编辑器。**

它提供类似 Overleaf 的编辑体验，但不需要部署完整的 Overleaf 服务栈。
安装一个 Python 包，指向一个 LaTeX 项目目录，就可以在浏览器里编辑、
预览 PDF、查看编译日志、使用 Git、搜索、查看大纲和多标签编辑。

```bash
pip install tinyleaf

# 打开单个项目。默认使用 Docker 中的 TeX Live 编译。
tinyleaf /path/to/my-thesis

# 或者使用本机 TeX 安装。
tinyleaf /path/to/my-thesis --no-docker

# 启动项目注册表。
tinyleaf
```

## 为什么是 Tinyleaf？

Tinyleaf 位于本地编辑器和完整协作 LaTeX 平台之间：

- **Local-first** — 项目文件保留在你的文件系统中
- **可自托管** — 可运行在笔记本、工作站、实验室服务器或 VPS 上
- **运行时很小** — 仅依赖 Python 标准库；无需数据库、Node.js 服务、Redis 或 MongoDB
- **浏览器界面** — CodeMirror 编辑器、PDF 预览、文件树、Git 面板和设置界面
- **编译方式灵活** — 默认使用 Docker 化 TeX Live，也可用 `--no-docker` 调用本机 `latexmk`
- **单用户优先** — 面向个人写作工作流，而不是完整多人 SaaS 克隆

## 功能

### 编辑

- CodeMirror 6 编辑器和 LaTeX 语法高亮
- 多标签编辑，快速打开与命令面板（`Ctrl+P`）
- 自动配对 `\begin{...}` / `\end{...}`
- 文件内查找和项目级全文搜索
- LaTeX 大纲侧边栏，支持递归解析 `\input` / `\include`
- 从项目符号中补全 `\ref{}`、`\cite{}` 和 `\label{}`
- 项目、文件与行号的深链接
- 中英文界面，7 套主题，支持明暗模式

### PDF 与编译

- PDF.js 预览，编译后自动刷新
- 页码导航、缩放控制和 PDF 文本搜索
- 基于 SSE 的实时编译日志
- 编译输出中的 `file.tex:line` 可点击跳转
- SyncTeX 正向/反向搜索
- 基于 `texcount` 的字数/页数统计
- 导出项目为 ZIP

### 项目与工作流

- 单项目模式：直接打开任意目录
- 多项目注册表：存储在 `~/.config/tinyleaf/projects.json`
- 项目卡片：显示编译状态和快捷操作
- 文件树：新建、上传、重命名、删除和搜索
- 文件树与 Git 变更列表区分构建产物
- Git 状态、差异、提交、推送、拉取、日志、分支与工作树
- 在 Git 面板中忽略构建产物

## 安装

```bash
pip install tinyleaf
```

Tinyleaf **没有额外 Python 运行时依赖**，仅使用标准库。Web 编辑器资源随包一起分发。

编译后端可二选一：

| 后端 | 命令 | 要求 |
|---|---|---|
| Docker TeX Live | `tinyleaf /path/to/project` | 已安装 Docker |
| 本机 TeX Live | `tinyleaf /path/to/project --no-docker` | `PATH` 中可用 `latexmk` |

## 使用方法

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

常见示例：

```bash
# 打开项目并使用 Docker 编译。
tinyleaf ~/papers/my-paper

# 使用本机 latexmk，而不是 Docker。
tinyleaf ~/papers/my-paper --no-docker

# 在服务器上监听所有网卡。非回环地址必须提供 token。
printf '%s' "$(openssl rand -hex 24)" > ~/.tinyleaf-token
chmod 600 ~/.tinyleaf-token
tinyleaf ~/papers/my-paper --host 0.0.0.0 --port 14159 \
    --token-file ~/.tinyleaf-token --allowed-host papers.example.com

# 首次浏览器登录：打开一次 http://SERVER:14159/?token=THE_TOKEN
# 脚本可发送：Authorization: Bearer THE_TOKEN

# 打开多项目注册表。
tinyleaf
```

默认情况下 Tinyleaf 绑定 `127.0.0.1` 且不需要认证。绑定非回环地址时必须提供
token；在主机名或反向代理后使用时设置 `--allowed-host`，使用 `--read-only`
可拒绝所有修改类请求。

## 多项目注册表

不传 `project_path` 时，Tinyleaf 会打开项目注册表。注册表将项目名称映射到
文件系统任意位置的绝对路径。

在项目页面你可以：

- **打开文件夹** — 注册已有目录
- **新建项目** — 在指定位置创建新项目
- **移除** — 取消注册项目，可选择删除文件
- **切换视图** — 网格/列表布局，并持久化偏好

## 快捷键

macOS 上 Mod 键为 `Cmd`，其余平台为 `Ctrl`。

| 快捷键 | 操作 |
|---|---|
| `Ctrl+S` | 保存当前文件 |
| `Ctrl+F` / `Ctrl+H` | 文件内查找 / 替换 |
| `Ctrl+Enter` | 编译 |
| `Ctrl+\`` | 开关编译日志 |
| `Ctrl+P` | 快速打开 / 命令面板 |
| `Ctrl+B` | 开关侧边栏 |
| `Ctrl+Shift+E` / `G` / `F` / `O` | 文件 / Git / 搜索 / 大纲标签 |
| `Ctrl+Tab` / `Ctrl+Shift+Tab` | 下一个 / 上一个标签 |
| `Ctrl+W` | 关闭标签 |
| `Ctrl+Shift+Alt+C` | Git 提交 |
| `Ctrl+Shift+Alt+P` | Git 推送 |
| `Ctrl+Shift+Enter` | SyncTeX 正向搜索 |
| `Ctrl+F`（PDF 面板） | 搜索 PDF 文本 |
| `Ctrl+Shift+1` / `2` / `3` | 编辑器 / 分栏 / PDF 布局 |
| `Ctrl+/` | 快捷键帮助 |

快捷键可在设置中自定义。

## Docker Compose

使用 Docker Compose 快速启动：

```bash
export TINYLEAF_TOKEN="$(openssl rand -hex 24)"
docker compose up
```

容器绑定 `0.0.0.0`，未设置 `TINYLEAF_TOKEN` 时 Compose 会拒绝启动。Tinyleaf
运行在 `http://localhost:14159`，首次在浏览器访问时必须带上令牌：

```text
http://localhost:14159/?token=$TINYLEAF_TOKEN
```

如果客户端使用其他主机名或 IP，请在启动前把 `TINYLEAF_ALLOWED_HOST` 设为该值。

## Tinyleaf vs. Overleaf CE

| | Tinyleaf | Overleaf CE |
|---|---|---|
| 主要场景 | 个人/本地 TeX 编辑 | 多用户协作平台 |
| 安装 | `pip install tinyleaf` | Docker Compose 服务栈 |
| 运行服务 | Python 标准库服务器 | MongoDB、Redis、Node.js、CLSI 等 |
| 项目存储 | 你的文件系统 | 应用托管的存储 |
| 编译方式 | Docker TeX Live 或本机 `latexmk` | CLSI 服务 |
| Git 工作流 | 内置轻量 UI | Git Bridge |
| 协作 | 单用户优先 | 多用户 |

Tinyleaf 不试图复刻完整的 Overleaf 协作模型。它服务于想要快速、自托管、
浏览器化 TeX 编辑体验的个人写作者。

## 文档

- [文档](https://tinyleaf.readthedocs.io)
- [品牌资产](https://github.com/Oaklight/tinyleaf/blob/master/BRAND.md)
- [商标与命名政策](https://github.com/Oaklight/tinyleaf/blob/master/TRADEMARKS.md)

## 许可证

AGPL-3.0-or-later
