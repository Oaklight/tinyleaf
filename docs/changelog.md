---
hide:
  - navigation
---

# 更新日志

本文件记录项目的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/spec/v2.0.0.html)。

## [Unreleased]

## [0.10.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.10.0) - 2027-01-02

### 新增

- PDF 文本层支持选中、强调色高亮和复制（#149）
- 可编辑项目标题、会话内 worktree 切换及当前 worktree 状态（#150）
- 面板管理的 API 认证，包含仅所有者可写的原子 token 存储、启动 token 优先级及每客户端限流（#150）
- 可选公开 profile：默认拒绝资产访问、独立登录页、精确 Origin 检查、Secure Cookie、HSTS 及可选的有限回环 TCP 中继；默认不创建公网隧道（#150）

### 变更

- 重设计侧边栏、按钮、搜索框、设置色板、项目仪表盘及编译/PDF 控件，支持键盘和移动设备（#150）
- 按需加载标签页、语言模块、PDF 页面及文本提取；构建时打包 vendor 模块和 Jost 字体（#150）
- 缓存 Docker 镜像和 `latexmk` 探测结果，复用中间文件，仅在需要时运行 BibTeX/引擎（#149）
- 清理时保留 SyncTeX 数据，规范化 worktree 路径，添加正向/反向目标高亮（#150）

### 修复

- 修正编辑器范围选择和光标颜色（#149）
- 消除 diff 加载竞态（#150）
- native 和 musl Nuitka 数据清单加入 `login.html`，并添加回归测试（#151）

发布资源热修复：`v0.10.0` tag 从 `9d8e0c6` 移至 `d832d7c`；六个二进制资源均已重新构建并在验证后替换。Wheel、sdist 及其 attestations 不变。

## [0.9.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.9.0) - 2026-12-21

### 新增

- 可搜索文件夹选择器，支持 editable path bar、breadcrumbs、隐藏文件夹切换、有界文件夹搜索及一键 Open Folder 注册（#145）

### 变更

- 重写两个 README，使用居中 header、CDN 资源及当前 0.8.x 用法（#139）
- PDF 始终按 `devicePixelRatio` 渲染，移除冗余的 HD/Fast 开关（#143）
- vendored `httpserver` 从 0.7.2 更新至 0.9.1（#134）

### 修复

- `texcount` 相对于主文件所在目录解析被包含文件（#142）
- 仅在编译失败时打开编译日志；成功和取消的编译保持面板关闭（#144）

### 内部

- musl 二进制构建固定 Nuitka 4.3.5，避免 Alpine `ldd` 失败（#140）
- 修复后续 musl Nuitka 固定中的 shell continuation（#141）

## [0.8.2](https://github.com/Oaklight/tinyleaf/releases/tag/v0.8.2) - 2026-12-17

### 修复

- 恢复紧凑的原生复选框、侧边栏和编译日志滚动、breadcrumb 复制链接尺寸及状态栏布局（#138）

## [0.8.1](https://github.com/Oaklight/tinyleaf/releases/tag/v0.8.1) - 2026-12-17

### 修复

- 扫描时跳过已消失的文件树条目，统一侧边栏/编辑器等宽字体（#137）

### 内部

- 防止 zerodep 更新降级，并报告跳过的模块及版本差异（#135）
- 加固 zerodep guard 的 schema 和依赖验证，防止定时/手动运行竞争（#136）

## [0.8.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.8.0) - 2026-11-17

### 新增

- 并行下载 vendor JS 模块，并通过 SHA-256 清单增量缓存，跳过未变化文件（#77）
- Token 认证（`--token` / `TINYLEAF_TOKEN`、`--token-file`）、可选只读模式（`--read-only`）和主机白名单（`--allowed-host`），带 DNS 重绑定防护（#122）
- `POST /api/auth/logout` 端点，用于清除会话 Cookie（#129）
- 结构化 JSON 错误（稳定错误码、请求 ID）、安全响应头，以及 `GET /api/health`、`/api/version`、`/api/schema` 元数据端点（#121）
- CLI 自动化：机器可读启动输出、PID/日志文件、变更审计日志（#126）
- Git 构建产物过滤：LaTeX 构建产物从状态中隐藏并在提交时保护；新增 `POST /api/projects/{name}/git/ignore-artifacts`（#125、#131）
- UI：深链接、命令面板操作、API 访问面板（#132）
- UI：感知构建产物的文件/Git 视图、项目卡片、编译反馈（#130）
- UI：响应式移动布局、更大的触控目标、可访问性改进（#127）
- 设置面板中的 Docker 拉取进度流式显示（#111）
- Docker 快速开始文档补充 `TINYLEAF_TOKEN`（#128）

### 变更

- **breaking**：绑定到非回环地址时现在必须设置 `TINYLEAF_TOKEN`（或 `--token-file`）；仅在可信网络中才使用 `--insecure-no-auth`（#122）
- **breaking**：API 错误改为 `{error, code, detail, request_id}` 结构；解析旧纯文本错误的客户端需要适配（#121）
- **breaking**：默认拒绝跨站变更请求；未知 Host 返回 `400 host_not_allowed`；反向代理部署需设置 `--allowed-host`（#122）
- **breaking**：`/api/fs/browse` 受 `--browse-root` 限制，默认根之外的路径返回 403；需要额外根目录时添加 `--browse-root`（#121）
- Docker 编译以调用者用户身份运行，而不是 root（#124）
- 在探测 `latexmk` 前先拉取镜像，并支持 registry mirror 回退（#104）
- 设置读取-修改-写入使用锁串行化（#107）
- 自定义 `--image` 不再被已知 tag 替换（#108）
- 明确报告 vendor 就绪状态和部分下载失败（#110）
- 提取 options 和 dialogs 的共享前端辅助函数（#112）
- vendored `httpserver` 更新到 0.7.2（#98）
- Docker 镜像安装 Docker CLI，移除未使用的 compose 服务（#99）
- CI 增加 pytest job，`make test` 可在全新 checkout 中运行（#100）

### 内部

- 将 GitHub 标签分类写入 `.github/labels.yml`，便于审查和跟踪漂移（#78）

### 修复

- 返回列表的 handler 改为返回 `JSONResponse`，不再返回裸列表（#109）
- Git 操作处理 `TimeoutExpired`（#97）
- `git show` 在路径分隔符前传递 commit hash（#96）

### 安全

- 移除通配符 CORS，增加 Docker 镜像校验（#103）
- 转义所有 HTML 属性中的引号，统一转义逻辑（#102）
- 强制真实项目路径包含检查（#101）
- 文件树不再跟随符号链接（#106）
- 使用显式 `ProxyHandler` 替代修改 `os.environ`（#105）

### 迁移

- 非回环部署：设置 `TINYLEAF_TOKEN` 或传入 `--token-file`。除非传入 `--insecure-no-auth`，服务将拒绝启动。
- 反向代理：用 `--allowed-host` 添加每个公开主机名（可重复）。
- API 客户端：从新的错误结构中读取 `code` 和 `detail`；配置 token 时发送 `Authorization: Bearer <token>`。
- 文件浏览：默认根之外的目录需通过 `--browse-root` 添加。
- Git：LaTeX 构建产物默认从状态中隐藏；通过 `POST /api/projects/{name}/git/ignore-artifacts` 管理忽略列表。

## [0.7.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.7.0) - 2026-09-14

### 新增

- Git 分支管理：分支选择器下拉框、切换/创建/删除分支及 stash 操作，带脏状态保护
- Git worktree 操作：创建/移除 worktree、项目目录热切换、以 worktree 打开操作
- Worktree 版本面板，显示当前分支和 worktree 状态
- 分支列表及 fetch API 端点

### 变更

- 统一明暗模式品牌 SVG，使用 `<picture>` 元素在 README 中自动适配主题
- 端口可用性检查改用 `getaddrinfo` 以支持 IPv6，并提供更具体的错误信息

### 修复

- 仅 PDF 布局模式下侧边栏可通过 Ctrl+B 和工具栏按钮正常切换
- Git fetch 顺序修正：先 fetch 再列出分支，确保 `?fetch=true` 返回最新数据
- Worktree 创建增加路径遍历防护，拒绝包含分隔符、前导点号或 `..` 的名称
- 切换 worktree 时未保存文件检查扩展至所有已修改文件
- 请求未编译 PDF 的子文件输出时返回 404 而非崩溃
- 端口占用检测改为输出清晰错误信息，不再显示 asyncio 回溯
- 分支删除增加 `--` 分隔符防止分支名被解释为命令行选项
- Nuitka CI：改用 pip 安装 patchelf 以避免 apt 镜像哈希不匹配

## [0.6.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.6.0) - 2026-09-09

### 新增

- 可自定义键盘快捷键：数据驱动的快捷键注册表、重绑定 UI、冲突检测和逐项重置
- 侧边栏 Git 提交历史查看器及差异对比
- 多项目模式按最近打开时间排序
- 通过 SyncTeX 往返实现 PDF 滚动位置和缩放在重新编译后保持
- 舒适缩放模式及布局切换时自动调整 PDF 大小
- Nuitka 二进制编译支持，包含 Linux 和 Windows CI 工作流

### 变更

- 服务器从 Bottle 迁移至零依赖 httpserver（基于 asyncio）
- 编译器从 threading 重构为 asyncio：subprocess、event 和 queue 原语替换为异步等价物；SSE 日志流改用消费者级别的发布-订阅队列，取代轮询
- 更新 vendored zerodep 模块（httpserver 0.4.0，支持 cookie）
- 发版工作流重构为 prepare → build → release 流水线，使用 PyPI 可信发布

### 修复

- Git diff 视图参数顺序及提交哈希校验
- 关闭标签快捷键穿透到标签切换的问题
- httpserver 列表返回类型转换（项目/文件列表接口 500 错误）
- 超时时 latexmk/Docker 镜像检查的子进程孤儿问题
- PDF 面板在分割模式下调整过宽度后，切换到仅 PDF 布局时无法填满视口宽度

## [0.5.1](https://github.com/Oaklight/tinyleaf/releases/tag/v0.5.1) - 2026-06-01

### 新增

- 编辑器新增可选语法高亮方案：Tinyleaf、Solarized、Gruvbox 和 Dracula
- 状态栏新增侧边栏折叠/展开按钮
- 单项目模式支持使用本地 vendor 模块

### 变更

- 优化编辑器视觉设计，集成 Tinyleaf 字标，更新 UI 字体，并将主题选择分为明亮/深色两组
- 新增 Paper 和 Mint 两个明亮编辑器主题，并精简深色主题选项
- 窄布局下工具栏改为横向滚动，避免控件被压缩
- 补齐工具栏和布局控件的 hover title 国际化
- 调整 Tinyleaf 高亮配色，使翡翠绿成为编辑器主强调色

### 修复

- 使用无补全冲突的语言扩展恢复 LaTeX 语法高亮
- 修复中文界面中设置下拉框文字被裁切的问题
- 为静态资源和 vendor 模块添加缓存头、ETag 与 304 重新验证

## [0.5.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.5.0) - 2026-05-25

### 新增

- 新的 Tinyleaf 叶子笔品牌系统，并将 logo 系列导入 README 与文档站点
- 文档站点新增品牌资产页面

### 变更

- 自 0.5.0 起项目许可证从 MIT 更改为 AGPL-3.0-or-later；此前已发布版本仍按其发布时的许可证条款授权
- 默认字标更新为 STIX Two Text
- 叶子笔主脉和笔头统一为 Pale Mint (`#d1fae5`)

## [0.4.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.4.0) - 2026-05-25

### 新增

- **\ref/\cite/\label 自动补全** — 输入 `\ref{`、`\cite{`、`\label{` 时自动提供来自 `.tex` 和 `.bib` 文件的符号补全
- **PDF 文字搜索**（PDF 区域 `Ctrl+F`）— 在渲染的 PDF 中搜索，高亮匹配并支持上下翻页
- **导出项目为 ZIP** — 将整个项目打包下载为 `.zip` 文件
- **字数/页数统计** — 基于 `texcount` 的字数和页数统计，显示在状态栏
- **PDF 页码导航** — PDF 工具栏中的页码输入框和上下翻页按钮
- **自动配对 `\begin{env}` → `\end{env}`** — 输入 `\begin{...}` 自动插入匹配的 `\end{...}`
- **快速打开**（`Ctrl+P`）— 模糊文件切换器
- **多标签编辑器** — 在标签页中打开多个文件，`Ctrl+W` 关闭，`Ctrl+Tab` 切换
- **Git 差异查看器** — 生产级的暂存/未暂存分栏差异视图
- **LaTeX 大纲**侧边栏标签页 — 从 `\section`、`\subsection` 等提取文档结构，支持 `\input`/`\include` 递归
- **可点击编译日志** — 日志中的 `文件名:行号` 引用可点击跳转到源码位置
- **SyncTeX 提示** — PDF 页面悬停显示"Ctrl+点击跳转到源码"
- **`--version` / `-V` 参数** — 显示当前版本并检查 PyPI 更新
- **翡翠绿主题** — 浅色主题的强调色从蓝色更改为翡翠绿（#059669）
- **SVG 叶子 logo** — 自定义 favicon 和工具栏品牌图标

### 变更

- 默认端口从 `8080` 更改为 `14159`（π）
- 工具栏中移除重复的 Commit/Push 按钮（保留在 Git 侧边栏中）
- PDF 搜索按钮使用 SVG 图标替代 emoji
- 复选框通过 `accent-color` 跟随主题色
- `Ctrl+H` 拦截为打开编辑器查找/替换面板而非浏览器历史

### 内部

- **前端拆分** — 单体 `index.html`（约 5700 行）拆分为 `index.html` + `css/app.css` + `js/app.js`
- 新增 `/static/` 路由的静态文件服务，支持 MIME 类型检测和路径遍历防护
- 内联 `onclick` 处理器迁移为 `addEventListener`，兼容 ES 模块

## [0.3.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.3.0) - 2026-05-18

### 新增

- **布局切换器**（Overleaf 风格）位于状态栏左下角——三种预设：
    - **Editor**：侧边栏 + 编辑器，隐藏 PDF
    - **Split**：三栏全显（默认）
    - **PDF**：仅显示 PDF，隐藏侧边栏和编辑器
- **侧边栏折叠按钮**——项目打开后显示于工具栏
- **编译日志开关**移至状态栏；新增 `Ctrl+\`` 快捷键开关日志面板
- 布局切换快捷键：`Ctrl+Shift+1` / `2` / `3`
- `Ctrl+B` 快捷键切换侧边栏（PDF 模式下禁用）
- 布局偏好持久化至 `localStorage`
- 快捷键弹窗新增布局相关条目（中英文）

### 变更

- 编译日志开关按钮从工具栏移至状态栏右侧
- 布局切换器置于状态栏最左侧，视觉上更突出

### 内部

- 新增 CI lint workflow（ruff + ty via pre-commit），在 push 和 PR 时自动运行
- 新增 release workflow（手动 `workflow_dispatch` 触发）
- 修复 `ty` 类型收窄：在 `compiler.py` 中添加 `assert proc.stdout is not None`
- 将 `_vendor/` 从 ruff 格式化范围中排除

## [0.2.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.2.0) - 2026-04-29

### 新增

- **项目级全文搜索**（`Ctrl+Shift+F`）——grep 风格的项目内文件搜索，结果按文件分组，关键词高亮，点击跳转到对应行
- **关闭文件按钮**（×）——面包屑栏中新增关闭按钮，可将编辑器恢复为空白状态
- 搜索支持大小写敏感切换

### 修复

- **CDN 回退**：从 jsdelivr 切换至 esm.sh，解决模块去重问题——修复单项目模式下无 vendor 文件时 CodeMirror 崩溃（"多个 @codemirror/state 实例"）
- 语言扩展冲突时自动降级（编辑器可用，仅无语法高亮）

### 变更

- 面包屑栏布局调整：定位按钮移至文件名左侧，关闭按钮在右侧

## [0.1.0](https://github.com/Oaklight/tinyleaf/releases/tag/v0.1.0) - 2026-04-28

tinyleaf 首次发布（前身为 texlive-web）。

### 新增

#### 核心

- **CLI 优先设计**：通过 `pip install tinyleaf && tinyleaf /path` 即可启动编辑器
- **单项目模式**：直接打开指定的 LaTeX 项目目录
- **多项目模式**：基于 JSON 的项目注册表（`~/.config/tinyleaf/projects.json`）
    - 打开文件夹：浏览并注册已有目录
    - 新建项目：在指定位置创建新项目
    - 重命名和移除项目
    - 网格与列表视图切换，偏好持久化
    - 按名称和路径搜索过滤项目
- **双编译后端**：本地 `latexmk` 和 Docker（默认启用）
- **零 Python 依赖**——仅使用标准库（`http.server`、`threading`、`subprocess`）

#### 编辑器

- **CodeMirror 6** 编辑器，支持 LaTeX 语法高亮
- 多语言语法高亮（LaTeX、Markdown、JavaScript、Python、JSON、CSS、HTML、YAML）
- 自动保存，支持自定义间隔
- 主文件选择器，自动检测 `\documentclass`
- 文件路径面包屑导航，支持在文件树中定位
- 通过 mtime 轮询检测外部文件变更
- 二进制文件拦截（图片在 PDF 面板中预览）

#### PDF 预览

- **PDF.js** 查看器，编译后自动刷新
- 缩放控制（+、-、适应、百分比）和高清/快速渲染切换
- **SyncTeX** 双向搜索，基于纯 Python 解析器
    - **反向搜索**：在 PDF 上 `Ctrl+点击` 跳转到对应源码行
    - **正向搜索**：在编辑器中 `Ctrl+Shift+Enter` 跳转到 PDF 对应位置并高亮闪烁
- 彩色状态栏消息（错误/警告/成功）
- 编译取消支持

#### 侧边栏与文件树

- 可调整大小和折叠的侧边栏和 PDF 面板
- 文件和 Git 标签页
- 文件树展开/折叠状态持久化
- 全部折叠按钮、搜索、上传、新建文件/文件夹、删除、重命名
- **项目级全文搜索**（`Ctrl+Shift+F`）——grep 风格的项目内文件搜索，结果按文件分组，关键词高亮，点击跳转到对应行
- LaTeX 构建产物在文件树中灰显

#### Git 集成

- Git 状态、差异（包括逐文件差异视图）、提交、推送、拉取和日志
- 选择性文件暂存提交
- 项目卡片上的 Git 标识，显示仓库状态

#### 设置与界面

- 7 款主题，支持明暗模式切换（Light、Indigo Dark、Dracula 等）
- Docker 开关，镜像管理（拉取、删除、镜像仓库）
- 首次编译自动拉取 Docker 镜像
- 关于弹窗，显示版本、GitHub 和 PyPI 链接
- 键盘快捷键帮助面板（`Ctrl+/`）
- 国际化支持（英文和中文）
- 本地 JS 模块，CDN 回退和代理支持

#### 编译

- SSE（Server-Sent Events）实时编译日志推送
- 日志面板，支持复制按钮
- 清理构建产物按钮
- Docker Compose 部署支持

#### 快捷键

| 快捷键 | 操作 |
|--------|------|
| `Ctrl+S` | 保存文件 |
| `Ctrl+Enter` | 编译 |
| `Ctrl+Shift+Enter` | 跳转到 PDF（正向搜索） |
| `Ctrl+点击`（PDF） | 跳转到源码（反向搜索） |
| `Ctrl+Shift+E` | 文件标签页 |
| `Ctrl+Shift+F` | 搜索标签页 |
| `Ctrl+Shift+G` | Git 标签页 |
| `Ctrl+Shift+Alt+C` | Git 提交 |
| `Ctrl+Shift+Alt+P` | Git 推送 |
| `Ctrl+/` | 显示快捷键 |

### 变更

- 项目从 `texlive-web` 重命名为 `tinyleaf`
- Python 包从 `texlive_web` 重命名为 `tinyleaf`
- 更新了 CLI 入口、配置目录和程序名称
- 默认编译后端改为 Docker（使用 `--no-docker` 切换为本地编译）

