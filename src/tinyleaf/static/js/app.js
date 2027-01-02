// ══════════════════════════════════════════
// i18n
// ══════════════════════════════════════════
const I18N = {
  en: {
    compile: "Compile",
    compiling: "Compiling...",
    clean: "Clean",
    cleaned: "Cleaned {n} file(s)",
    save: "Save",
    commit: "Commit",
    push: "Push",
    changes: "Changes",
    history: "History",
    press_new_key: "Press new key...",
    reset_keybinding: "Reset",
    no_commits: "No commits yet",
    loading: "Loading...",
    empty_commit: "Empty commit",
    theme: "Theme",
    theme_group_light: "Light",
    theme_group_dark: "Dark",
    theme_mode_system: "System",
    theme_mode_light: "Light",
    theme_mode_dark: "Dark",
    theme_mode_system_title: "Theme: System",
    theme_mode_light_title: "Theme: Light",
    theme_mode_dark_title: "Theme: Dark",
    language_english: "EN — Language: English",
    language_chinese: "中 — 语言：中文",
    theme_mode_chinese: "中文",
    theme_light: "Light",
    theme_paper: "Paper",
    theme_mint: "Mint",
    theme_indigo_dark: "Indigo Dark",
    theme_dracula: "Dracula",
    theme_nord: "Nord",
    highlight_schema: "Highlight",
    highlight_tinyleaf: "Tinyleaf",
    highlight_solarized: "Solarized",
    highlight_gruvbox: "Gruvbox",
    highlight_dracula: "Dracula",
    language: "Language",
    docker_image: "Image",
    use_docker: "Docker",
    show_debian: "Show Debian",
    file_changed_externally: "File changed externally",
    reload: "Reload",
    dismiss: "Dismiss",
    js_modules: "JS Modules",
    update: "Update",
    downloading: "Downloading...",
    vendor_local: "Local",
    vendor_cdn: "CDN fallback",
    http_proxy: "HTTP Proxy",
    files: "Files",
    git: "Git",
    sidebar: "Sidebar",
    git_panels: "Git panels",
    no_pdf: "No PDF",
    refresh: "Refresh",
    fit: "Fit",
    comfort: "Comfort",
    compile_to_preview: "Compile to see PDF preview",
    compile_log: "Compile Log",
    copy_log: "Copy log",
    log_copied: "Log copied to clipboard",
    copy: "Copy",
    ready: "Ready",
    projects: "Projects",
    project_root: "Project root",
    project_count_one: "{n} local project",
    project_count_other: "{n} local projects",
    no_projects: "No projects yet",
    no_projects_hint: "Open a folder or create a project to start editing.",
    no_search_results: "No matching projects",
    new_project: "New Project",
    new_project_title: "New Project",
    project_name: "Project name",
    project_path: "Project path",
    open_folder: "Open Folder",
    open_folder_title: "Open Folder",
    select_this_folder: "Select This Folder",
    open_as_project: "Open",
    dir_up: "Parent folder",
    dir_home: "Home folder",
    dir_path_placeholder: "Type a path and press Enter",
    dir_show_hidden: "Hidden",
    dir_search_placeholder: "Search folders here and below...",
    dir_searching: "Searching...",
    dir_no_match: "No matching folders",
    dir_results_truncated: "Results truncated; refine the search",
    dir_empty: "(no subfolders)",
    rename_project: "Rename",
    rename_project_title: "Rename Project",
    remove_project: "Remove Project",
    remove_project_title: "Remove Project",
    remove_project_confirm: "Remove \"{name}\" from the project list?",
    delete_files_too: "Also delete project files from disk",
    remove: "Remove",
    parent_dir: "Parent directory",
    create: "Create",
    cancel: "Cancel",
    new_file_title: "New File",
    new_folder_title: "New Folder",
    filename: "filename.tex",
    foldername: "folder-name",
    git_commit_title: "Git Commit",
    commit_message: "Commit message",
    saved: "Saved",
    committed: "Committed",
    no_changes: "No changes",
    no_diff: "No diff",
    diff_staged: "Staged changes",
    diff_unstaged: "Unstaged changes",
    diff_new_file: "New file",
    diff_no_changes: "No changes in this file",
    diff_load_failed: "Failed to load diff. Try again.",
    no_files_selected: "No files selected",
    files_selected: "file(s) selected",
    commit_selected: "Commit Selected",
    pushing: "Pushing...",
    pushed: "Pushed",
    switch_branch: "Switch branch",
    new_branch: "+ New branch",
    create_branch: "Create branch",
    branch_name: "Branch name",
    start_point: "Start point (optional)",
    branch_created: "Branch created",
    branch_deleted: "Branch deleted",
    branch_switched: "Switched to",
    delete_branch: "Delete branch",
    confirm_delete_branch: "Delete branch \"{name}\"?",
    versions: "Versions",
    add_worktree: "+ Add worktree",
    worktree_created: "Worktree created",
    worktree_removed: "Worktree removed",
    remove_worktree: "Remove worktree",
    confirm_remove_worktree: "Remove worktree for branch \"{name}\"?",
    no_worktrees: "No additional worktrees",
    worktree_main: "main",
    worktree_switch: "Switch worktree",
    worktree_switching: "Switching worktree...",
    worktree_switched: "Worktree switched",
    worktree_switch_failed: "Worktree switch failed",
    open_as_worktree: "Open as worktree",
    create_worktree: "Create worktree",
    select_branch: "Branch",
    unsaved_changes: "You have unsaved changes in the editor",
    save_and_continue: "Save & Continue",
    discard_and_continue: "Continue without saving",
    dirty_working_tree: "You have uncommitted changes",
    dirty_working_tree_desc: "Choose how to handle your changes before switching.",
    dirty_stash_and_switch: "Stash & Switch",
    dirty_discard_and_switch: "Switch anyway",
    cancel: "Cancel",
    local_branches: "Local",
    remote_branches: "Remote",
    stashing: "Stashing...",
    switching: "Switching...",
    compile_success: "Compilation successful",
    compile_failed: "Compilation failed",
    compile_cancelled: "Compilation cancelled",
    cancel_compilation: "Cancel compilation",
    compile_error: "Compile error",
    connection_lost: "Compilation connection lost",
    loading_pdf: "Loading PDF...",
    loading: "Loading",
    pdf_error: "Failed to load PDF",
    pages: "page(s)",
    prev_page: "Previous page",
    next_page: "Next page",
    search_files: "Search files...",
    search_projects: "Search projects...",
    rename: "Rename",
    delete: "Delete",
    new_file_here: "New file here",
    new_folder_here: "New folder here",
    upload_here: "Upload here",
    download: "Download",
    rename_title: "Rename",
    new_name: "New name",
    confirm_delete: "Delete \"{name}\"?",
    deleted: "Deleted",
    renamed: "Renamed",
    rename_failed: "Rename failed",
    uploaded: "Uploaded {n} file(s)",
    open: "Open",
    settings: "Settings",
    editor_font_size: "Font size",
    auto_save: "Auto save",
    off: "Off",
    collapse_all: "Collapse all",
    main_file: "Main file",
    auto_compile: "Auto",
    auto_compile_title: "Auto compile on save",
    engine: "Engine",
    clean_title: "Remove build artifacts",
    toggle_log: "Toggle log",
    grid_view: "Grid view",
    list_view: "List view",
    refresh: "Refresh",
    zoom_in: "Zoom in",
    zoom_out: "Zoom out",
    fit_width: "Fit width",
    comfort_width: "Comfortable width (190 mm)",
    git_repo: "Git repository",
    keyboard_shortcuts: "Keyboard Shortcuts",
    shortcut_editing: "Editing",
    shortcut_compile: "Compile & Build",
    shortcut_git: "Git",
    shortcut_navigation: "Navigation",
    shortcut_general: "General",
    sc_save: "Save file",
    sc_find: "Find in file",
    sc_replace: "Find & Replace",
    replace_label: "Replace",
    find_next: "Next",
    find_previous: "Previous",
    select_all: "Select all",
    match_case: "Match case",
    regexp: "Regex",
    by_word: "Whole word",
    replace_all: "Replace all",
    command_palette: "Command palette",
    results: "Results",
    sc_compile: "Compile",
    sc_files_tab: "Files tab",
    sc_git_tab: "Git tab",
    sc_commit: "Commit",
    sc_push: "Push",
    sc_close: "Close dialog / Escape",
    sc_shortcuts: "Show shortcuts",
    sc_synctex: "Jump to source (click on PDF)",
    synctex_no_forward_match: "No PDF match for the current line",
    synctex_no_inverse_match: "No editor match for this PDF location",
    pdf_canvas_title: "Ctrl+Click to jump to source",
    sc_forward_search: "Jump to PDF",
    shortcut_pdf: "PDF Preview",
    search_files_title: "Search files",
    upload_file_title: "Upload file",
    locate_in_tree: "Locate in tree",
    close_file: "Close file",
    refresh_diff: "Refresh diff",
    close_diff: "Close diff",
    toggle_sidebar: "Toggle sidebar",
    toggle_sidebar_shortcut: "Toggle sidebar (Ctrl+B)",
    toggle_pdf: "Toggle PDF panel",
    image_error: "Failed to load image",
    binary_not_supported: "Binary file — cannot open in editor",
    registry_mirror: "Registry Mirror",
    more_actions: "More actions",
    pane_files: "Files",
    pane_editor: "Editor",
    pane_pdf: "PDF",
    close_settings: "Close settings",
    apply: "Apply",
    pull: "Pull",
    pulling_image: "Pulling image...",
    pull_success: "Image pulled successfully",
    pull_failed: "Failed to pull image",
    pull_cancelled: "Image pull cancelled",
    image_removed: "Image removed",
    remove_failed: "Failed to remove image",
    confirm_rmi: "Remove local image \"{name}\"?",
    search: "Search",
    search_in_project: "Search in project",
    search_in_project_placeholder: "Search in project...",
    no_results: "No results",
    search_summary: "{n} result(s) in {f} file(s)",
    results_truncated: "Results truncated (max {n})",
    sc_search_tab: "Search tab",
    layout_editor: "Editor only",
    layout_split: "Split view",
    layout_pdf: "PDF only",
    sc_toggle_log: "Toggle compile log",
    sc_toggle_sidebar: "Toggle sidebar",
    sc_layout_editor: "Editor only layout",
    sc_layout_split: "Split layout",
    sc_layout_pdf: "PDF only layout",
    shortcut_layout: "Layout",
    outline: "Outline",
    outline_no_file: "Open a .tex file to see outline",
    outline_no_sections: "No sections found",
    sc_outline_tab: "Outline tab",
    close_tab: "Close tab",
    close_other_tabs: "Close other tabs",
    close_all_tabs: "Close all tabs",
    tab_unsaved_confirm: "\"{name}\" has unsaved changes. Close anyway?",
    sc_next_tab: "Next tab",
    sc_prev_tab: "Previous tab",
    sc_close_tab: "Close current tab",
    sc_quick_open: "Quick open file",
    quick_open_placeholder: "Type a file name…",
    quick_open_no_results: "No matching files",
    quick_open_hint_nav: "navigate",
    quick_open_hint_open: "open",
    quick_open_hint_close: "close",
    quick_open_actions_placeholder: "Type an action…",
    quick_open_no_actions: "No matching actions",
    quick_open_no_project: "Open a project first",
    quick_open_actions_hint: "> actions",
    action_switch_project: "Switch to {name}",
    action_toggle_pdf: "Toggle PDF pane",
    action_toggle_log: "Toggle compile log",
    action_compile: "Compile project",
    action_toggle_sidebar: "Toggle sidebar",
    action_settings: "Open settings",
    action_api_docs: "Open API schema",
    action_copy_link: "Copy link to current location",
    action_home: "Show project list",
    copy_link: "Copy link",
    link_copied: "Link copied",
    deep_link_project_missing: "Project not found: {name}",
    deep_link_file_missing: "File not found: {file}",
    auth_title: "Authentication required",
    auth_hint: "Enter the server token. It is used only for this sign-in request.",
    auth_token_label: "Access token",
    auth_submit: "Sign in",
    auth_invalid: "Invalid token",
    generate_token: "Generate",
    api_token_hint: "Use at least 16 ASCII characters. A generated token is shown only until you save or close this panel.",
    api_token_generated: "Copy this new token now. It will not be shown again.",
    api_auth_launch_managed: "Managed by launch configuration",
    api_auth_panel_managed: "Managed in this panel",
    api_auth_save_failed: "Could not update API authentication",
    api_access: "API access",
    auth_state: "Authentication",
    auth_none: "No token configured",
    auth_token_required: "Token required",
    auth_signed_in: "Signed in",
    sign_out: "Sign out",
    load_error: "Failed to load",
    pdf_search_title: "Search in PDF",
    pdf_search_placeholder: "Search in PDF...",
    pdf_search_prev: "Previous match",
    pdf_search_next: "Next match",
    pdf_search_close: "Close search",
    pdf_search_no_results: "No results",
    pdf_search_count: "{current} of {total}",
    sc_pdf_search: "Search in PDF",
    word_count: "Word Count",
    wc_words_in_text: "Words in text",
    wc_words_in_headers: "Words in headers",
    wc_words_outside_text: "Words outside text",
    wc_words_in_captions: "Words in captions",
    wc_math_inline: "Math inlines",
    wc_math_display: "Math displayed",
    wc_total: "Total",
    wc_loading: "Counting words...",
    wc_error: "Word count failed",
    export_zip: "Export ZIP",
    show_artifacts: "Show build artifacts",
    hide_artifacts: "Hide build artifacts",
    build_artifacts: "Build artifacts",
    sources_only: "Sources only",
    commit_artifacts_blocked: "Refusing to commit build artifacts",
    stop_tracking_artifacts: "Stop tracking build artifacts",
    ignore_confirm: "Add {added} .gitignore patterns and stop tracking {removed} files.",
    ignore_done: "Updated .gitignore; stopped tracking {removed} files",
    ignore_none: "Nothing to change",
    sort_last_opened: "Last opened",
    sort_name: "Name",
    open: "Open",
    sort_projects: "Sort projects",
    export_zip_title: "Export project as ZIP",
  },
  zh: {
    compile: "编译",
    compiling: "编译中...",
    clean: "清理",
    cleaned: "已清理 {n} 个文件",
    save: "保存",
    commit: "提交",
    push: "推送",
    changes: "变更",
    history: "历史",
    press_new_key: "按下新按键...",
    reset_keybinding: "重置",
    no_commits: "暂无提交",
    loading: "加载中...",
    empty_commit: "空提交",
    theme: "主题",
    theme_group_light: "明亮",
    theme_group_dark: "深色",
    theme_mode_system: "系统",
    theme_mode_light: "明亮",
    theme_mode_dark: "深色",
    theme_mode_system_title: "主题：系统",
    theme_mode_light_title: "主题：明亮",
    theme_mode_dark_title: "主题：深色",
    language_english: "EN — Language: English",
    language_chinese: "中 — 语言：中文",
    theme_mode_chinese: "中文",
    theme_light: "明亮",
    theme_paper: "纸张",
    theme_mint: "薄荷",
    theme_indigo_dark: "靛蓝深色",
    theme_dracula: "德古拉",
    theme_nord: "北境",
    highlight_schema: "高亮",
    highlight_tinyleaf: "Tinyleaf",
    highlight_solarized: "Solarized",
    highlight_gruvbox: "Gruvbox",
    highlight_dracula: "Dracula",
    language: "语言",
    docker_image: "镜像",
    use_docker: "Docker",
    show_debian: "显示 Debian",
    file_changed_externally: "文件已被外部修改",
    reload: "重新加载",
    dismiss: "忽略",
    js_modules: "JS 模块",
    update: "更新",
    downloading: "下载中...",
    vendor_local: "本地",
    vendor_cdn: "CDN 回退",
    http_proxy: "HTTP 代理",
    files: "文件",
    git: "Git",
    sidebar: "侧边栏",
    git_panels: "Git 面板",
    no_pdf: "无 PDF",
    refresh: "刷新",
    fit: "适宽",
    comfort: "舒适",
    compile_to_preview: "编译后预览 PDF",
    compile_log: "编译日志",
    copy_log: "复制日志",
    log_copied: "日志已复制到剪贴板",
    copy: "复制",
    ready: "就绪",
    projects: "项目",
    project_root: "项目根目录",
    project_count_other: "{n} 个本地项目",
    no_projects: "还没有项目",
    no_projects_hint: "打开文件夹或新建项目开始编辑。",
    no_search_results: "没有匹配的项目",
    new_project: "新建项目",
    new_project_title: "新建项目",
    project_name: "项目名称",
    project_path: "项目路径",
    open_folder: "打开文件夹",
    open_folder_title: "打开文件夹",
    select_this_folder: "选择此文件夹",
    open_as_project: "打开",
    dir_up: "上一级",
    dir_home: "主目录",
    dir_path_placeholder: "输入路径后按回车跳转",
    dir_show_hidden: "隐藏文件夹",
    dir_search_placeholder: "搜索当前及子目录下的文件夹...",
    dir_searching: "搜索中...",
    dir_no_match: "没有匹配的文件夹",
    dir_results_truncated: "结果已截断，请缩小搜索范围",
    dir_empty: "（无子文件夹）",
    rename_project: "重命名",
    rename_project_title: "重命名项目",
    remove_project: "移除项目",
    remove_project_title: "移除项目",
    remove_project_confirm: "从项目列表中移除 \"{name}\"？",
    delete_files_too: "同时从磁盘删除项目文件",
    remove: "移除",
    parent_dir: "上级目录",
    create: "创建",
    cancel: "取消",
    new_file_title: "新建文件",
    new_folder_title: "新建文件夹",
    filename: "文件名.tex",
    foldername: "文件夹名称",
    git_commit_title: "Git 提交",
    commit_message: "提交信息",
    saved: "已保存",
    committed: "已提交",
    no_changes: "无更改",
    no_diff: "无差异",
    diff_staged: "暂存的更改",
    diff_unstaged: "未暂存的更改",
    diff_new_file: "新文件",
    diff_no_changes: "此文件无更改",
    diff_load_failed: "差异加载失败，请重试。",
    no_files_selected: "未选择文件",
    files_selected: "个文件已选择",
    commit_selected: "提交所选",
    pushing: "推送中...",
    pushed: "已推送",
    switch_branch: "切换分支",
    new_branch: "+ 新建分支",
    create_branch: "创建分支",
    branch_name: "分支名称",
    start_point: "起始点（可选）",
    branch_created: "分支已创建",
    branch_deleted: "分支已删除",
    branch_switched: "已切换至",
    delete_branch: "删除分支",
    confirm_delete_branch: "确认删除分支「{name}」？",
    versions: "版本",
    add_worktree: "+ 添加工作树",
    worktree_created: "工作树已创建",
    worktree_removed: "工作树已移除",
    remove_worktree: "移除工作树",
    confirm_remove_worktree: "确认移除分支「{name}」的工作树？",
    no_worktrees: "暂无其他工作树",
    worktree_main: "主",
    worktree_switch: "切换工作树",
    worktree_switching: "切换工作树中...",
    worktree_switched: "工作树已切换",
    worktree_switch_failed: "工作树切换失败",
    open_as_worktree: "在工作树中打开",
    create_worktree: "创建工作树",
    select_branch: "分支",
    unsaved_changes: "编辑器中有未保存的更改",
    save_and_continue: "保存并继续",
    discard_and_continue: "不保存直接继续",
    dirty_working_tree: "存在未提交的更改",
    dirty_working_tree_desc: "请选择如何处理更改后再切换。",
    dirty_stash_and_switch: "暂存并切换",
    dirty_discard_and_switch: "直接切换",
    cancel: "取消",
    local_branches: "本地",
    remote_branches: "远程",
    stashing: "暂存中...",
    switching: "切换中...",
    compile_success: "编译成功",
    compile_failed: "编译失败",
    compile_cancelled: "编译已取消",
    cancel_compilation: "取消编译",
    compile_error: "编译错误",
    connection_lost: "编译连接断开",
    loading_pdf: "加载 PDF...",
    loading: "加载中",
    pdf_error: "PDF 加载失败",
    pages: "页",
    prev_page: "上一页",
    next_page: "下一页",
    search_files: "搜索文件...",
    search_projects: "搜索项目...",
    rename: "重命名",
    delete: "删除",
    new_file_here: "在此新建文件",
    new_folder_here: "在此新建文件夹",
    upload_here: "上传到此处",
    download: "下载",
    rename_title: "重命名",
    new_name: "新名称",
    confirm_delete: "删除 \"{name}\"？",
    deleted: "已删除",
    renamed: "已重命名",
    rename_failed: "重命名失败",
    uploaded: "已上传 {n} 个文件",
    open: "打开",
    settings: "设置",
    editor_font_size: "字号",
    auto_save: "自动保存",
    off: "关闭",
    collapse_all: "全部折叠",
    main_file: "主文件",
    auto_compile: "自动",
    auto_compile_title: "保存后自动编译",
    engine: "引擎",
    clean_title: "清理构建产物",
    toggle_log: "切换日志",
    grid_view: "网格视图",
    list_view: "列表视图",
    refresh: "刷新",
    zoom_in: "放大",
    zoom_out: "缩小",
    fit_width: "适应宽度",
    comfort_width: "舒适宽度（190 毫米）",
    git_repo: "Git 仓库",
    keyboard_shortcuts: "键盘快捷键",
    shortcut_editing: "编辑",
    shortcut_compile: "编译与构建",
    shortcut_git: "Git",
    shortcut_navigation: "导航",
    shortcut_general: "通用",
    sc_save: "保存文件",
    sc_find: "文件内查找",
    sc_replace: "查找与替换",
    replace_label: "替换",
    find_next: "下一个",
    find_previous: "上一个",
    select_all: "全选",
    match_case: "区分大小写",
    regexp: "正则",
    by_word: "全词",
    replace_all: "全部替换",
    command_palette: "命令面板",
    results: "结果",
    sc_compile: "编译",
    sc_files_tab: "文件标签",
    sc_git_tab: "Git 标签",
    sc_commit: "提交",
    sc_push: "推送",
    sc_close: "关闭对话框 / 退出",
    sc_shortcuts: "显示快捷键",
    sc_synctex: "跳转到源码（点击 PDF）",
    synctex_no_forward_match: "当前行没有对应的 PDF 位置",
    synctex_no_inverse_match: "此 PDF 位置没有对应的编辑器位置",
    pdf_canvas_title: "Ctrl+点击跳转到源码",
    sc_forward_search: "跳转到 PDF",
    shortcut_pdf: "PDF 预览",
    search_files_title: "搜索文件",
    upload_file_title: "上传文件",
    locate_in_tree: "在文件树中定位",
    close_file: "关闭文件",
    refresh_diff: "刷新差异",
    close_diff: "关闭差异",
    toggle_sidebar: "切换侧边栏",
    toggle_sidebar_shortcut: "切换侧边栏（Ctrl+B）",
    toggle_pdf: "切换 PDF 面板",
    image_error: "图片加载失败",
    binary_not_supported: "二进制文件 — 无法在编辑器中打开",
    registry_mirror: "镜像仓库",
    more_actions: "更多操作",
    pane_files: "文件",
    pane_editor: "编辑器",
    pane_pdf: "PDF",
    close_settings: "关闭设置",
    apply: "应用",
    pull: "拉取",
    pulling_image: "正在拉取镜像...",
    pull_success: "镜像拉取成功",
    pull_failed: "镜像拉取失败",
    pull_cancelled: "镜像拉取已取消",
    image_removed: "镜像已删除",
    remove_failed: "删除镜像失败",
    confirm_rmi: "删除本地镜像 \"{name}\"？",
    search: "搜索",
    search_in_project: "在项目中搜索",
    search_in_project_placeholder: "在项目中搜索...",
    no_results: "无结果",
    search_summary: "{f} 个文件中找到 {n} 个结果",
    results_truncated: "结果已截断（上限 {n}）",
    sc_search_tab: "搜索标签",
    layout_editor: "仅编辑器",
    layout_split: "分屏视图",
    layout_pdf: "仅 PDF",
    sc_toggle_log: "切换编译日志",
    sc_toggle_sidebar: "切换侧边栏",
    sc_layout_editor: "仅编辑器布局",
    sc_layout_split: "分屏布局",
    sc_layout_pdf: "仅 PDF 布局",
    shortcut_layout: "布局",
    outline: "大纲",
    outline_no_file: "打开 .tex 文件以查看大纲",
    outline_no_sections: "未找到章节",
    sc_outline_tab: "大纲标签",
    close_tab: "关闭标签",
    close_other_tabs: "关闭其他标签",
    close_all_tabs: "关闭所有标签",
    tab_unsaved_confirm: "\"{name}\" 有未保存的更改。仍要关闭吗？",
    sc_next_tab: "下一个标签",
    sc_prev_tab: "上一个标签",
    sc_close_tab: "关闭当前标签",
    sc_quick_open: "快速打开文件",
    quick_open_placeholder: "输入文件名…",
    quick_open_no_results: "没有匹配的文件",
    quick_open_hint_nav: "导航",
    quick_open_hint_open: "打开",
    quick_open_hint_close: "关闭",
    quick_open_actions_placeholder: "输入操作…",
    quick_open_no_actions: "没有匹配的操作",
    quick_open_no_project: "请先打开项目",
    quick_open_actions_hint: "> 操作",
    action_switch_project: "切换到 {name}",
    action_toggle_pdf: "切换 PDF 面板",
    action_toggle_log: "切换编译日志",
    action_compile: "编译项目",
    action_toggle_sidebar: "切换侧边栏",
    action_settings: "打开设置",
    action_api_docs: "打开 API schema",
    action_copy_link: "复制当前位置链接",
    action_home: "显示项目列表",
    copy_link: "复制链接",
    link_copied: "链接已复制",
    deep_link_project_missing: "未找到项目：{name}",
    deep_link_file_missing: "未找到文件：{file}",
    auth_title: "需要身份验证",
    auth_hint: "输入服务器令牌，仅用于本次登录请求。",
    auth_token_label: "访问令牌",
    auth_submit: "登录",
    auth_invalid: "令牌无效",
    generate_token: "生成",
    api_token_hint: "至少使用 16 个 ASCII 字符。生成的令牌仅在本面板保存或关闭前显示。",
    api_token_generated: "请立即复制新令牌，之后将不再显示。",
    api_auth_launch_managed: "由启动配置管理",
    api_auth_panel_managed: "在此面板中管理",
    api_auth_save_failed: "无法更新 API 身份验证",
    api_access: "API 访问",
    auth_state: "身份验证",
    auth_none: "未配置令牌",
    auth_token_required: "需要令牌",
    auth_signed_in: "已登录",
    sign_out: "退出登录",
    load_error: "加载失败",
    pdf_search_title: "在 PDF 中搜索",
    pdf_search_placeholder: "在 PDF 中搜索...",
    pdf_search_prev: "上一个匹配",
    pdf_search_next: "下一个匹配",
    pdf_search_close: "关闭搜索",
    pdf_search_no_results: "无结果",
    pdf_search_count: "{current} / {total}",
    sc_pdf_search: "在 PDF 中搜索",
    word_count: "字数统计",
    wc_words_in_text: "正文字数",
    wc_words_in_headers: "标题字数",
    wc_words_outside_text: "正文外字数",
    wc_words_in_captions: "图表标题字数",
    wc_math_inline: "行内公式",
    wc_math_display: "行间公式",
    wc_total: "合计",
    wc_loading: "正在统计字数...",
    wc_error: "字数统计失败",
    export_zip: "导出 ZIP",
    show_artifacts: "显示构建产物",
    hide_artifacts: "隐藏构建产物",
    build_artifacts: "构建产物",
    sources_only: "仅选源文件",
    commit_artifacts_blocked: "拒绝提交构建产物",
    stop_tracking_artifacts: "停止跟踪构建产物",
    ignore_confirm: "将添加 {added} 条 .gitignore 规则，并停止跟踪 {removed} 个文件。",
    ignore_done: "已更新 .gitignore，停止跟踪 {removed} 个文件",
    ignore_none: "无需更改",
    sort_last_opened: "最近打开",
    sort_name: "名称",
    open: "打开",
    sort_projects: "项目排序",
    export_zip_title: "导出项目为 ZIP",
  },
};

let currentLang = localStorage.getItem("tinyleaf-lang") || (navigator.language?.startsWith("zh") ? "zh" : "en");

function t(key) { return I18N[currentLang]?.[key] || I18N.en[key] || key; }

function formatDate(value) {
  return new Intl.DateTimeFormat(currentLang === "zh" ? "zh-CN" : "en", {
    calendar: "gregory",
    numberingSystem: "latn",
    dateStyle: "medium",
  }).format(new Date(value));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat(currentLang === "zh" ? "zh-CN" : "en", {
    calendar: "gregory",
    numberingSystem: "latn",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

/** Localize CodeMirror's panel in place, preserving its controls and listeners. */
function localizeCodeMirrorSearch() {
  document.querySelectorAll("#editor-container .cm-panel.cm-search").forEach((panel) => {
    for (const [name, key] of Object.entries({ search: "sc_find", replace: "replace_label" })) {
      const input = panel.querySelector(`input[name="${name}"]`);
      if (!input) continue;
      input.placeholder = t(key);
      input.setAttribute("aria-label", t(key));
    }
    const buttons = {
      next: "find_next", prev: "find_previous", select: "select_all",
      replace: "replace_label", replaceAll: "replace_all", close: "pdf_search_close",
    };
    for (const [name, key] of Object.entries(buttons)) {
      const button = panel.querySelector(`button[name="${name}"]`);
      if (!button) continue;
      if (name !== "close") button.textContent = t(key);
      button.setAttribute("aria-label", t(key));
      button.title = t(key);
    }
    for (const [name, key] of Object.entries({ case: "match_case", re: "regexp", word: "by_word" })) {
      const input = panel.querySelector(`input[name="${name}"]`);
      const label = input?.closest("label");
      if (!input || !label) continue;
      input.setAttribute("aria-label", t(key));
      label.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) node.textContent = ` ${t(key)}`;
      });
    }
    groupCodeMirrorSearch(panel);
  });
}

/** Group CodeMirror's existing controls without replacing their listeners. */
function groupCodeMirrorSearch(panel) {
  if (panel.dataset.grouped === "true") return;
  const row = (className, children) => {
    const el = document.createElement("div");
    el.className = className;
    children.filter(Boolean).forEach((child) => el.appendChild(child));
    return el;
  };
  const group = (children) => row("cm-search-group", children);
  const primary = row("cm-search-row cm-search-primary", [
    panel.querySelector('input[name="search"]'),
    group([
      panel.querySelector('button[name="next"]'),
      panel.querySelector('button[name="prev"]'),
      panel.querySelector('button[name="select"]'),
    ]),
    panel.querySelector('button[name="close"]'),
  ]);
  const options = row("cm-search-row cm-search-options", [
    panel.querySelector('input[name="case"]')?.closest("label"),
    panel.querySelector('input[name="re"]')?.closest("label"),
    panel.querySelector('input[name="word"]')?.closest("label"),
  ]);
  const replace = row("cm-search-row cm-search-replace", [
    panel.querySelector('input[name="replace"]'),
    group([
      panel.querySelector('button[name="replace"]'),
      panel.querySelector('button[name="replaceAll"]'),
    ]),
  ]);
  primary.querySelector('button[name="close"]')?.classList.add("cm-search-close");
  panel.replaceChildren(primary, options, replace);
  panel.dataset.grouped = "true";
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (el.tagName === "INPUT") el.placeholder = val;
    else el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.getAttribute("data-i18n-title"));
  });
  // Controls with a localized title and an existing aria-label must keep both
  // in sync; otherwise a static English label survives a language switch.
  document.querySelectorAll("[data-i18n-title][aria-label]").forEach((el) => {
    el.setAttribute("aria-label", el.title);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  // Icon-only controls: mirror the localized title into aria-label so screen
  // readers get a name even though the button has no text.
  document.querySelectorAll("button[title], [role='button'][title]").forEach((el) => {
    if (!el.getAttribute("aria-label") && !el.textContent.trim()) {
      el.setAttribute("aria-label", el.title);
    }
  });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-label")));
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("tinyleaf-lang", lang);
  document.getElementById("lang-select").value = lang;
  applyI18n();
  updateArtifactToggle();
  renderThemeOptions();
  renderHighlightOptions();
  if (S.files?.length) _populateMainFileSelect();
  localizeCodeMirrorSearch();
  updateLanguageButton();
  updateThemeModeButton();
  if (document.getElementById("app").classList.contains("project-list-mode")) {
    const count = document.querySelectorAll("#project-grid .project-card").length;
    document.getElementById("project-summary").textContent = formatProjectCount(count);
    if (count === 0) renderProjectEmptyState();
  }
}

// ══════════════════════════════════════════
// Themes (from llm-rosetta)
// ══════════════════════════════════════════
const THEME_GROUPS = {
  light: ["light", "paper", "mint"],
  dark: ["indigo-dark", "dracula", "nord"],
};

const THEME_LABEL_KEYS = {
  light: "theme_light",
  paper: "theme_paper",
  mint: "theme_mint",
  "indigo-dark": "theme_indigo_dark",
  dracula: "theme_dracula",
  nord: "theme_nord",
};

const THEMES = {
  light: {
    "--bg": "#ffffff", "--bg-card": "#f6f8fa", "--bg-hover": "#eef1f5",
    "--border": "#d1d9e0", "--text": "#1f2328", "--text-dim": "#656d76",
    "--accent": "#047857", "--accent-hover": "#065f46",
    "--accent-solid": "#047857", "--accent-solid-hover": "#065f46", "--on-accent": "#ffffff",
    "--green": "#1a7f37", "--red": "#cf222e", "--orange": "#bf8700", "--blue": "#0969da",
  },
  paper: {
    "--bg": "#fbf7ef", "--bg-card": "#f4eadc", "--bg-hover": "#eadfce",
    "--border": "#dccbb5", "--text": "#2f2418", "--text-dim": "#7c6b5a",
    "--accent": "#0f766e", "--accent-hover": "#0d5f59",
    "--accent-solid": "#0f766e", "--accent-solid-hover": "#0d5f59", "--on-accent": "#ffffff",
    "--green": "#1a7f37", "--red": "#b42318", "--orange": "#a15c07", "--blue": "#2563eb",
  },
  mint: {
    "--bg": "#f7fdf9", "--bg-card": "#eefaf3", "--bg-hover": "#dcfce7",
    "--border": "#bbf7d0", "--text": "#17211b", "--text-dim": "#5c7467",
    "--accent": "#047857", "--accent-hover": "#065f46",
    "--accent-solid": "#047857", "--accent-solid-hover": "#065f46", "--on-accent": "#ffffff",
    "--green": "#16a34a", "--red": "#dc2626", "--orange": "#d97706", "--blue": "#0284c7",
  },
  "indigo-dark": {
    "--bg": "#0f1117", "--bg-card": "#1a1d27", "--bg-hover": "#242838",
    "--border": "#2d3148", "--text": "#e4e7ef", "--text-dim": "#8b90a5",
    "--accent": "#818cf8", "--accent-hover": "#a5b4fc",
    "--accent-solid": "#4f46e5", "--accent-solid-hover": "#4338ca", "--on-accent": "#ffffff",
    "--green": "#22c55e", "--red": "#ef4444", "--orange": "#f59e0b", "--blue": "#3b82f6",
  },
  dracula: {
    "--bg": "#282a36", "--bg-card": "#2d2f3d", "--bg-hover": "#383a4a",
    "--border": "#44475a", "--text": "#f8f8f2", "--text-dim": "#6272a4",
    "--accent": "#bd93f9", "--accent-hover": "#caa8fc",
    "--accent-solid": "#bd93f9", "--accent-solid-hover": "#caa8fc", "--on-accent": "#282a36",
    "--green": "#50fa7b", "--red": "#ff5555", "--orange": "#ffb86c", "--blue": "#8be9fd",
  },
  nord: {
    "--bg": "#2e3440", "--bg-card": "#3b4252", "--bg-hover": "#434c5e",
    "--border": "#4c566a", "--text": "#eceff4", "--text-dim": "#81a1c1",
    "--accent": "#88c0d0", "--accent-hover": "#8fbcbb",
    "--accent-solid": "#88c0d0", "--accent-solid-hover": "#8fbcbb", "--on-accent": "#2e3440",
    "--green": "#a3be8c", "--red": "#bf616a", "--orange": "#d08770", "--blue": "#5e81ac",
  },
};

let currentTheme = localStorage.getItem("tinyleaf-theme") || "light";
if (!THEMES[currentTheme]) currentTheme = "light";
let themeSwatch = null;
let highlightSwatch = null;
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
let themeMode = localStorage.getItem("tinyleaf-theme-mode") || "system";
if (!["system", "light", "dark"].includes(themeMode)) themeMode = "system";

function updateThemeModeButton() {
  const button = document.getElementById("btn-theme-mode");
  const key = `theme_mode_${themeMode}`;
  const titleKey = `${key}_title`;
  button.querySelector("[data-mode-label]").textContent = t(key);
  button.title = t(titleKey);
  button.setAttribute("aria-label", t(titleKey));
  button.dataset.i18nTitle = titleKey;
  button.dataset.i18nLabel = titleKey;
  button.querySelector("[data-mode-label]").dataset.i18n = key;
}

function applyThemeMode() {
  let name = currentTheme;
  if (themeMode === "system") {
    const group = systemThemeQuery.matches ? THEME_GROUPS.dark : THEME_GROUPS.light;
    if (!group.includes(name)) name = group[0];
  } else {
    const group = themeMode === "dark" ? THEME_GROUPS.dark : THEME_GROUPS.light;
    if (!group.includes(name)) name = group[0];
  }
  setTheme(name, true);
  updateThemeModeButton();
}

function setTheme(name, preserveMode = false) {
  const vars = THEMES[name];
  if (!vars) return;
  const group = THEME_GROUPS.dark.includes(name) ? "dark" : "light";
  if (!preserveMode) themeMode = group;
  localStorage.setItem("tinyleaf-theme-mode", themeMode);
  localStorage.setItem(`tinyleaf-theme-${group}`, name);
  const root = document.documentElement;
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  currentTheme = name;
  localStorage.setItem("tinyleaf-theme", name);
  document.getElementById("theme-select").value = name;
  themeSwatch?.render();
  const brandWordmark = group === "light"
    ? "/static/assets/brand-wordmark-light.svg"
    : "/static/assets/brand-wordmark-dark.svg";
  document.querySelectorAll(".brand-wordmark").forEach((img) => {
    img.src = brandWordmark;
  });
  updateThemeModeButton();
}

function cycleThemeMode() {
  const currentGroup = THEME_GROUPS.dark.includes(currentTheme) ? "dark" : "light";
  localStorage.setItem(`tinyleaf-theme-${currentGroup}`, currentTheme);
  themeMode = themeMode === "system" ? "light" : themeMode === "light" ? "dark" : "system";
  localStorage.setItem("tinyleaf-theme-mode", themeMode);
  if (themeMode !== "system") {
    currentTheme = localStorage.getItem(`tinyleaf-theme-${themeMode}`)
      || (themeMode === "dark" ? THEME_GROUPS.dark[0] : THEME_GROUPS.light[0]);
  }
  applyThemeMode();
}

function setupAppearanceButtons() {
  document.getElementById("btn-theme-mode").onclick = cycleThemeMode;
  document.getElementById("btn-language-toggle").onclick = () => {
    setLang(currentLang === "en" ? "zh" : "en");
  };
  systemThemeQuery.addEventListener?.("change", () => {
    if (themeMode === "system") applyThemeMode();
  });
  updateThemeModeButton();
  updateLanguageButton();
}

function updateLanguageButton() {
  const button = document.getElementById("btn-language-toggle");
  const english = currentLang === "en";
  const key = english ? "language_english" : "language_chinese";
  button.textContent = english ? "EN" : "中";
  button.title = t(key);
  button.setAttribute("aria-label", t(key));
  button.dataset.i18nTitle = key;
  button.dataset.i18nLabel = key;
}

function renderThemeOptions() {
  const sel = document.getElementById("theme-select");
  sel.replaceChildren();
  const groups = [
    { label: t("theme_group_light"), names: THEME_GROUPS.light },
    { label: t("theme_group_dark"), names: THEME_GROUPS.dark },
  ];
  for (const group of groups) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;
    for (const name of group.names) {
      addOption(optgroup, name, t(THEME_LABEL_KEYS[name]));
    }
    sel.appendChild(optgroup);
  }
  sel.value = currentTheme;
  themeSwatch?.render();
}

function initThemeSelect() {
  const sel = document.getElementById("theme-select");
  renderThemeOptions();
  sel.onchange = () => setTheme(sel.value);
  themeSwatch = createSwatchSelect({
    selectId: "theme-select",
    triggerId: "theme-select-trigger",
    listboxId: "theme-select-listbox",
    getOptions: () => [
      ...THEME_GROUPS.light.map((name) => ({
        value: name,
        label: t(THEME_LABEL_KEYS[name]),
        group: t("theme_group_light"),
        bg: THEMES[name]["--bg"],
        accent: THEMES[name]["--accent"],
      })),
      ...THEME_GROUPS.dark.map((name) => ({
        value: name,
        label: t(THEME_LABEL_KEYS[name]),
        group: t("theme_group_dark"),
        bg: THEMES[name]["--bg"],
        accent: THEMES[name]["--accent"],
      })),
    ],
    onChange: setTheme,
  });
}

function renderHighlightOptions() {
  const sel = document.getElementById("highlight-select");
  sel.replaceChildren();
  for (const [name, schema] of Object.entries(HIGHLIGHT_SCHEMAS)) {
    addOption(sel, name, t(schema.labelKey));
  }
  sel.value = currentHighlightSchema;
  highlightSwatch?.render();
}

function setHighlightSchema(name) {
  if (!HIGHLIGHT_SCHEMAS[name]) return;
  currentHighlightSchema = name;
  localStorage.setItem("tinyleaf-highlight", name);
  document.getElementById("highlight-select").value = name;
  highlightSwatch?.render();
  for (const entry of S.editors.values()) {
    entry.view.dispatch({
      effects: highlightCompartment.reconfigure(highlightExtension()),
    });
  }
}

function initHighlightSelect() {
  const sel = document.getElementById("highlight-select");
  renderHighlightOptions();
  sel.onchange = () => setHighlightSchema(sel.value);
  highlightSwatch = createSwatchSelect({
    selectId: "highlight-select",
    triggerId: "highlight-select-trigger",
    listboxId: "highlight-select-listbox",
    getOptions: () => Object.entries(HIGHLIGHT_SCHEMAS).map(([name, schema]) => ({
      value: name,
      label: t(schema.labelKey),
      bg: schema.swatch.bg,
      accent: schema.swatch.accent,
    })),
    onChange: setHighlightSchema,
  });
}

function createSwatchSelect({ selectId, triggerId, listboxId, getOptions, onChange }) {
  const select = document.getElementById(selectId);
  const trigger = document.getElementById(triggerId);
  const listbox = document.getElementById(listboxId);
  const container = trigger.parentElement;
  let options = [];
  let activeIndex = 0;

  const setPatch = (el, option) => {
    el.style.setProperty("--swatch-bg", option.bg);
    el.style.setProperty("--swatch-accent", option.accent);
  };

  function close(returnFocus = false) {
    listbox.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    if (returnFocus) trigger.focus();
  }

  function focusOption(index) {
    activeIndex = Math.max(0, Math.min(index, options.length - 1));
    const optionEls = [...listbox.querySelectorAll("[role='option']")];
    optionEls.forEach((el, i) => {
      el.classList.toggle("active", i === activeIndex);
      el.setAttribute("aria-selected", options[i].value === select.value ? "true" : "false");
    });
    const active = optionEls[activeIndex];
    if (active) {
      active.focus();
      trigger.setAttribute("aria-activedescendant", active.id);
    }
  }

  function open() {
    render();
    listbox.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    const selected = Math.max(0, options.findIndex((option) => option.value === select.value));
    focusOption(selected);
  }

  function choose(value) {
    select.value = value;
    onChange(value);
    close(true);
    render();
  }

  function render() {
    options = getOptions();
    listbox.replaceChildren();
    let group = null;
    options.forEach((option, index) => {
      if (option.group !== group) {
        group = option.group;
        if (group) {
          const label = document.createElement("div");
          label.className = "swatch-group-label";
          label.textContent = group;
          listbox.appendChild(label);
        }
      }
      const el = document.createElement("button");
      el.type = "button";
      el.className = "swatch-option";
      el.id = `${selectId}-option-${index}`;
      el.dataset.value = option.value;
      el.setAttribute("role", "option");
      el.setAttribute("aria-selected", option.value === select.value ? "true" : "false");
      el.tabIndex = -1;
      const patch = document.createElement("span");
      patch.className = "swatch-patch";
      patch.setAttribute("aria-hidden", "true");
      setPatch(patch, option);
      const label = document.createElement("span");
      label.className = "swatch-option-label";
      label.textContent = option.label;
      el.append(patch, label);
      el.onclick = () => choose(option.value);
      listbox.appendChild(el);
    });
    const current = options.find((option) => option.value === select.value) || options[0];
    if (!current) return;
    trigger.querySelector("[data-value-label]").textContent = current.label;
    setPatch(trigger.querySelector("[data-swatch]"), current);
  }

  trigger.onclick = () => {
    if (listbox.hidden) open();
    else close(true);
  };
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      open();
    }
  });
  listbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      focusOption(activeIndex + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      focusOption(event.key === "Home" ? 0 : options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (options[activeIndex]) choose(options[activeIndex].value);
    } else if (event.key === "Tab") {
      close();
    }
  });
  document.addEventListener("click", (event) => {
    if (!container.contains(event.target)) close();
  });
  container.addEventListener("focusout", (event) => {
    if (!container.contains(event.relatedTarget)) close();
  });

  render();
  return { render, close };
}

// ══════════════════════════════════════════
// Module loader: local vendor first, CDN fallback
// ══════════════════════════════════════════
const VENDOR = "/vendor/";
const CDN = "https://esm.sh/";

async function loadMod(localFile, cdnPath) {
  try { return await import(VENDOR + localFile); }
  catch { return await import(CDN + cdnPath); }
}

// ── PDF.js (loaded only when a PDF is opened) ──
let pdfjsLib = null;
let _pdfjsPromise = null;

function getPdfjs() {
  if (!_pdfjsPromise) {
    _pdfjsPromise = (async () => {
      const lib = await loadMod("pdfjs.js", "pdfjs-dist@4.9.155/build/pdf.min.mjs");
      let workerSrc = CDN + "pdfjs-dist@4.9.155/build/pdf.worker.min.mjs";
      try {
        const r = await fetch(VENDOR + "pdfjs-worker.js", { method: "HEAD" });
        if (r.ok) workerSrc = VENDOR + "pdfjs-worker.js";
      } catch {}
      lib.GlobalWorkerOptions.workerSrc = workerSrc;
      pdfjsLib = lib;
      return lib;
    })().catch((err) => {
      _pdfjsPromise = null;
      throw err;
    });
  }
  return _pdfjsPromise;
}

// ── CodeMirror 6 ──
const [
  { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection },
  { EditorState, Compartment },
  { defaultKeymap, history, historyKeymap, indentWithTab },
  { HighlightStyle, syntaxHighlighting, bracketMatching, foldGutter, foldKeymap },
  { closeBrackets, closeBracketsKeymap, autocompletion },
  { search, searchKeymap, highlightSelectionMatches, openSearchPanel },
  { tags },
] = await Promise.all([
  loadMod("cm-view.js", "@codemirror/view@6"),
  loadMod("cm-state.js", "@codemirror/state@6"),
  loadMod("cm-commands.js", "@codemirror/commands@6"),
  loadMod("cm-language.js", "@codemirror/language@6"),
  loadMod("cm-autocomplete.js", "@codemirror/autocomplete@6"),
  loadMod("cm-search.js", "@codemirror/search@6"),
  loadMod("lezer-highlight.js", "@lezer/highlight@1"),
]);

const HIGHLIGHT_SCHEMAS = {
  tinyleaf: {
    labelKey: "highlight_tinyleaf",
    swatch: { bg: "#ffffff", accent: "#047857" },
    style: HighlightStyle.define([
      { tag: tags.keyword, color: "#047857", fontWeight: "700" },
      { tag: [tags.atom, tags.bool, tags.number], color: "#0d9488" },
      { tag: [tags.string, tags.special(tags.string)], color: "#a16207" },
      { tag: [tags.comment, tags.quote], color: "#64748b", fontStyle: "italic" },
      { tag: [tags.variableName, tags.definition(tags.variableName)], color: "#2563eb" },
      { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "#047857", fontWeight: "700" },
      { tag: [tags.heading, tags.strong], color: "#065f46", fontWeight: "800" },
      { tag: tags.emphasis, color: "#0f766e", fontStyle: "italic" },
      { tag: [tags.link, tags.url], color: "#2563eb", textDecoration: "underline" },
      { tag: tags.monospace, color: "#7c3aed" },
      { tag: tags.processingInstruction, color: "#059669", fontWeight: "700" },
      { tag: [tags.punctuation, tags.separator], color: "#94a3b8" },
      { tag: tags.invalid, color: "#dc2626", fontWeight: "700" },
    ]),
  },
  solarized: {
    labelKey: "highlight_solarized",
    swatch: { bg: "#fdf6e3", accent: "#b58900" },
    style: HighlightStyle.define([
      { tag: tags.keyword, color: "#6c71c4", fontWeight: "600" },
      { tag: [tags.atom, tags.bool, tags.number], color: "#2aa198" },
      { tag: [tags.string, tags.special(tags.string)], color: "#859900" },
      { tag: [tags.comment, tags.quote], color: "#93a1a1", fontStyle: "italic" },
      { tag: [tags.variableName, tags.definition(tags.variableName)], color: "#268bd2" },
      { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "#b58900", fontWeight: "600" },
      { tag: [tags.heading, tags.strong], color: "#cb4b16", fontWeight: "700" },
      { tag: tags.emphasis, color: "#2aa198", fontStyle: "italic" },
      { tag: [tags.link, tags.url], color: "#268bd2", textDecoration: "underline" },
      { tag: tags.monospace, color: "#d33682" },
      { tag: tags.processingInstruction, color: "#6c71c4", fontWeight: "600" },
      { tag: [tags.punctuation, tags.separator], color: "#839496" },
      { tag: tags.invalid, color: "#dc322f" },
    ]),
  },
  gruvbox: {
    labelKey: "highlight_gruvbox",
    swatch: { bg: "#fbf1c7", accent: "#af3a03" },
    style: HighlightStyle.define([
      { tag: tags.keyword, color: "#af3a03", fontWeight: "700" },
      { tag: [tags.atom, tags.bool, tags.number], color: "#8f3f71" },
      { tag: [tags.string, tags.special(tags.string)], color: "#79740e" },
      { tag: [tags.comment, tags.quote], color: "#928374", fontStyle: "italic" },
      { tag: [tags.variableName, tags.definition(tags.variableName)], color: "#076678" },
      { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "#b57614", fontWeight: "700" },
      { tag: [tags.heading, tags.strong], color: "#9d0006", fontWeight: "800" },
      { tag: tags.emphasis, color: "#427b58", fontStyle: "italic" },
      { tag: [tags.link, tags.url], color: "#076678", textDecoration: "underline" },
      { tag: tags.monospace, color: "#8f3f71" },
      { tag: tags.processingInstruction, color: "#af3a03", fontWeight: "700" },
      { tag: [tags.punctuation, tags.separator], color: "#7c6f64" },
      { tag: tags.invalid, color: "#cc241d", fontWeight: "700" },
    ]),
  },
  dracula: {
    labelKey: "highlight_dracula",
    swatch: { bg: "#282a36", accent: "#bd93f9" },
    style: HighlightStyle.define([
      { tag: tags.keyword, color: "#bd93f9", fontWeight: "700" },
      { tag: [tags.atom, tags.bool, tags.number], color: "#ffb86c" },
      { tag: [tags.string, tags.special(tags.string)], color: "#f1fa8c" },
      { tag: [tags.comment, tags.quote], color: "#6272a4", fontStyle: "italic" },
      { tag: [tags.variableName, tags.definition(tags.variableName)], color: "#8be9fd" },
      { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "#50fa7b", fontWeight: "700" },
      { tag: [tags.heading, tags.strong], color: "#ff79c6", fontWeight: "800" },
      { tag: tags.emphasis, color: "#8be9fd", fontStyle: "italic" },
      { tag: [tags.link, tags.url], color: "#8be9fd", textDecoration: "underline" },
      { tag: tags.monospace, color: "#ff79c6" },
      { tag: tags.processingInstruction, color: "#bd93f9", fontWeight: "700" },
      { tag: [tags.punctuation, tags.separator], color: "#6272a4" },
      { tag: tags.invalid, color: "#ff5555", fontWeight: "700" },
    ]),
  },
};

let currentHighlightSchema = localStorage.getItem("tinyleaf-highlight") || "tinyleaf";
if (!HIGHLIGHT_SCHEMAS[currentHighlightSchema]) currentHighlightSchema = "tinyleaf";
const highlightCompartment = new Compartment();
function highlightExtension() {
  return syntaxHighlighting(HIGHLIGHT_SCHEMAS[currentHighlightSchema].style);
}

// ── Auto-pair \begin{env} → \end{env} on Enter ──
function latexAutoCloseEnv() {
  return keymap.of([{
    key: "Enter",
    run(view) {
      const { state } = view;
      const { head } = state.selection.main;
      const line = state.doc.lineAt(head);
      const before = state.doc.sliceString(line.from, head);
      const match = before.match(/\\begin\{([^}]+)\}$/);
      if (!match) return false;
      const env = match[1];
      // Determine indentation of the current line
      const lineIndent = before.match(/^(\s*)/)[1];
      const inner = lineIndent + "  ";
      const insert = "\n" + inner + "\n" + lineIndent + "\\end{" + env + "}";
      // Place cursor on the middle (indented) line
      const cursorPos = head + 1 + inner.length;
      view.dispatch({
        changes: { from: head, insert },
        selection: { anchor: cursorPos },
        scrollIntoView: true,
      });
      return true;
    },
  }]);
}

// ── Language extensions (loaded on demand) ──
// LaTeX build artifact extensions. Mirrors backend git_ops.ARTIFACT_EXTENSIONS
// so the file tree, git selection, and commit guard agree on one definition.
// `.pdf` is deliberately absent: figure PDFs are sources (#125).
const ARTIFACT_EXTS = new Set([
  ".aux", ".bbl", ".bcf", ".blg", ".fdb_latexmk", ".fls", ".log", ".out",
  ".run.xml", ".synctex.gz", ".toc", ".lof", ".lot", ".nav", ".snm", ".vrb",
  ".xdv",
]);
const COMPOUND_ARTIFACT_SUFFIXES = [".synctex.gz", ".run.xml"];

function isArtifact(name) {
  const lower = String(name || "").toLowerCase();
  if (COMPOUND_ARTIFACT_SUFFIXES.some((suffix) => lower.endsWith(suffix))) return true;
  const dot = lower.lastIndexOf(".");
  return dot >= 0 && ARTIFACT_EXTS.has(lower.slice(dot));
}

/** Count artifact files in a file-tree node list. */
function countArtifacts(nodes) {
  let total = 0;
  const walk = (list) => {
    for (const node of list || []) {
      if (node.type === "file") {
        if (isArtifact(node.name)) total += 1;
      } else if (node.children) {
        walk(node.children);
      }
    }
  };
  walk(nodes);
  return total;
}

const LANG_MAP = {
  ".tex": { mod: "cm-lang-latex.js", cdn: "codemirror-lang-latex", fn: "latexLanguage" },
  ".bib": { mod: "cm-lang-latex.js", cdn: "codemirror-lang-latex", fn: "latexLanguage" },
  ".sty": { mod: "cm-lang-latex.js", cdn: "codemirror-lang-latex", fn: "latexLanguage" },
  ".cls": { mod: "cm-lang-latex.js", cdn: "codemirror-lang-latex", fn: "latexLanguage" },
  ".dtx": { mod: "cm-lang-latex.js", cdn: "codemirror-lang-latex", fn: "latexLanguage" },
  ".md":  { mod: "cm-lang-markdown.js", cdn: "@codemirror/lang-markdown@6", fn: "markdown" },
  ".markdown": { mod: "cm-lang-markdown.js", cdn: "@codemirror/lang-markdown@6", fn: "markdown" },
  ".mmd": { mod: "cm-lang-markdown.js", cdn: "@codemirror/lang-markdown@6", fn: "markdown" },
  ".mermaid": { mod: "cm-lang-markdown.js", cdn: "@codemirror/lang-markdown@6", fn: "markdown" },
  ".py":  { mod: "cm-lang-python.js", cdn: "@codemirror/lang-python@6", fn: "python" },
  ".pyw": { mod: "cm-lang-python.js", cdn: "@codemirror/lang-python@6", fn: "python" },
  ".js":  { mod: "cm-lang-javascript.js", cdn: "@codemirror/lang-javascript@6", fn: "javascript" },
  ".mjs": { mod: "cm-lang-javascript.js", cdn: "@codemirror/lang-javascript@6", fn: "javascript" },
  ".jsx": { mod: "cm-lang-javascript.js", cdn: "@codemirror/lang-javascript@6", fn: "javascript" },
  ".ts":  { mod: "cm-lang-javascript.js", cdn: "@codemirror/lang-javascript@6", fn: "javascript" },
  ".tsx": { mod: "cm-lang-javascript.js", cdn: "@codemirror/lang-javascript@6", fn: "javascript" },
  ".json": { mod: "cm-lang-json.js", cdn: "@codemirror/lang-json@6", fn: "json" },
  ".jsonc": { mod: "cm-lang-json.js", cdn: "@codemirror/lang-json@6", fn: "json" },
  ".css": { mod: "cm-lang-css.js", cdn: "@codemirror/lang-css@6", fn: "css" },
  ".scss": { mod: "cm-lang-css.js", cdn: "@codemirror/lang-css@6", fn: "css" },
  ".less": { mod: "cm-lang-css.js", cdn: "@codemirror/lang-css@6", fn: "css" },
  ".html": { mod: "cm-lang-html.js", cdn: "@codemirror/lang-html@6", fn: "html" },
  ".htm": { mod: "cm-lang-html.js", cdn: "@codemirror/lang-html@6", fn: "html" },
  ".xml": { mod: "cm-lang-html.js", cdn: "@codemirror/lang-html@6", fn: "html" },
  ".svg": { mod: "cm-lang-html.js", cdn: "@codemirror/lang-html@6", fn: "html" },
  ".yaml": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".yml": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".toml": { mod: "cm-lang-json.js", cdn: "@codemirror/lang-json@6", fn: "json" },
  ".ini": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".cfg": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".conf": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
};
// Filename-based language mappings (no extension)
const LANG_NAME_MAP = {
  "Makefile": { mod: "cm-lang-python.js", cdn: "@codemirror/lang-python@6", fn: "python" },
  "Dockerfile": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".gitignore": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
  ".dockerignore": { mod: "cm-lang-yaml.js", cdn: "@codemirror/lang-yaml@6", fn: "yaml" },
};
const _langCache = {};
function getLangExtension(filePath) {
  const fileName = filePath.split("/").pop();
  const ext = filePath.includes(".") ? "." + filePath.split(".").pop().toLowerCase() : "";
  const spec = LANG_MAP[ext] || LANG_NAME_MAP[fileName];
  if (!spec) return Promise.resolve(null);
  const key = spec.mod;
  if (!_langCache[key]) {
    _langCache[key] = loadMod(spec.mod, spec.cdn)
      .then((mod) => {
        const extension = mod?.[spec.fn];
        return typeof extension === "function" ? extension() : extension || null;
      })
      .catch(() => null);
  }
  return _langCache[key];
}

// ══════════════════════════════════════════
// Application State
// ══════════════════════════════════════════
const S = {
  mode: "single",
  projectName: null,
  files: [],
  fileTree: [],
  modified: new Set(),
  // Multi-tab state. `tabs` is the open-tab order; `activeTab` is the path
  // currently in the editor. `editors` maps path -> { view, mtime } so each
  // tab keeps its own CodeMirror instance (preserves undo + scroll on switch).
  tabs: [],
  activeTab: null,
  editors: new Map(),
  compiling: false,
  compileId: null,
  pulling: false,
  mainFile: "main.tex",
  autoCompile: true,
  autoCompileTimer: null,
  pdfDoc: null,
  pdfUrl: null,
  pdfZoom: 1.0,
  pdfTextPages: null,
  // Text items cached per page while rendering the selectable text layer,
  // reused by PDF search instead of fetching text content a second time.
  pdfPageItems: new Map(),
  pdfSearchMatches: [],
  pdfSearchIndex: -1,
  // "pdf" renders the PDF viewer; "image" shows a raster preview. Guards the
  // mobile pane from re-rendering a stale PDF over an image preview.
  pdfPreview: "pdf",
  pdfRenderGen: 0,
  pdfScrollTop: 0,
  showArtifacts: localStorage.getItem("tinyleaf-show-artifacts") === "1",
  artifactCount: 0,
  projectSort: localStorage.getItem("tinyleaf-project-sort") || "last_opened",
  compileStartedAt: 0,
  compileTimer: null,
  autoSaveTimer: null,
  autoSaveInterval: 2000,
  useDocker: true,
  dockerImage: "oaklight/texlive:alpine-science-cn",
  projectSymbols: { labels: [], citations: [] },
};

// Back-compat aliases so the older single-file call sites keep working
// without churn. `currentFile` and `editorView` now route through the
// per-tab state. `fileMtime` reads/writes the mtime on the active tab's
// editor record.
Object.defineProperty(S, "currentFile", {
  get() { return S.activeTab; },
  set(v) { S.activeTab = v; },
});
Object.defineProperty(S, "editorView", {
  get() {
    const entry = S.activeTab ? S.editors.get(S.activeTab) : null;
    return entry ? entry.view : null;
  },
  // Legacy setter: null clears the active tab's view; otherwise no-op
  // (new views are created via openFile's tab logic).
  set(v) {
    if (v === null && S.activeTab) {
      const entry = S.editors.get(S.activeTab);
      if (entry && entry.view) entry.view.destroy();
      S.editors.delete(S.activeTab);
    }
  },
});
Object.defineProperty(S, "fileMtime", {
  get() {
    const entry = S.activeTab ? S.editors.get(S.activeTab) : null;
    return entry ? entry.mtime : 0;
  },
  set(v) {
    if (!S.activeTab) return;
    const entry = S.editors.get(S.activeTab);
    if (entry) entry.mtime = v;
  },
});

// ── API ──
async function api(method, path, body = null) {
  const opts = { method, headers: {} };
  if (body !== null) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const resp = await fetch(path, opts);
  const ct = resp.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    const data = await resp.json();
    if (!resp.ok) {
      const err = new Error(data.error || `HTTP ${resp.status}`);
      err.status = resp.status;
      err.code = data.code;
      err.detail = data.detail;
      err.requestId = data.request_id;
      throw err;
    }
    return data;
  }
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp;
}

function enc(s) { return encodeURIComponent(s); }
/**
 * Escape a value for safe interpolation into HTML text or a quoted attribute.
 * Escapes & < > " ' so a name containing quotes cannot break out of an
 * attribute or close an element. Use this for every dynamic value that goes
 * through innerHTML; prefer setting textContent or element.value where possible.
 */
function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Append an <option> to a select or optgroup.
 * @returns {HTMLOptionElement} the created option
 */
function addOption(parent, value, label) {
  const opt = document.createElement("option");
  opt.value = value;
  opt.textContent = label;
  parent.appendChild(opt);
  return opt;
}

/**
 * Create a .git-dialog overlay. Escape and a backdrop click close it.
 * The caller fills `dialog` with content and wires its buttons.
 * `onClose` runs once when the dialog closes for any reason (including an
 * explicit close()).
 * @returns {{dialog: HTMLElement, close: () => void}}
 */
function openDialog(onClose) {
  const overlay = document.createElement("div");
  overlay.className = "git-dialog-overlay";
  const dialog = document.createElement("div");
  dialog.className = "git-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    overlay.remove();
    document.removeEventListener("keydown", onKey);
    if (onClose) onClose();
  }
  function onKey(e) {
    if (e.key === "Escape") close();
  }
  document.addEventListener("keydown", onKey);
  overlay.onclick = (e) => { if (e.target === overlay) close(); };
  return { dialog, close };
}

// ══════════════════════════════════════════
// Responsive toolbar, mobile panes, a11y
// ══════════════════════════════════════════
const MOBILE_QUERY = window.matchMedia("(max-width: 900px)");

/** Collapse/expand the settings rows that only apply when Docker is on. */
function syncDockerRows() {
  const on = !!S.useDocker;
  ["docker-image-row", "debian-toggle-row", "registry-mirror-row"].forEach((id) => {
    document.getElementById(id)?.classList.toggle("collapsed", !on);
  });
}

/** Close every toolbar overflow menu and reset its trigger. */
function closeOverflowMenus() {
  document.querySelectorAll(".overflow-menu").forEach((menu) => { menu.hidden = true; });
  document.querySelectorAll(".toolbar-more-btn, .project-more-btn").forEach((btn) => {
    btn.setAttribute("aria-expanded", "false");
  });
}

function toggleOverflowMenu(menu, button) {
  const willOpen = menu.hidden;
  // Read once before any writes. The menu is positioned while hidden, so
  // opening it never requires a measure-after-show layout pass.
  const trigger = willOpen ? button.getBoundingClientRect() : null;
  const viewportWidth = willOpen ? document.documentElement.clientWidth : 0;
  const viewportHeight = willOpen ? window.innerHeight : 0;
  const menuWidth = willOpen ? Math.min(280, viewportWidth - 16) : 0;
  closeOverflowMenus();
  if (!willOpen) return;
  const top = Math.max(8, trigger.bottom + 4);
  const left = Math.max(8, Math.min(trigger.right - menuWidth, viewportWidth - menuWidth - 8));
  menu.style.width = `${Math.round(menuWidth)}px`;
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(top)}px`;
  menu.style.maxHeight = `${Math.max(80, viewportHeight - top - 8)}px`;
  menu.hidden = false;
  button.setAttribute("aria-expanded", "true");
  menu.querySelector("button, select, input")?.focus({ preventScroll: true });
}

/**
 * Keep primary actions visible and relocate secondary controls without
 * cloning them, so their existing listeners and state survive. Clean and
 * Export stay in More on desktop; mobile also moves Engine, Auto, and Save.
 */
function setupResponsiveToolbar() {
  const toolbarMenu = document.getElementById("toolbar-more-menu");
  const projectMenu = document.getElementById("project-more-menu");
  const toolbarMore = document.getElementById("btn-toolbar-more");
  const projectMore = document.getElementById("btn-project-more");
  const projectToolbar = document.getElementById("toolbar-project");
  const projectListToolbar = document.querySelector(".project-toolbar");
  const compileBtn = document.getElementById("btn-compile");
  const newProject = document.getElementById("btn-new-project");
  const engineSelect = document.getElementById("engine-select");
  const autoCompileLabel = document.getElementById("auto-compile-label");
  const cleanBtn = document.getElementById("btn-clean");
  const exportBtn = document.getElementById("btn-export-zip");
  const saveBtn = document.getElementById("btn-save");
  const desktopTools = [cleanBtn, exportBtn].filter(Boolean);
  const mobileTools = [engineSelect, autoCompileLabel, cleanBtn, exportBtn, saveBtn].filter(Boolean);
  const projectItems = [
    document.getElementById("project-sort"),
    document.getElementById("btn-open-folder"),
    document.getElementById("btn-view-grid"),
    document.getElementById("btn-view-list"),
  ].filter(Boolean);

  function placeMobile() {
    toolbarMenu.replaceChildren(...mobileTools);
    projectMenu.replaceChildren(...projectItems);
    toolbarMore.style.display = "inline-flex";
    closeOverflowMenus();
  }

  function placeDesktop() {
    projectToolbar.insertBefore(engineSelect, compileBtn);
    projectToolbar.insertBefore(autoCompileLabel, compileBtn);
    toolbarMore.before(saveBtn);
    toolbarMenu.replaceChildren(...desktopTools);
    projectMenu.replaceChildren();
    toolbarMore.style.display = "inline-flex";
    // Restore project toolbar: search, sort, open folder, new project, grid, list.
    projectListToolbar.insertBefore(projectItems[1], newProject);
    projectListToolbar.insertBefore(projectItems[0], projectItems[1]);
    projectMore.before(projectItems[2]);
    projectMore.before(projectItems[3]);
    closeOverflowMenus();
  }

  function applyLayout() {
    if (MOBILE_QUERY.matches) placeMobile();
    else placeDesktop();
  }

  toolbarMore.onclick = (e) => {
    e.stopPropagation();
    toggleOverflowMenu(toolbarMenu, toolbarMore);
  };
  projectMore.onclick = (e) => {
    e.stopPropagation();
    toggleOverflowMenu(projectMenu, projectMore);
  };

  [toolbarMenu, projectMenu].forEach((menu) => {
    menu.addEventListener("click", (e) => {
      if (e.target.closest("button")) closeOverflowMenus();
    });
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest(".overflow-menu") || e.target === toolbarMore || e.target === projectMore) return;
    closeOverflowMenus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = [[toolbarMenu, toolbarMore], [projectMenu, projectMore]]
      .find(([menu]) => !menu.hidden);
    if (!open) return;
    closeOverflowMenus();
    open[1].focus();
  });

  MOBILE_QUERY.addEventListener?.("change", applyLayout);
  applyLayout();
}

/** Initialise the Files / Editor / PDF single-pane switch used on mobile. */
function setupMobilePanes() {
  const switchEl = document.getElementById("mobile-pane-switch");
  if (!switchEl) return;
  S.mobilePane = localStorage.getItem("tinyleaf-mobile-pane") || "files";
  switchEl.querySelectorAll("[data-pane]").forEach((btn) => {
    btn.onclick = () => setMobilePane(btn.dataset.pane);
  });
  MOBILE_QUERY.addEventListener?.("change", () => {
    if (MOBILE_QUERY.matches) setMobilePane(S.mobilePane || "files", true);
    else clearMobilePane();
  });
  if (MOBILE_QUERY.matches) setMobilePane(S.mobilePane, true);
}

/**
 * Switch the single visible mobile pane.
 *
 * A tap on the already-active pane is a no-op: re-rendering would reset the
 * PDF scroll position and page number. When the PDF pane becomes visible and
 * a re-render is needed, the saved scroll offset is restored afterwards.
 *
 * @param {"files"|"editor"|"pdf"} pane
 * @param {boolean} skipPersist  Do not write the choice to localStorage.
 * @param {boolean} render  False defers PDF rendering to the caller.
 */
function setMobilePane(pane, skipPersist = false, render = true) {
  const view = document.getElementById("editor-view");
  const targetClass = "mobile-pane-" + pane;
  if (view.classList.contains(targetClass)) return;

  const pdfContainer = document.getElementById("pdf-container");
  if (view.classList.contains("mobile-pane-pdf")) {
    S.pdfScrollTop = pdfContainer.scrollTop;
  }

  S.mobilePane = pane;
  if (!skipPersist) localStorage.setItem("tinyleaf-mobile-pane", pane);
  view.classList.remove("mobile-pane-files", "mobile-pane-editor", "mobile-pane-pdf");
  view.classList.add(targetClass);
  document.querySelectorAll("#mobile-pane-switch [data-pane]").forEach((btn) => {
    const on = btn.dataset.pane === pane;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
  if (pane === "pdf" && render) {
    const restoreTop = S.pdfScrollTop || 0;
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      if (!S.pdfDoc && S.pdfUrl) await loadPDF(S.pdfUrl);
      else if (S.pdfDoc && S.pdfPreview === "pdf") await renderPDF();
      pdfContainer.scrollTop = restoreTop;
    }));
  }
}

function clearMobilePane() {
  document.getElementById("editor-view")
    .classList.remove("mobile-pane-files", "mobile-pane-editor", "mobile-pane-pdf");
}

/** Make the wordmark behave like a labelled, keyboard-operable button. */
function setupHomeButton() {
  const home = document.getElementById("btn-home");
  if (!home) return;
  home.setAttribute("role", "button");
  home.setAttribute("tabindex", "0");
  home.setAttribute("aria-label", t("projects"));
  home.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      home.click();
    }
  });
}

function setStatus(msg, level = "info") {
  const el = document.getElementById("status-left");
  el.textContent = msg;
  el.style.color = level === "error" ? "var(--red)" : level === "warning" ? "var(--orange)" : level === "success" ? "var(--green)" : "";
}

async function loadGlobalSettings() {
  try {
    const settings = await api("GET", "/api/settings");
    S._globalSettings = settings;
    document.getElementById("show-debian-toggle").checked = !!settings.show_debian;
    const mirrorInput = document.getElementById("registry-mirror-input");
    if (Object.prototype.hasOwnProperty.call(settings, "registry_mirror")) {
      mirrorInput.value = settings.registry_mirror || "";
    } else {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const isCN = tz.startsWith("Asia/Shanghai") || tz.startsWith("Asia/Chongqing")
        || tz.startsWith("Asia/Harbin") || tz.startsWith("Asia/Urumqi")
        || navigator.language?.startsWith("zh");
      if (isCN) mirrorInput.value = "docker.1ms.run";
    }
    return settings;
  } catch {
    return null;
  }
}

// ══════════════════════════════════════════
// Init
// ══════════════════════════════════════════
async function init() {
  setupApiAuthPanel();
  initThemeSelect();
  initHighlightSelect();
  applyThemeMode();
  setupAppearanceButtons();
  setLang(currentLang);

  const settingsPromise = loadGlobalSettings();
  let info;
  try {
    info = await api("GET", "/api/mode");
  } catch (err) {
    if (err.status === 401) {
      // A token is configured and this browser has no session cookie yet.
      // The prompt posts the token once; nothing is stored client-side.
      showAuthPrompt();
      return;
    }
    const overlay = document.getElementById("loading-overlay");
    if (overlay) overlay.textContent = `${t("load_error")}: ${err.message}`;
    throw err;
  }
  S.mode = info.mode;
  syncHomeButton();
  S.useDocker = info.docker;
  S.dockerImage = info.image || "oaklight/texlive:alpine-science-cn";
  document.getElementById("about-version").textContent = `v${info.version || "0.0.0"}`;

  // Always load docker images list and sync toggle
  document.getElementById("docker-toggle").checked = S.useDocker;
  syncDockerRows();

  // Settings are not critical to the first editor paint. Docker images load
  // only when Settings opens.
  settingsPromise.then((settings) => {
    if (settings) loadKeybindings(settings.keybindings || {});
  });

  const deepLink = parseDeepLink(location.hash);
  if (S.mode === "multi") {
    const lastProject = localStorage.getItem("tinyleaf-project");
    const projects = await api("GET", "/api/projects");
    const names = projects.map(p => p.name);
    if (deepLink) {
      await applyDeepLink(deepLink, names);
    } else if (lastProject && names.includes(lastProject)) {
      await openProject(lastProject);
    } else {
      showProjectList();
    }
  } else {
    // Single-project mode includes its name in /api/mode, avoiding a second
    // request just to discover the project.
    if (info.project?.name) {
      openProject(info.project.name);
    } else {
      const projects = await api("GET", "/api/projects");
      if (projects.length > 0) openProject(projects[0].name);
    }
  }

  setupKeybindings();
  setupSettingsPopup();
  setupResponsiveToolbar();
  setupMobilePanes();
  setupHomeButton();
  setupFileSearch();
  setupUpload();
  setupLogClickHandler();
  setupQuickOpen();
  loadApiInfo();
  startFileWatcher();
  setStatus(t("ready"));
  if (S._deepLinkNotice) {
    // Keep the deep-link failure message visible after the "Ready" status.
    setStatus(S._deepLinkNotice, "warning");
    S._deepLinkNotice = null;
  }

  // Reveal UI
  S._ready = true;
  document.getElementById("app").classList.add("ready");
  const overlay = document.getElementById("loading-overlay");
  overlay.classList.add("hidden");
  setTimeout(() => overlay.remove(), 300);
}

// ── Settings popup (centered modal) ──
function setupSettingsPopup() {
  const btn = document.getElementById("btn-settings");
  const popup = document.getElementById("settings-popup");
  popup.addEventListener("click", (event) => {
    if (event.target !== popup) return;
    popup.classList.remove("open");
    clearApiTokenInput();
    btn.focus();
  });

  btn.onclick = (e) => {
    e.stopPropagation();
    popup.classList.toggle("open");
    if (!popup.classList.contains("open")) clearApiTokenInput();
    closeContextMenu();
    if (popup.classList.contains("open")) {
      loadGlobalSettings();
      loadDockerImages();
      loadApiInfo();
    }
  };

  document.getElementById("btn-settings-close").onclick = () => {
    popup.classList.remove("open");
    clearApiTokenInput();
    btn.focus();
  };

  document.getElementById("btn-shortcuts").onclick = (e) => {
    e.stopPropagation();
    showShortcutsPopup();
  };

  document.getElementById("btn-wordcount").onclick = (e) => {
    e.stopPropagation();
    showWordCount();
  };

  document.getElementById("lang-select").onchange = (e) => setLang(e.target.value);

  // Font size
  const savedFontSize = localStorage.getItem("tinyleaf-fontsize") || "14";
  document.getElementById("fontsize-select").value = savedFontSize;
  document.getElementById("fontsize-select").onchange = (e) => {
    const size = e.target.value;
    localStorage.setItem("tinyleaf-fontsize", size);
    document.querySelector("#editor-container").style.fontSize = size + "px";
  };
  document.querySelector("#editor-container").style.fontSize = savedFontSize + "px";

  // Auto save interval
  const savedAutoSave = localStorage.getItem("tinyleaf-autosave") || "2000";
  document.getElementById("autosave-select").value = savedAutoSave;
  S.autoSaveInterval = parseInt(savedAutoSave, 10);
  document.getElementById("autosave-select").onchange = (e) => {
    const val = e.target.value;
    localStorage.setItem("tinyleaf-autosave", val);
    S.autoSaveInterval = parseInt(val, 10);
  };

  document.getElementById("docker-toggle").onchange = (e) => {
    S.useDocker = e.target.checked;
    syncDockerRows();
    if (S.projectName) {
      api("PUT", `/api/projects/${enc(S.projectName)}/config`, { use_docker: S.useDocker });
    }
  };

  document.getElementById("docker-image-select").onchange = (e) => {
    S.dockerImage = e.target.value;
    if (S.projectName) {
      api("PUT", `/api/projects/${enc(S.projectName)}/config`, { docker_image: S.dockerImage });
    }
  };

  document.getElementById("show-debian-toggle").onchange = (e) => {
    api("PUT", "/api/settings", { show_debian: e.target.checked });
    loadDockerImages(true);
  };

  // Registry mirror — explicit Apply only. Never auto-save a suggestion.
  document.getElementById("btn-registry-mirror-apply").onclick = async () => {
    const input = document.getElementById("registry-mirror-input");
    const value = input.value.trim();
    try {
      await api("PUT", "/api/settings", { registry_mirror: value });
      if (S._globalSettings) S._globalSettings.registry_mirror = value;
      setStatus(t("saved"), "success");
    } catch (e) {
      setStatus(e.message, "error");
    }
  };

  const pullProgress = document.getElementById("pull-progress");
  let pullTimer = null;
  const renderPullProgress = (st) => {
    if (!st || !st.known) return;
    pullProgress.hidden = false;
    pullProgress.classList.remove("error", "success");
    if (st.done) {
      if (st.success) {
        pullProgress.textContent = t("pull_success");
        pullProgress.classList.add("success");
      } else if (st.message === "Cancelled") {
        pullProgress.textContent = t("pull_cancelled");
      } else {
        pullProgress.textContent = t("pull_failed") + ": " + (st.message || "");
        pullProgress.classList.add("error");
      }
      return;
    }
    const elapsed = Number(st.elapsed || 0).toFixed(1);
    const last = st.lines && st.lines.length ? st.lines[st.lines.length - 1] : "";
    const layers = st.layers_done ? ` \u00b7 ${st.layers_done} layers` : "";
    pullProgress.textContent =
      `${t("pulling_image")} ${elapsed}s${layers}${last ? " \u00b7 " + last : ""}`;
  };

  // Docker pull
  document.getElementById("btn-docker-pull").onclick = async () => {
    const sel = document.getElementById("docker-image-select");
    const image = sel.value;
    if (!image) return;
    const btn = document.getElementById("btn-docker-pull");
    if (S.pulling) {
      // Cancel the running pull
      btn.disabled = true;
      try {
        await api("POST", "/api/docker/cancel-pull", { image: S.pullingImage });
      } catch {}
      btn.disabled = false;
      return;
    }
    S.pulling = true;
    S.pullingImage = image;
    btn.textContent = t("cancel");
    setStatus(t("pulling_image"));
    pullProgress.hidden = false;
    pullProgress.textContent = t("pulling_image");
    pullProgress.classList.remove("error", "success");
    pullTimer = setInterval(async () => {
      try {
        const st = await api(
          "GET",
          `/api/docker/pull/status?image=${encodeURIComponent(image)}`
        );
        renderPullProgress(st);
      } catch {}
    }, 1000);
    try {
      const res = await api("POST", "/api/docker/pull", { image });
      if (res.success) {
        setStatus(t("pull_success"), "success");
      } else if (res.message === "Cancelled") {
        setStatus(t("pull_cancelled"), "warning");
      } else {
        setStatus(t("pull_failed") + ": " + res.message, "error");
      }
      await loadDockerImages();
    } catch (e) {
      setStatus(t("pull_failed") + ": " + e.message, "error");
    } finally {
      if (pullTimer) {
        clearInterval(pullTimer);
        pullTimer = null;
      }
      try {
        renderPullProgress(
          await api("GET", `/api/docker/pull/status?image=${encodeURIComponent(image)}`)
        );
      } catch {}
      S.pulling = false;
      S.pullingImage = null;
      btn.textContent = t("pull");
    }
  };

  // Docker remove
  document.getElementById("btn-docker-rmi").onclick = async () => {
    const sel = document.getElementById("docker-image-select");
    const image = sel.value;
    if (!image) return;
    const name = sel.options[sel.selectedIndex]?.textContent || image;
    if (!confirm(t("confirm_rmi").replace("{name}", image))) return;
    try {
      const res = await api("POST", "/api/docker/rmi", { image });
      if (res.success) {
        setStatus(t("image_removed"), "success");
      } else {
        setStatus(t("remove_failed") + ": " + res.message, "error");
      }
      await loadDockerImages();
    } catch (e) {
      setStatus(t("remove_failed") + ": " + e.message, "error");
    }
  };

  // Vendor JS modules status + update
  checkVendorStatus();
  document.getElementById("btn-update-vendor").onclick = async () => {
    const btn = document.getElementById("btn-update-vendor");
    const status = document.getElementById("vendor-status");
    const proxy = document.getElementById("proxy-input").value.trim();
    btn.disabled = true;
    status.textContent = t("downloading");
    try {
      await api("POST", "/api/vendor/update", { proxy });
      status.textContent = t("vendor_local") + " \u2713";
    } catch (e) {
      status.textContent = "Error: " + e.message;
    } finally {
      btn.disabled = false;
    }
  };
}

async function checkVendorStatus() {
  const el = document.getElementById("vendor-status");
  try {
    const data = await api("GET", "/api/vendor/status");
    // Load saved proxy
    if (data.proxy) document.getElementById("proxy-input").value = data.proxy;
    if (data.ready) {
      const d = data.manifest.updated_at?.slice(0, 10) || "";
      el.textContent = t("vendor_local") + (d ? ` (${d})` : "");
    } else {
      el.textContent = t("vendor_cdn");
    }
  } catch {
    el.textContent = "—";
  }
}

let _allDockerImages = [];

async function loadDockerImages(filterOnly) {
  const sel = document.getElementById("docker-image-select");
  sel.innerHTML = "";
  try {
    if (!filterOnly || !_allDockerImages.length) {
      _allDockerImages = await api("GET", "/api/docker/images");
    }
    const showDebian = document.getElementById("show-debian-toggle")?.checked;
    const images = _allDockerImages.filter(img =>
      showDebian || !img.name.startsWith("debian")
    );

    // Keep an explicitly configured image selectable when it is not a known
    // tag (custom --image) or is hidden by the Debian filter. Only fall back
    // to the first known tag when no image is configured at all.
    const configured = S.dockerImage || "";
    if (configured && !images.some(img => img.tag === configured)) {
      const known = _allDockerImages.some(img => img.tag === configured);
      addOption(sel, configured, known ? configured : `${configured} (custom)`);
    }

    for (const img of images) {
      addOption(sel, img.tag, img.local ? `${img.name} ✓` : img.name);
    }
    if (configured) {
      sel.value = configured;
    } else if (images.length > 0) {
      sel.value = images[0].tag;
      S.dockerImage = images[0].tag;
    }
  } catch {
    addOption(sel, S.dockerImage, S.dockerImage);
  }
}

// ══════════════════════════════════════════
// File Search
// ══════════════════════════════════════════
function setupFileSearch() {
  const input = document.getElementById("file-search-input");
  input.addEventListener("input", () => {
    renderFileTree(input.value.trim().toLowerCase());
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      document.getElementById("file-search-box").classList.remove("open");
      renderFileTree();
    }
  });
}

function toggleFileSearch() {
  const box = document.getElementById("file-search-box");
  const input = document.getElementById("file-search-input");
  box.classList.toggle("open");
  if (box.classList.contains("open")) {
    input.focus();
  } else {
    input.value = "";
    renderFileTree();
  }
}

// ══════════════════════════════════════════
// File Upload
// ══════════════════════════════════════════
let uploadTargetDir = "";

function setupUpload() {
  const input = document.getElementById("file-upload-input");
  input.addEventListener("change", async () => {
    if (!input.files.length || !S.projectName) return;
    const formData = new FormData();
    if (uploadTargetDir) formData.append("target_dir", uploadTargetDir);
    for (const file of input.files) formData.append("file", file);

    try {
      const resp = await fetch(`/api/projects/${enc(S.projectName)}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Upload failed");
      setStatus(t("uploaded").replace("{n}", data.count), "success");
      await refreshFiles();
    } catch (err) {
      setStatus(`Upload error: ${err.message}`, "error");
    }
    input.value = "";
    uploadTargetDir = "";
  });
}

function triggerUpload(targetDir = "") {
  uploadTargetDir = targetDir;
  document.getElementById("file-upload-input").click();
}

// ══════════════════════════════════════════
// Context Menu
// ══════════════════════════════════════════
function closeContextMenu() {
  document.getElementById("context-menu").classList.remove("open");
}

function showContextMenu(e, items) {
  e.preventDefault();
  e.stopPropagation();

  const menu = document.getElementById("context-menu");
  menu.innerHTML = "";
  for (const item of items) {
    if (item === "sep") {
      const sep = document.createElement("div");
      sep.className = "context-menu-sep";
      menu.appendChild(sep);
      continue;
    }
    const div = document.createElement("div");
    div.className = "context-menu-item" + (item.danger ? " danger" : "");
    div.textContent = item.label;
    div.onclick = () => { closeContextMenu(); item.action(); };
    menu.appendChild(div);
  }

  // Position the menu
  menu.style.left = e.clientX + "px";
  menu.style.top = e.clientY + "px";
  menu.classList.add("open");

  // Adjust if overflows
  requestAnimationFrame(() => {
    const rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth) menu.style.left = (window.innerWidth - rect.width - 4) + "px";
    if (rect.bottom > window.innerHeight) menu.style.top = (window.innerHeight - rect.height - 4) + "px";
  });
}

document.addEventListener("click", closeContextMenu);
document.addEventListener("contextmenu", (e) => {
  // Close any open context menu when right-clicking elsewhere
  const menu = document.getElementById("context-menu");
  if (menu.classList.contains("open") && !menu.contains(e.target)) {
    closeContextMenu();
  }
});

function fileContextMenu(e, node) {
  const items = [];
  if (node.type === "file") {
    items.push({ label: t("open"), action: () => openFile(node.path) });
    items.push("sep");
  }
  items.push({ label: t("rename"), action: () => showRenameModal(node) });

  if (node.type === "dir") {
    items.push("sep");
    items.push({ label: t("new_file_here"), action: () => showNewFileInDirModal(node.path) });
    items.push({ label: t("new_folder_here"), action: () => showNewFolderInDirModal(node.path) });
    items.push({ label: t("upload_here"), action: () => triggerUpload(node.path) });
  }

  if (node.type === "file") {
    items.push({ label: t("download"), action: () => downloadFile(node.path) });
  }

  items.push("sep");
  items.push({ label: t("delete"), danger: true, action: () => confirmDelete(node) });

  showContextMenu(e, items);
}

function showRenameModal(node) {
  const oldName = node.name;
  showModal(t("rename_title"), `<input id="inp-rename" autofocus>`, [
    { label: t("cancel"), action: closeModal },
    { label: t("rename"), primary: true, action: async () => {
      const newName = document.getElementById("inp-rename").value.trim();
      if (!newName || newName === oldName) { closeModal(); return; }
      const parentDir = node.path.includes("/") ? node.path.substring(0, node.path.lastIndexOf("/")) : "";
      const newPath = parentDir ? parentDir + "/" + newName : newName;
      try {
        await api("POST", `/api/projects/${enc(S.projectName)}/rename`, { old_path: node.path, new_path: newPath });
        closeModal();
        setStatus(`${t("renamed")}: ${newName}`, "success");
        await refreshFiles();
        // If the renamed file was open in a tab, retire the stale tab and
        // re-open under its new path so the editor reflects the new name.
        if (S.tabs.includes(node.path)) {
          const wasActive = S.activeTab === node.path;
          const entry = S.editors.get(node.path);
          if (entry && entry.view) { try { entry.view.destroy(); } catch {} }
          S.editors.delete(node.path);
          document.querySelectorAll(`.editor-tab-pane[data-path]`).forEach((p) => {
            if (p.dataset.path === node.path) p.remove();
          });
          const idx = S.tabs.indexOf(node.path);
          if (idx !== -1) S.tabs.splice(idx, 1);
          if (S.modified.has(node.path)) {
            S.modified.delete(node.path);
            S.modified.add(newPath);
          }
          if (wasActive) await openFile(newPath);
          else { renderTabs(); persistTabs(); }
        }
      } catch (err) {
        setStatus(`Rename error: ${err.message}`, "error");
      }
    }},
  ]);
  setTimeout(() => {
    const inp = document.getElementById("inp-rename");
    if (inp) { inp.value = oldName; inp.focus(); inp.select(); }
  }, 50);
}

function confirmDelete(node) {
  const msg = t("confirm_delete").replace("{name}", node.name);
  showModal(t("delete"), `<p style="margin-bottom:14px">${escapeHtml(msg)}</p>`, [
    { label: t("cancel"), action: closeModal },
    { label: t("delete"), primary: true, action: async () => {
      try {
        await api("DELETE", `/api/projects/${enc(S.projectName)}/files/${enc(node.path)}`);
        closeModal();
        setStatus(`${t("deleted")}: ${node.name}`, "success");
        // Drop any open tab(s) for the deleted file
        if (S.tabs.includes(node.path)) {
          const entry = S.editors.get(node.path);
          if (entry && entry.view) { try { entry.view.destroy(); } catch {} }
          S.editors.delete(node.path);
          S.modified.delete(node.path);
          document.querySelectorAll(`.editor-tab-pane[data-path]`).forEach((p) => {
            if (p.dataset.path === node.path) p.remove();
          });
          const idx = S.tabs.indexOf(node.path);
          if (idx !== -1) S.tabs.splice(idx, 1);
          if (S.activeTab === node.path) {
            if (S.tabs.length) switchTab(S.tabs[Math.min(idx, S.tabs.length - 1)]);
            else {
              S.activeTab = null;
              const breadcrumb = document.getElementById("breadcrumb-path");
              if (breadcrumb) { breadcrumb.textContent = "—"; breadcrumb.title = ""; }
              document.getElementById("btn-close-file").style.display = "none";
              renderTabs();
            }
          } else {
            renderTabs();
          }
          persistTabs();
        }
        await refreshFiles();
      } catch (err) {
        setStatus(`Delete error: ${err.message}`, "error");
      }
    }},
  ]);
}

function downloadFile(filePath) {
  const url = `/api/projects/${enc(S.projectName)}/files/${enc(filePath)}`;
  // Read and download via blob
  fetch(url).then(r => r.json()).then(data => {
    const blob = new Blob([data.content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filePath.split("/").pop();
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

function showNewFileInDirModal(dirPath) {
  showModal(t("new_file_title"), `<input id="inp-newfile" placeholder="${t("filename")}" autofocus>`, [
    { label: t("cancel"), action: closeModal },
    { label: t("create"), primary: true, action: async () => {
      const fname = document.getElementById("inp-newfile").value.trim();
      if (!fname) return;
      const fullPath = dirPath ? dirPath + "/" + fname : fname;
      await api("PUT", `/api/projects/${enc(S.projectName)}/files/${enc(fullPath)}`, { content: "" });
      closeModal();
      expandedDirs.add(dirPath);
      await refreshFiles();
      await openFile(fullPath);
    }},
  ]);
  setTimeout(() => document.getElementById("inp-newfile")?.focus(), 50);
}

function showNewFolderInDirModal(dirPath) {
  showModal(t("new_folder_title"), `<input id="inp-newfolder" placeholder="${t("foldername")}" autofocus>`, [
    { label: t("cancel"), action: closeModal },
    { label: t("create"), primary: true, action: async () => {
      const fname = document.getElementById("inp-newfolder").value.trim();
      if (!fname) return;
      const fullPath = dirPath ? dirPath + "/" + fname : fname;
      try {
        await api("POST", `/api/projects/${enc(S.projectName)}/mkdir`, { path: fullPath });
        closeModal();
        expandedDirs.add(dirPath);
        expandedDirs.add(fullPath);
        await refreshFiles();
      } catch (err) {
        setStatus(`Error: ${err.message}`, "error");
      }
    }},
  ]);
  setTimeout(() => document.getElementById("inp-newfolder")?.focus(), 50);
}

// ══════════════════════════════════════════
// Project List (multi-project)
// ══════════════════════════════════════════
// Per-project compile status. localStorage keeps this client-local: another
// browser or device does not see it until the backend exposes a status field.
const COMPILE_STATUS_KEY = "tinyleaf-compile-status:";

function getCompileStatus(projectName) {
  try {
    return JSON.parse(localStorage.getItem(COMPILE_STATUS_KEY + projectName) || "null");
  } catch {
    return null;
  }
}

function setCompileStatus(projectName, status, elapsed = null) {
  if (!projectName) return;
  try {
    localStorage.setItem(
      COMPILE_STATUS_KEY + projectName,
      JSON.stringify({ status, at: Date.now(), elapsed })
    );
  } catch { /* storage full or blocked */ }
}

/** Show the stored compile result for a project, or hide the toolbar badge. */
function restoreCompileBadge(projectName) {
  const badge = document.getElementById("compile-badge");
  if (!badge) return;
  badge.hidden = true;
  badge.textContent = "";
  badge.className = "compile-badge";
  badge.title = "";
  badge.removeAttribute("aria-label");
  const state = getCompileStatus(projectName);
  if (!state) return;
  const ok = state.status === "success";
  const cancelled = state.status === "cancelled";
  const label = ok ? t("compile_success") : cancelled ? t("compile_cancelled") : t("compile_failed");
  const elapsedText = state.elapsed != null ? formatCompileElapsed(state.elapsed) : "";
  badge.hidden = false;
  badge.className = "compile-badge " + (ok ? "success" : cancelled ? "warning" : "error");
  badge.textContent = `${ok ? "✓" : cancelled ? "—" : "✕"} ${elapsedText}`.trim();
  badge.title = `${label} · ${formatDateTime(state.at)}`;
  badge.setAttribute("aria-label", badge.title);
}

function formatProjectCount(count) {
  const locale = currentLang === "zh" ? "zh-CN" : "en";
  const category = new Intl.PluralRules(locale).select(count);
  const template = t(`project_count_${category}`) === `project_count_${category}`
    ? t("project_count_other")
    : t(`project_count_${category}`);
  return template.replace("{n}", new Intl.NumberFormat(locale).format(count));
}

function renderProjectEmptyState() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = `<div class="project-empty"><h2>${t("no_projects")}</h2><p>${t("no_projects_hint")}</p><button type="button" class="primary" id="btn-empty-new-project">${t("new_project")}</button></div>`;
  document.getElementById("btn-empty-new-project").onclick = showCreateProjectModal;
}

async function showProjectList() {
  document.getElementById("project-name").disabled = true;
  localStorage.removeItem("tinyleaf-project");
  clearTimeout(_deepLinkTimer);
  clearDeepLink();
  // Drop the previous project's file list so Ctrl+P cannot offer stale files.
  S.files = [];
  S.fileTree = [];
  document.getElementById("app").classList.add("project-list-mode");
  document.getElementById("project-list-view").style.display = "block";
  document.getElementById("editor-view").style.display = "none";
  document.getElementById("toolbar-project").style.display = "none";
  document.getElementById("toolbar-project-name").style.display = "none";
  document.getElementById("btn-sidebar-status-toggle").style.display = "none";
  document.getElementById("layout-switcher").style.display = "none";

  const projects = await api("GET", "/api/projects");
  document.getElementById("project-summary").textContent = formatProjectCount(projects.length);
  document.getElementById("project-search-empty").hidden = true;
  // Sort by the persisted mode: last opened (default) or name.
  S.projectSort = localStorage.getItem("tinyleaf-project-sort") || "last_opened";
  const sortSelect = document.getElementById("project-sort");
  if (sortSelect) sortSelect.value = S.projectSort;
  projects.sort((a, b) => {
    if (S.projectSort === "name") return a.name.localeCompare(b.name);
    const ta = a.last_opened || "";
    const tb = b.last_opened || "";
    if (tb !== ta) return tb.localeCompare(ta);
    return a.name.localeCompare(b.name);
  });
  const grid = document.getElementById("project-grid");
  grid.innerHTML = "";
  if (projects.length === 0) {
    renderProjectEmptyState();
  }

  for (const p of projects) {
    const card = document.createElement("article");
    card.className = "project-card" + (p.exists === false ? " stale" : "");
    card.dataset.testid = "project-card";
    card.dataset.project = p.name;
    card.setAttribute("aria-label", `${p.name} — ${p.path || ""}`);
    const timeStr = p.last_opened
      ? formatDateTime(p.last_opened)
      : (p.added_at ? formatDateTime(p.added_at) : "");
    const gitBadge = p.git ? `<span class="git-badge" title="${t("git_repo")}"><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg><span>${t("shortcut_git")}</span></span>` : "";
    const compileState = getCompileStatus(p.name);
    const compileStatusText = compileState
      ? `${t(compileState.status === "success" ? "compile_success" : "compile_failed")} · ${formatDateTime(compileState.at)}`
      : "";
    const compileBadge = compileState
      ? `<span class="compile-card-badge ${compileState.status === "success" ? "success" : "error"}" data-testid="project-compile-badge" title="${escapeHtml(compileStatusText)}" aria-label="${escapeHtml(compileStatusText)}">${compileState.status === "success" ? "✓" : "✕"}</span>`
      : "";
    card.innerHTML = `<button type="button" class="project-card-open" data-testid="project-open" aria-label="${escapeHtml(`${t("open")} ${p.name}`)}" ${p.exists === false ? "disabled" : ""}></button>`
      + `<div class="project-card-content"><h3><button type="button" class="project-title-edit" title="${t("rename_project_title")}" aria-label="${escapeHtml(`${t("rename_project")}: ${p.name}`)}" data-testid="project-rename"><span class="project-title-text" dir="auto">${escapeHtml(p.name)}</span><svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg></button>${gitBadge}${compileBadge}</h3>`
      + `<div class="project-path" dir="ltr" title="${escapeHtml(p.path || "")}">${escapeHtml(p.path || "")}</div>`
      + `<div class="project-time" data-testid="project-time">${escapeHtml(timeStr)}</div></div>`
      + `<button type="button" class="remove-btn" title="${t("remove_project")}" aria-label="${escapeHtml(`${t("remove_project")}: ${p.name}`)}" data-testid="project-remove"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
    card.querySelector(".project-title-edit").onclick = () => showRenameProjectModal(p.name);
    card.querySelector(".remove-btn").onclick = () => showRemoveProjectModal(p.name);
    card.querySelector(".project-card-open").onclick = () => {
      if (p.exists !== false) openProject(p.name);
    };
    grid.appendChild(card);
  }

  // Restore view mode
  applyViewMode(localStorage.getItem("tinyleaf-view-mode") || "grid");

  // Clear search
  const searchInput = document.getElementById("project-search");
  if (searchInput) searchInput.value = "";
}

function applyViewMode(mode) {
  const grid = document.getElementById("project-grid");
  if (mode === "list") {
    grid.classList.add("list-view");
  } else {
    grid.classList.remove("list-view");
  }
  document.getElementById("btn-view-grid").classList.toggle("active", mode !== "list");
  document.getElementById("btn-view-list").classList.toggle("active", mode === "list");
  localStorage.setItem("tinyleaf-view-mode", mode);
}

document.getElementById("btn-view-grid").onclick = () => applyViewMode("grid");
document.getElementById("btn-view-list").onclick = () => applyViewMode("list");
const projectSortSelect = document.getElementById("project-sort");
if (projectSortSelect) {
  projectSortSelect.onchange = (e) => {
    localStorage.setItem("tinyleaf-project-sort", e.target.value);
    closeOverflowMenus();
    showProjectList();
  };
}
document.getElementById("btn-open-folder").onclick = showOpenFolderModal;
document.getElementById("btn-new-project").onclick = showCreateProjectModal;
document.getElementById("project-search").oninput = (e) => {
  const q = e.target.value.toLowerCase();
  let visible = 0;
  document.querySelectorAll("#project-grid .project-card:not(.create-new)").forEach(card => {
    const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const path = card.querySelector(".project-path")?.textContent.toLowerCase() || "";
    const show = name.includes(q) || path.includes(q);
    card.style.display = show ? "" : "none";
    if (show) visible += 1;
  });
  document.getElementById("project-search-empty").hidden = visible > 0;
};

function showCreateProjectModal() {
  showModal(t("new_project_title"),
    `<div class="dir-browser" id="create-dir-browser"></div>`
    + `<label style="font-size:12px;color:var(--text-dim);margin-bottom:4px;display:block">${t("project_name")}</label>`
    + `<input type="text" id="inp-project-name" placeholder="${t("project_name")}">`,
    [
      { label: t("cancel"), action: closeModal },
      { label: t("create"), primary: true, action: async () => {
        const name = document.getElementById("inp-project-name").value.trim();
        const parentPath = getDirBrowserPath("create-dir-browser");
        if (!name || !parentPath) return;
        const fullPath = parentPath === "/" ? "/" + name : parentPath + "/" + name;
        await api("POST", "/api/projects", { name, path: fullPath });
        closeModal();
        showProjectList();
      }},
    ]);
  loadDirBrowser("create-dir-browser");
  setTimeout(() => document.getElementById("inp-project-name")?.focus(), 50);
}

async function openFolderAsProject(path, name) {
  if (!path) return;
  try {
    await api("POST", "/api/projects/register", { path, name: name || path.replace(/\/+$/, "").split("/").pop() });
    closeModal();
    showProjectList();
  } catch (err) {
    setDirError("open-dir-browser", err.message);
    setStatus(`Error: ${err.message}`, "error");
  }
}

function showOpenFolderModal() {
  showModal(t("open_folder_title"),
    `<div class="dir-browser" id="open-dir-browser"></div>`
    + `<label style="font-size:12px;color:var(--text-dim);margin-bottom:4px;display:block">${t("project_name")}</label>`
    + `<input type="text" id="inp-folder-name" style="margin-bottom:0">`,
    [
      { label: t("cancel"), action: closeModal },
      { label: t("select_this_folder"), primary: true, action: () =>
        openFolderAsProject(getDirBrowserPath("open-dir-browser"), document.getElementById("inp-folder-name").value.trim()) },
    ]);
  loadDirBrowser("open-dir-browser", undefined, (full) => openFolderAsProject(full));
}

function migrateProjectStorage(oldName, newName) {
  const moves = [
    [`tinyleaf-tabs-${oldName}`, `tinyleaf-tabs-${newName}`],
    [`${COMPILE_STATUS_KEY}${oldName}`, `${COMPILE_STATUS_KEY}${newName}`],
  ];
  for (const [oldKey, newKey] of moves) {
    const value = localStorage.getItem(oldKey);
    if (value !== null) localStorage.setItem(newKey, value);
    localStorage.removeItem(oldKey);
  }
  if (localStorage.getItem("tinyleaf-project") === oldName) {
    localStorage.setItem("tinyleaf-project", newName);
  }
  QO.projects = QO.projects.map((project) =>
    project.name === oldName ? { ...project, name: newName } : project,
  );
}

function showRenameProjectModal(name, { stayInProject = false } = {}) {
  const preferredFile = S.currentFile;
  const preferredMainFile = S.mainFile;
  showModal(t("rename_project_title"),
    `<input type="text" id="inp-rename-project" placeholder="${t("project_name")}" autofocus>`,
    [
      { label: t("cancel"), action: closeModal },
      { label: t("rename"), primary: true, action: async () => {
        const newName = document.getElementById("inp-rename-project").value.trim();
        if (!newName || newName === name) { closeModal(); return; }
        const saveButton = document.querySelector("#modal-actions .primary");
        saveButton.disabled = true;
        if (stayInProject) {
          try {
            await flushDirtyTabs();
          } catch (e) {
            setStatus(e.message, "error");
            saveButton.disabled = false;
            return;
          }
        }
        try {
          await api("POST", `/api/projects/${enc(name)}/rename-project`, { new_name: newName });
        } catch (e) {
          setStatus(e.message || t("rename_failed"), "error");
          saveButton.disabled = false;
          return;
        }
        closeModal();
        setStatus(`${t("renamed")}: ${newName}`, "success");
        migrateProjectStorage(name, newName);
        if (!stayInProject) {
          showProjectList();
          return;
        }
        try {
          await openProject(newName, { flush: false, preferredFile, preferredMainFile });
        } catch (e) {
          setStatus(e.message, "error");
        }
      }},
    ]);
  setTimeout(() => {
    const inp = document.getElementById("inp-rename-project");
    if (inp) { inp.value = name; inp.focus(); inp.select(); }
  }, 50);
}

function showRemoveProjectModal(name) {
  const msg = t("remove_project_confirm").replace("{name}", name);
  showModal(t("remove_project_title"),
    `<p style="margin-bottom:14px">${escapeHtml(msg)}</p>`
    + `<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer">`
    + `<input type="checkbox" id="chk-delete-files"> ${t("delete_files_too")}</label>`,
    [
      { label: t("cancel"), action: closeModal },
      { label: t("remove"), primary: true, action: async () => {
        const deleteFiles = document.getElementById("chk-delete-files").checked;
        await api("DELETE", `/api/projects/${enc(name)}`, { delete_files: deleteFiles });
        closeModal();
        showProjectList();
      }},
    ]);
}

// ── Directory Browser ──
// Per-container state: { path, dirs, roots, showHidden, query, searchSeq }.
const dirBrowsers = {};

function readDirHiddenPref() {
  try { return localStorage.getItem("tinyleaf-dir-hidden") === "1"; } catch (_) { return false; }
}

function getDirBrowserPath(containerId) {
  return dirBrowsers[containerId]?.path || "";
}

function joinDirPath(base, name) {
  return base === "/" ? "/" + name : base.replace(/\/+$/, "") + "/" + name;
}

async function loadDirBrowser(containerId, startPath, onPick) {
  const st = dirBrowsers[containerId] = {
    path: "", dirs: [], roots: [], query: "", searchSeq: 0, onPick,
    showHidden: readDirHiddenPref(),
  };
  const c = document.getElementById(containerId);
  c.innerHTML = `
    <div class="dir-toolbar">
      <button class="icon-btn dir-up" title="${escapeHtml(t("dir_up"))}"><svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg></button>
      <button class="icon-btn dir-home" title="${escapeHtml(t("dir_home"))}"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg></button>
      <input type="text" class="dir-path-input" spellcheck="false" placeholder="${escapeHtml(t("dir_path_placeholder"))}">
      <label class="dir-hidden-toggle"><input type="checkbox" ${st.showHidden ? "checked" : ""}> ${escapeHtml(t("dir_show_hidden"))}</label>
    </div>
    <div class="dir-crumbs"></div>
    <input type="text" class="dir-search" spellcheck="false" placeholder="${escapeHtml(t("dir_search_placeholder"))}">
    <div class="dir-error" hidden></div>
    <div class="dir-list"></div>`;
  const pathInput = c.querySelector(".dir-path-input");
  pathInput.onkeydown = (e) => {
    if (e.key === "Enter") { e.preventDefault(); navigateDir(containerId, pathInput.value.trim()); }
    else if (e.key === "Escape") { e.stopPropagation(); pathInput.value = st.path; }
  };
  c.querySelector(".dir-up").onclick = () => navigateDir(containerId, dirParent(st.path));
  c.querySelector(".dir-home").onclick = () => navigateDir(containerId, "~");
  c.querySelector(".dir-hidden-toggle input").onchange = (e) => {
    st.showHidden = e.target.checked;
    try { localStorage.setItem("tinyleaf-dir-hidden", st.showHidden ? "1" : "0"); } catch (_) { /* storage blocked */ }
    navigateDir(containerId, st.path);
  };
  const search = c.querySelector(".dir-search");
  let timer = null;
  search.oninput = () => {
    st.query = search.value.trim();
    clearTimeout(timer);
    timer = setTimeout(() => runDirSearch(containerId), 250);
    renderDirList(containerId);
  };
  search.onkeydown = (e) => {
    if (e.key === "Escape" && search.value) { e.stopPropagation(); search.value = ""; search.oninput(); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const first = c.querySelector(".dir-list .dir-item:not(.parent-dir):not(.dir-note)");
      if (first) first.click();
    }
  };
  await navigateDir(containerId, startPath || "~");
}

function setDirError(containerId, msg) {
  const el = document.getElementById(containerId)?.querySelector(".dir-error");
  if (!el) return;
  el.textContent = msg || "";
  el.hidden = !msg;
}

function dirParent(path) {
  return path.replace(/\/[^/]+\/?$/, "") || "/";
}

async function navigateDir(containerId, path) {
  const st = dirBrowsers[containerId];
  if (!st || !path) return;
  const c = document.getElementById(containerId);
  setDirError(containerId, "");
  const navSeq = st.navSeq = (st.navSeq || 0) + 1;
  try {
    const q = `path=${encodeURIComponent(path)}&show_hidden=${st.showHidden ? 1 : 0}`;
    const data = await api("GET", `/api/fs/browse?${q}`);
    if (navSeq !== st.navSeq) return; // a newer navigation superseded this one
    st.path = data.path;
    st.dirs = data.dirs;
    st.roots = data.roots || [];
    st.query = "";
    st.searchSeq++;
    st.results = null;
    const search = c.querySelector(".dir-search");
    if (search) search.value = "";
    c.querySelector(".dir-path-input").value = st.path;
    renderDirCrumbs(containerId);
    renderDirList(containerId);
    // Auto-fill project name from path basename (Open Folder modal only)
    const nameInput = document.getElementById("inp-folder-name");
    if (nameInput) nameInput.value = st.path.replace(/\/+$/, "").split("/").pop() || "";
  } catch (err) {
    if (navSeq !== st.navSeq) return;
    setDirError(containerId, err.message);
    const input = c.querySelector(".dir-path-input");
    if (input) input.value = st.path;
  }
}

function renderDirCrumbs(containerId) {
  const st = dirBrowsers[containerId];
  const box = document.getElementById(containerId).querySelector(".dir-crumbs");
  box.innerHTML = "";
  const parts = st.path.split("/").filter(Boolean);
  const addCrumb = (label, target) => {
    const b = document.createElement("button");
    b.className = "dir-crumb";
    b.textContent = label;
    b.onclick = () => navigateDir(containerId, target);
    box.appendChild(b);
  };
  addCrumb("/", "/");
  let acc = "";
  for (const part of parts) {
    acc += "/" + part;
    const sep = document.createElement("span");
    sep.textContent = "›";
    box.appendChild(sep);
    addCrumb(part, acc);
  }
  box.scrollLeft = box.scrollWidth;
}

async function runDirSearch(containerId) {
  const st = dirBrowsers[containerId];
  if (!st) return;
  const seq = ++st.searchSeq;
  if (!st.query) { st.results = null; renderDirList(containerId); return; }
  st.results = { loading: true, items: [], truncated: false };
  renderDirList(containerId);
  try {
    const q = `path=${encodeURIComponent(st.path)}&q=${encodeURIComponent(st.query)}&show_hidden=${st.showHidden ? 1 : 0}`;
    const data = await api("GET", `/api/fs/search?${q}`);
    if (seq !== st.searchSeq) return; // a newer query or navigation superseded this one
    st.results = { loading: false, items: data.results, truncated: data.truncated };
  } catch (err) {
    if (seq !== st.searchSeq) return;
    st.results = { loading: false, items: [], truncated: false };
    setStatus(`Error: ${err.message}`, "error");
  }
  renderDirList(containerId);
}

function dirItem(containerId, label, svgInner, fullPath) {
  const st = dirBrowsers[containerId];
  const item = document.createElement("div");
  item.className = "dir-item" + (fullPath ? "" : " parent-dir");
  item.innerHTML = `<svg viewBox="0 0 24 24">${svgInner}</svg><span class="dir-name"></span>`;
  const nameEl = item.querySelector(".dir-name");
  nameEl.textContent = label;
  const target = fullPath || dirParent(st.path);
  item.title = target;
  item.onclick = () => navigateDir(containerId, target);
  if (fullPath && st.onPick) {
    const btn = document.createElement("button");
    btn.className = "sm dir-pick";
    btn.textContent = t("open_as_project");
    btn.onclick = (e) => { e.stopPropagation(); st.onPick(fullPath); };
    item.appendChild(btn);
  }
  return item;
}

const DIR_ICON_FOLDER = '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>';

function renderDirList(containerId) {
  const st = dirBrowsers[containerId];
  const list = document.getElementById(containerId).querySelector(".dir-list");
  list.innerHTML = "";
  const note = (text) => {
    const n = document.createElement("div");
    n.className = "dir-item dir-note";
    n.textContent = text;
    list.appendChild(n);
  };

  if (st.query) {
    // Instant filter of the current directory, then deep matches below it.
    const q = st.query.toLowerCase();
    const shown = new Set();
    for (const d of st.dirs) {
      if (q.includes("/") || !d.toLowerCase().includes(q)) continue;
      const full = joinDirPath(st.path, d);
      shown.add(full);
      list.appendChild(dirItem(containerId, d, DIR_ICON_FOLDER, full));
    }
    const res = st.results;
    if (res && !res.loading) {
      const prefix = st.path.replace(/\/+$/, "") + "/";
      for (const full of res.items) {
        if (shown.has(full)) continue;
        const rel = full.startsWith(prefix) ? full.slice(prefix.length) : full;
        list.appendChild(dirItem(containerId, rel, DIR_ICON_FOLDER, full));
        shown.add(full);
      }
    }
    if (res?.loading) note(t("dir_searching"));
    else if (!shown.size) note(t("dir_no_match"));
    else if (res?.truncated) note(t("dir_results_truncated"));
    return;
  }

  if (st.path !== "/") {
    list.appendChild(dirItem(containerId, "..", '<polyline points="15 18 9 12 15 6"/>', null));
  }
  for (const d of st.dirs) {
    const full = joinDirPath(st.path, d);
    list.appendChild(dirItem(containerId, d, DIR_ICON_FOLDER, full));
  }
  if (!st.dirs.length) note(t("dir_empty"));
}

// ══════════════════════════════════════════
// Open Project
// ══════════════════════════════════════════
async function openProject(name, { flush = true, preferredFile = null, preferredMainFile = null } = {}) {
  if (document.getElementById("diff-pane").classList.contains("open")) closeDiffPane();
  else {
    _diffRequestSequence += 1;
    if (_diffAbortController) _diffAbortController.abort();
  }
  // About to close every tab: save any dirty ones first, whether this is a
  // project switch or a reopen of the same project from the list.
  if (flush && S.projectName) {
    try {
      await flushDirtyTabs();
    } catch (err) {
      setStatus(err.message, "error");
      return false;
    }
  }
  // Clear any tabs from a previous project before switching
  if (S.tabs.length) closeAllTabs();
  S.modified.clear();
  S.projectName = name;
  localStorage.setItem("tinyleaf-project", name);
  const projectTitle = document.getElementById("project-name");
  projectTitle.textContent = name;
  projectTitle.disabled = S.mode !== "multi";
  projectTitle.setAttribute("aria-label", `${t("rename_project")}: ${name}`);
  restoreCompileBadge(name);
  document.getElementById("app").classList.remove("project-list-mode");
  document.getElementById("project-list-view").style.display = "none";
  document.getElementById("editor-view").style.display = "flex";
  document.getElementById("toolbar-project").style.display = "flex";
  document.getElementById("toolbar-project-name").style.display = "flex";
  setSidebarCollapsed(document.getElementById("sidebar").classList.contains("collapsed"));
  document.getElementById("layout-switcher").style.display = "";

  // Clear previous project state and stop all PDF work.
  closePdfSearch();
  releasePdf();
  const pdfContainer = document.getElementById("pdf-container");
  pdfContainer.innerHTML = `<div class="pdf-placeholder" data-i18n="compile_to_preview">${t("compile_to_preview")}</div>`;
  setPdfStatus(t("no_pdf"));

  const configPromise = api("GET", `/api/projects/${enc(name)}/config`);
  const filesPromise = refreshFiles(false);
  const [config] = await Promise.all([configPromise, filesPromise]);
  document.getElementById("engine-select").value = config.engine || "latexmk";

  // Sync auto-compile toggle with project config
  S.autoCompile = config.auto_compile !== false; // default true
  document.getElementById("auto-compile-toggle").checked = S.autoCompile;

  // Sync docker toggle with project config
  if ("use_docker" in config) {
    S.useDocker = config.use_docker;
    document.getElementById("docker-toggle").checked = S.useDocker;
    syncDockerRows();
  }
  if (config.docker_image) {
    S.dockerImage = config.docker_image;
    const imageSelect = document.getElementById("docker-image-select");
    if (![...imageSelect.options].some((option) => option.value === S.dockerImage)) {
      addOption(imageSelect, S.dockerImage, `${S.dockerImage} (custom)`);
    }
    imageSelect.value = S.dockerImage;
  }

  // Populate main file selector, preferring the current file across a
  // worktree switch when that relative path still exists.
  S.mainFile = preferredMainFile && S.files.includes(preferredMainFile)
    ? preferredMainFile
    : (config.main_file || _detectMainFile());
  _populateMainFileSelect();

  // Restore tab labels immediately, but create only the active editor. Other
  // tabs fetch content and allocate a CodeMirror view when first selected.
  const persisted = loadPersistedTabs();
  const validTabs = persisted.tabs.filter((p) => S.files.includes(p));
  if (preferredFile && S.files.includes(preferredFile)) {
    S.tabs = [preferredFile, ...validTabs.filter((path) => path !== preferredFile)];
    await openFile(preferredFile);
  } else if (validTabs.length > 0) {
    S.tabs = [...validTabs];
    const desiredActive = persisted.active && validTabs.includes(persisted.active)
      ? persisted.active : validTabs[validTabs.length - 1];
    await openFile(desiredActive);
  } else if (S.files.includes(S.mainFile)) {
    await openFile(S.mainFile);
  } else if (S.files.length > 0) {
    await openFile(S.files[0]);
  }

  fetchProjectSymbols();
  refreshGit();
  if (document.getElementById("git-versions-panel").style.display !== "none") {
    refreshWorktrees();
  }

  // Git and existing PDF preview are deferred until the editor is usable.
  const pdfName = S.mainFile.replace(/\.tex$/, ".pdf");
  const pdfUrl = `/api/projects/${enc(name)}/output/${enc(pdfName)}`;
  const pdfPaneVisible = !document.getElementById("pdf-pane").classList.contains("collapsed")
    && (!MOBILE_QUERY.matches || S.mobilePane === "pdf");
  if (pdfPaneVisible) {
    fetch(pdfUrl).then((r) => {
      if (r.ok) return loadPDF(pdfUrl);
    }).catch(() => {});
  } else {
    S.pdfUrl = pdfUrl;
  }

  // Show shortcuts panel on first visit
  if (!localStorage.getItem("tinyleaf-shortcuts-seen")) {
    localStorage.setItem("tinyleaf-shortcuts-seen", "1");
    showShortcutsPopup();
  }
  return true;
}

// ══════════════════════════════════════════
// File Tree
// ══════════════════════════════════════════
async function refreshFiles(syncMainFile = true) {
  S.fileTree = await api("GET", `/api/projects/${enc(S.projectName)}/files`);
  // Flatten for quick lookups
  S.files = [];
  function collect(nodes) {
    for (const n of nodes) {
      if (n.type === "file") S.files.push(n.path);
      else if (n.children) collect(n.children);
    }
  }
  collect(S.fileTree);
  S.artifactCount = countArtifacts(S.fileTree);
  renderFileTree();
  if (syncMainFile) _populateMainFileSelect();
  updateArtifactToggle();
}

function _detectMainFile() {
  const texFiles = S.files.filter((f) => f.endsWith(".tex"));
  if (texFiles.includes("main.tex")) return "main.tex";
  // Prefer root-level .tex files with \documentclass (server already detects this)
  const rootTex = texFiles.filter((f) => !f.includes("/"));
  if (rootTex.length > 0) return rootTex[0];
  return texFiles[0] || "main.tex";
}

/** Return the checkout/worktree root used to group a compile target. */
function compileTargetGroup(filePath) {
  const parts = filePath.split("/");
  const worktreeIndex = parts.findIndex((part) => part === "worktrees" || part === ".worktrees");
  if (worktreeIndex >= 0 && parts.length > worktreeIndex + 2) {
    return parts.slice(0, worktreeIndex + 2).join("/");
  }
  return parts.length > 1 ? parts[0] : "";
}

function _populateMainFileSelect() {
  const sel = document.getElementById("main-file-select");
  const texFiles = S.files.filter((f) => f.endsWith(".tex"));
  const groups = new Map();
  for (const file of texFiles) {
    const group = compileTargetGroup(file);
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(file);
  }

  sel.replaceChildren();
  const collator = new Intl.Collator(currentLang === "zh" ? "zh-CN" : "en", { numeric: true });
  const sortedGroups = [...groups.entries()].sort(([a], [b]) => {
    if (!a) return -1;
    if (!b) return 1;
    return collator.compare(a, b);
  });
  for (const [group, files] of sortedGroups) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group || t("project_root");
    optgroup.dir = "ltr";
    files.sort(collator.compare);
    for (const file of files) {
      const option = addOption(optgroup, file, file);
      option.title = file;
    }
    sel.appendChild(optgroup);
  }
  if (texFiles.includes(S.mainFile)) {
    sel.value = S.mainFile;
  } else if (texFiles.length > 0) {
    S.mainFile = texFiles[0];
    sel.value = S.mainFile;
  }
}

// Track which dirs are expanded (persisted to localStorage)
const expandedDirs = new Set(
  JSON.parse(localStorage.getItem("tinyleaf-expanded-dirs") || "[]")
);
function saveExpandedDirs() {
  localStorage.setItem("tinyleaf-expanded-dirs", JSON.stringify([...expandedDirs]));
}

/**
 * Return the file tree without build artifacts, dropping directories that
 * become empty. Used while the "Show build artifacts" toggle is off.
 */
function _visibleFileTree(nodes) {
  const visible = [];
  for (const node of nodes || []) {
    if (node.type === "file") {
      if (!isArtifact(node.name)) visible.push(node);
    } else if (node.type === "dir") {
      const children = _visibleFileTree(node.children || []);
      if (children.length > 0) visible.push({ ...node, children });
    } else {
      visible.push(node);
    }
  }
  return visible;
}

function renderFileTree(searchFilter = "") {
  const container = document.getElementById("file-tree");
  container.innerHTML = "";
  const nodes = S.showArtifacts ? (S.fileTree || []) : _visibleFileTree(S.fileTree || []);
  if (searchFilter) {
    renderFilteredFiles(searchFilter, container);
  } else {
    renderTreeNodes(nodes, container, 0);
  }
}

/** Sync the artifact toggle's pressed state, label, and count badge. */
function updateArtifactToggle() {
  const btn = document.getElementById("btn-artifact-toggle");
  const count = document.getElementById("artifact-count");
  if (!btn) return;
  const on = S.showArtifacts;
  btn.classList.toggle("active", on);
  btn.setAttribute("aria-pressed", on ? "true" : "false");
  const label = t(on ? "hide_artifacts" : "show_artifacts");
  btn.title = label;
  btn.setAttribute("aria-label", label);
  if (count) {
    count.textContent = S.artifactCount ? String(S.artifactCount) : "";
    count.hidden = !S.artifactCount;
  }
  btn.hidden = S.artifactCount === 0 && !on;
}

function toggleArtifacts() {
  S.showArtifacts = !S.showArtifacts;
  localStorage.setItem("tinyleaf-show-artifacts", S.showArtifacts ? "1" : "0");
  renderFileTree(document.getElementById("file-search-input")?.value || "");
  updateArtifactToggle();
}

function renderFilteredFiles(query, parent) {
  for (const filePath of S.files) {
    if (!filePath.toLowerCase().includes(query)) continue;
    const name = filePath.split("/").pop();
    if (!S.showArtifacts && isArtifact(name)) continue;
    const div = document.createElement("button");
    div.type = "button";
    div.className = "file-item" + (filePath === S.currentFile ? " active" : "") +
      (isArtifact(name) ? " artifact" : "");
    if (filePath === S.currentFile) div.setAttribute("aria-current", "page");
    const label = document.createElement("span");
    label.className = "file-label";
    label.dir = "ltr";
    label.textContent = filePath;
    div.appendChild(label);
    div.title = filePath;
    div.onclick = () => openFile(filePath);
    parent.appendChild(div);
  }
}

function renderTreeNodes(nodes, parent, depth) {
  for (const node of nodes) {
    if (node.name === ".tinyleaf.json") continue;

    if (node.type === "dir") {
      const dirEl = document.createElement("div");
      dirEl.className = "tree-dir";

      const header = document.createElement("button");
      header.type = "button";
      header.className = "tree-dir-header";
      header.dataset.path = node.path;
      header.style.paddingInlineStart = (8 + depth * 16) + "px";

      const isOpen = expandedDirs.has(node.path);
      header.setAttribute("aria-expanded", isOpen ? "true" : "false");
      header.innerHTML = `<span class="arrow ${isOpen ? "open" : ""}" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span><span class="tree-label" dir="auto">${escapeHtml(node.name)}</span>`;
      header.onclick = () => {
        if (expandedDirs.has(node.path)) expandedDirs.delete(node.path);
        else expandedDirs.add(node.path);
        saveExpandedDirs();
        renderFileTree();
        document.querySelector(`#file-tree .tree-dir-header[data-path="${CSS.escape(node.path)}"]`)
          ?.focus({ preventScroll: true });
      };
      header.oncontextmenu = (e) => fileContextMenu(e, node);
      dirEl.appendChild(header);

      const childrenEl = document.createElement("div");
      childrenEl.className = "tree-dir-children" + (isOpen ? " open" : "");
      renderTreeNodes(node.children || [], childrenEl, depth + 1);
      dirEl.appendChild(childrenEl);

      parent.appendChild(dirEl);
    } else {
      const div = document.createElement("button");
      div.type = "button";
      div.className = "file-item" +
        (node.path === S.currentFile ? " active" : "") +
        (S.modified.has(node.path) ? " modified" : "") +
        (isArtifact(node.name) ? " artifact" : "");
      if (node.path === S.currentFile) div.setAttribute("aria-current", "page");
      div.style.paddingInlineStart = (26 + depth * 16) + "px";
      const label = document.createElement("span");
      label.className = "file-label";
      label.dir = "ltr";
      label.textContent = node.name;
      div.appendChild(label);
      div.title = node.path;
      div.onclick = () => openFile(node.path);
      div.oncontextmenu = (e) => fileContextMenu(e, node);
      parent.appendChild(div);
    }
  }
}

function locateInTree() {
  if (!S.currentFile) return;
  // Expand all parent directories of the current file
  const parts = S.currentFile.split("/");
  for (let i = 1; i < parts.length; i++) {
    expandedDirs.add(parts.slice(0, i).join("/"));
  }
  saveExpandedDirs();
  renderFileTree();
  // Scroll the active item into view after DOM update
  setTimeout(() => {
    const active = document.querySelector("#file-tree .file-item.active");
    if (active) {
      active.scrollIntoView({ block: "center", behavior: "smooth" });
      // Brief flash effect
      active.style.outline = "2px solid var(--accent)";
      setTimeout(() => { active.style.outline = ""; }, 1000);
    }
  }, 50);
}

// ══════════════════════════════════════════
// Editor + Tab Manager
// ══════════════════════════════════════════

// Render the tab bar from S.tabs / S.activeTab. Tabs are clickable;
// each has a dirty marker (•) when modified and a close X.
function renderTabs() {
  const bar = document.getElementById("editor-tabs");
  if (!bar) return;
  bar.innerHTML = "";
  for (const path of S.tabs) {
    const tab = document.createElement("div");
    const isActive = path === S.activeTab;
    const isDirty = S.modified.has(path);
    tab.className = "editor-tab" + (isActive ? " active" : "") + (isDirty ? " dirty" : "");
    tab.dataset.path = path;
    tab.title = path;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", isActive ? "true" : "false");

    const label = document.createElement("span");
    label.className = "editor-tab-label";
    label.textContent = path.split("/").pop();
    tab.appendChild(label);

    if (isDirty) {
      const dot = document.createElement("span");
      dot.className = "editor-tab-dirty";
      dot.textContent = "•";
      dot.setAttribute("aria-label", "unsaved");
      tab.appendChild(dot);
    }

    const close = document.createElement("span");
    close.className = "editor-tab-close";
    close.textContent = "×";
    close.title = t("close_tab");
    close.onclick = (e) => { e.stopPropagation(); closeTab(path); };
    tab.appendChild(close);

    tab.onclick = () => switchTab(path);
    tab.onmousedown = (e) => {
      // Middle-click closes
      if (e.button === 1) { e.preventDefault(); closeTab(path); }
    };
    bar.appendChild(tab);
  }
}

// Persist open tabs + active tab per project (drop on project close).
function persistTabs() {
  if (!S.projectName) return;
  const key = `tinyleaf-tabs-${S.projectName}`;
  try {
    localStorage.setItem(key, JSON.stringify({ tabs: S.tabs, active: S.activeTab }));
  } catch {}
}

// Read persisted tabs for a project; returns {tabs:[], active:null} on miss.
function loadPersistedTabs() {
  if (!S.projectName) return { tabs: [], active: null };
  const key = `tinyleaf-tabs-${S.projectName}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { tabs: [], active: null };
    const obj = JSON.parse(raw);
    return {
      tabs: Array.isArray(obj.tabs) ? obj.tabs : [],
      active: typeof obj.active === "string" ? obj.active : null,
    };
  } catch {
    return { tabs: [], active: null };
  }
}

// Switch the visible editor pane to `path`. No-op if path is not an open tab.
function switchTab(path) {
  if (!path || !S.tabs.includes(path)) return;
  if (!S.editors.has(path)) {
    openFile(path).catch((err) => setStatus(`${t("load_error")}: ${err.message}`, "error"));
    return;
  }
  S.activeTab = path;
  // Show only the matching pane
  document.querySelectorAll(".editor-tab-pane").forEach((p) => {
    p.classList.toggle("active", p.dataset.path === path);
  });
  // Breadcrumb + close button
  const breadcrumb = document.getElementById("breadcrumb-path");
  if (breadcrumb) {
    breadcrumb.textContent = path;
    breadcrumb.title = path;
  }
  const btnClose = document.getElementById("btn-close-file");
  if (btnClose) btnClose.style.display = "";
  document.getElementById("reload-bar")?.remove();
  // Focus the new view
  const entry = S.editors.get(path);
  if (entry && entry.view) {
    try { entry.view.focus(); entry.view.requestMeasure(); } catch {}
  }
  renderTabs();
  renderFileTree();
  // Refresh outline if visible (active file changed)
  const outlineEl = document.getElementById("sidebar-outline");
  if (outlineEl && outlineEl.style.display !== "none") renderOutline();
  persistTabs();
  scheduleDeepLinkUpdate();
}

// Close a tab. If dirty, prompt to save; aborts on cancel.
async function closeTab(path) {
  if (!path || !S.tabs.includes(path)) return;
  if (S.modified.has(path)) {
    const msg = (t("tab_unsaved_confirm") || "\"{name}\" has unsaved changes. Close anyway?")
      .replace("{name}", path.split("/").pop());
    if (!confirm(msg)) return;
    // Persist before discarding the view so user's work isn't silently lost
    try {
      const entry = S.editors.get(path);
      if (entry && entry.view) {
        const content = entry.view.state.doc.toString();
        await api("PUT", `/api/projects/${enc(S.projectName)}/files/${enc(path)}`, { content });
      }
    } catch {}
    S.modified.delete(path);
  }
  // Destroy view + remove pane
  const entry = S.editors.get(path);
  if (entry && entry.view) { try { entry.view.destroy(); } catch {} }
  S.editors.delete(path);
  document.querySelectorAll(`.editor-tab-pane[data-path]`).forEach((p) => {
    if (p.dataset.path === path) p.remove();
  });
  // Update tab list
  const idx = S.tabs.indexOf(path);
  if (idx !== -1) S.tabs.splice(idx, 1);
  // Pick a new active tab
  if (S.activeTab === path) {
    if (S.tabs.length === 0) {
      S.activeTab = null;
      const breadcrumb = document.getElementById("breadcrumb-path");
      if (breadcrumb) { breadcrumb.textContent = "—"; breadcrumb.title = ""; }
      document.getElementById("btn-close-file").style.display = "none";
      document.getElementById("reload-bar")?.remove();
      renderTabs();
      renderFileTree();
      const outlineEl = document.getElementById("sidebar-outline");
      if (outlineEl && outlineEl.style.display !== "none") renderOutline();
    } else {
      const nextIdx = Math.min(idx, S.tabs.length - 1);
      switchTab(S.tabs[nextIdx]);
    }
  } else {
    renderTabs();
    renderFileTree();
  }
  persistTabs();
}

// Cycle through open tabs by `delta` (+1 next, -1 previous). Wraps around.
function cycleTabs(delta) {
  if (S.tabs.length < 2) return;
  const idx = S.tabs.indexOf(S.activeTab);
  if (idx === -1) { switchTab(S.tabs[0]); return; }
  const next = (idx + delta + S.tabs.length) % S.tabs.length;
  switchTab(S.tabs[next]);
}

// Destroy every tab + view. Used on project close / home navigation.
function closeAllTabs() {
  for (const [, entry] of S.editors) {
    if (entry && entry.view) { try { entry.view.destroy(); } catch {} }
  }
  S.editors.clear();
  S.tabs = [];
  S.activeTab = null;
  const container = document.getElementById("editor-container");
  if (container) container.innerHTML = "";
  const bar = document.getElementById("editor-tabs");
  if (bar) bar.innerHTML = "";
  const breadcrumb = document.getElementById("breadcrumb-path");
  if (breadcrumb) { breadcrumb.textContent = "—"; breadcrumb.title = ""; }
  document.getElementById("btn-close-file").style.display = "none";
  document.getElementById("reload-bar")?.remove();
}

// ── LaTeX symbol autocomplete ──

// Fetch \label{} and @cite{} symbols from the project
async function fetchProjectSymbols() {
  if (!S.projectName) return;
  try {
    S.projectSymbols = await api("GET", `/api/projects/${enc(S.projectName)}/symbols`);
  } catch { S.projectSymbols = { labels: [], citations: [] }; }
}

// Debounce wrapper so rapid saves don't spam the endpoint
let _symbolRefreshTimer = null;
function scheduleSymbolRefresh() {
  clearTimeout(_symbolRefreshTimer);
  _symbolRefreshTimer = setTimeout(fetchProjectSymbols, 800);
}

// CodeMirror completion source for \ref{}, \cite{}, etc.
function latexCompletionSource(context) {
  const refBefore = context.matchBefore(
    /\\(?:ref|eqref|autoref|pageref|nameref|cref|Cref)\{[^}]*/
  );
  const citeBefore = context.matchBefore(
    /\\(?:cite|citet|citep|citeauthor|citeyear|nocite|textcite|parencite)\{[^}]*/
  );
  if (!refBefore && !citeBefore) return null;

  const match = refBefore || citeBefore;
  const braceIdx = match.text.indexOf("{");
  const from = match.from + braceIdx + 1;

  if (refBefore) {
    const options = S.projectSymbols.labels.map((l) => ({
      label: l.key,
      detail: `${l.file}:${l.line}`,
      type: "variable",
    }));
    return { from, options };
  } else {
    const options = S.projectSymbols.citations.map((c) => ({
      label: c.key,
      detail: `${c.year ? c.year + " " : ""}${c.title}`.slice(0, 60),
      info: c.author || undefined,
      type: "text",
    }));
    return { from, options };
  }
}

// Open `filePath` as a tab. If already open, just focuses it (no re-fetch).
// PDFs / images / other binaries are routed to preview, not the editor.
async function openFile(filePath) {
  if (!S.projectName) return;
  // PDF files: load in preview panel instead of editor
  if (filePath.endsWith(".pdf")) {
    const url = `/api/projects/${enc(S.projectName)}/output/${enc(filePath)}`;
    // Show the pane without rendering first; loadPDF owns rendering for the
    // new document, so a stale render of the previous PDF cannot slip in.
    if (MOBILE_QUERY.matches) setMobilePane("pdf", false, false);
    await loadPDF(url);
    writeDeepLink(filePath, 1);
    return;
  }

  // Image files: show in preview panel
  const imgExts = [".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".bmp", ".ico"];
  if (imgExts.some(e => filePath.toLowerCase().endsWith(e))) {
    const url = `/api/projects/${enc(S.projectName)}/output/${enc(filePath)}`;
    showImagePreview(url, filePath);
    // Preview mode is "image" now, so this pane switch must not render the PDF.
    if (MOBILE_QUERY.matches) setMobilePane("pdf", false, false);
    writeDeepLink(filePath, 1);
    return;
  }

  // Binary / unsupported files: show notice instead of opening
  const binExts = [".zip", ".tar", ".gz", ".bz2", ".xz", ".7z", ".rar",
    ".exe", ".dll", ".so", ".dylib", ".o", ".a",
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp3", ".mp4", ".avi", ".mov", ".wav", ".flac",
    ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx"];
  if (binExts.some(e => filePath.toLowerCase().endsWith(e))) {
    setStatus(t("binary_not_supported"), "warning");
    return;
  }

  // Already open → just focus it
  if (S.tabs.includes(filePath) && S.editors.has(filePath)) {
    switchTab(filePath);
    if (MOBILE_QUERY.matches) setMobilePane("editor");
    return;
  }

  // Fetch + create a new editor in its own pane
  const data = await api("GET", `/api/projects/${enc(S.projectName)}/files/${enc(filePath)}`);

  const pane = document.createElement("div");
  pane.className = "editor-tab-pane";
  pane.dataset.path = filePath;
  document.getElementById("editor-container").appendChild(pane);

  const extensions = [
    lineNumbers(),
    highlightActiveLine(),
    highlightActiveLineGutter(),
    drawSelection(),
    history(),
    bracketMatching(),
    closeBrackets(),
    latexAutoCloseEnv(),
    foldGutter(),
    autocompletion({ override: [latexCompletionSource] }),
    search(),
    highlightSelectionMatches(),
    highlightCompartment.of(highlightExtension()),
    keymap.of([
      ...defaultKeymap, ...historyKeymap, ...closeBracketsKeymap,
      ...foldKeymap, ...searchKeymap, indentWithTab,
    ]),
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        S.modified.add(filePath);
        renderTabs();
        renderFileTree();
        scheduleAutoSave();
        scheduleOutlineRefresh();
      }
      if (update.selectionSet || update.docChanged) scheduleDeepLinkUpdate();
    }),
    EditorView.lineWrapping,
  ];
  const languageCompartment = new Compartment();
  extensions.push(languageCompartment.of([]));
  let languageActive = true;
  let view;
  try {
    view = new EditorView({
      state: EditorState.create({ doc: data.content, extensions }),
      parent: pane,
    });
  } catch {
    // Keep the editor usable if a language extension conflicts with core modules.
    extensions.pop();
    languageActive = false;
    view = new EditorView({
      state: EditorState.create({ doc: data.content, extensions }),
      parent: pane,
    });
  }

  S.editors.set(filePath, { view, mtime: data.mtime || 0, languageCompartment });
  // Keep the deep link's line in step with scrolling, without racing cursor
  // updates (600 ms vs 400 ms).
  view.scrollDOM.addEventListener("scroll", () => {
    if (S.activeTab !== filePath) return;
    // A deep-link jump scrolls programmatically; do not let that rewrite the
    // hash to the viewport top before the user scrolls.
    if (Date.now() < (S._deepLinkJumpUntil || 0)) return;
    scheduleDeepLinkUpdate(true, 600);
  }, { passive: true });
  if (!S.tabs.includes(filePath)) S.tabs.push(filePath);
  switchTab(filePath);
  if (MOBILE_QUERY.matches) setMobilePane("editor");
  if (languageActive) {
    getLangExtension(filePath).then((langExt) => {
      const entry = S.editors.get(filePath);
      if (langExt && entry?.view === view) {
        view.dispatch({ effects: languageCompartment.reconfigure(langExt) });
      }
    });
  }
}

function scheduleAutoSave() {
  if (S.autoSaveInterval <= 0) return;
  if (S.autoSaveTimer) clearTimeout(S.autoSaveTimer);
  S.autoSaveTimer = setTimeout(() => saveCurrentFile(), S.autoSaveInterval);
}

async function saveCurrentFile() {
  if (!S.currentFile || !S.editorView) return;
  const content = S.editorView.state.doc.toString();
  await api("PUT", `/api/projects/${enc(S.projectName)}/files/${enc(S.currentFile)}`, { content });
  S.modified.delete(S.currentFile);
  renderFileTree();
  setStatus(`${t("saved")} ${S.currentFile}`, "success");
  // Refresh symbols for autocomplete when .tex or .bib files change
  if (S.currentFile.endsWith(".tex") || S.currentFile.endsWith(".bib")) {
    scheduleSymbolRefresh();
  }
  // Refresh outline if the outline tab is visible
  if (document.getElementById("sidebar-outline").style.display !== "none") {
    renderOutline();
  }
  // Auto-compile after save (guard against re-entry from compile's own save)
  if (S.autoCompile && !S.compiling && !S._autoCompiling) {
    clearTimeout(S.autoCompileTimer);
    S.autoCompileTimer = setTimeout(() => {
      S._autoCompiling = true;
      compile().finally(() => { S._autoCompiling = false; });
    }, 500);
  }
}

// Close the active tab (wired to the breadcrumb X button).
function closeFile() {
  if (!S.activeTab) return;
  closeTab(S.activeTab);
}

// ══════════════════════════════════════════
// File Change Detection
// ══════════════════════════════════════════
let _checkTimer = null;

async function checkFileChanges() {
  if (!S.projectName || !S.currentFile) return;
  // Check current file mtime
  try {
    const info = await api("GET",
      `/api/projects/${enc(S.projectName)}/check/${enc(S.currentFile)}`);
    if (info.exists === false) return;
    if (S.fileMtime && info.mtime > S.fileMtime) {
      if (S.modified.has(S.currentFile)) {
        showReloadPrompt();
      } else {
        await openFile(S.currentFile);
      }
    }
  } catch {}
  // Refresh file tree for new/deleted files
  try {
    await refreshFiles();
    renderFileTree();
  } catch {}
}

function showReloadPrompt() {
  if (document.getElementById("reload-bar")) return;
  const bar = document.createElement("div");
  bar.id = "reload-bar";
  bar.style.cssText = "background:var(--accent);color:#fff;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;font-size:13px;border-radius:0";
  const btnStyle = "cursor:pointer;background:rgba(255,255,255,0.2);border:none;color:#fff;padding:3px 10px;border-radius:4px";
  bar.innerHTML = `<span>${t("file_changed_externally")}</span>
    <span style="display:flex;gap:8px">
      <button class="reload-btn" style="${btnStyle}">${t("reload")}</button>
      <button class="dismiss-btn" style="${btnStyle}">${t("dismiss")}</button>
    </span>`;
  bar.querySelector(".reload-btn").addEventListener("click", () => reloadCurrentFile());
  bar.querySelector(".dismiss-btn").addEventListener("click", () => bar.remove());
  const container = document.getElementById("editor-container");
  container.parentElement.insertBefore(bar, container);
}

async function reloadCurrentFile() {
  document.getElementById("reload-bar")?.remove();
  const path = S.activeTab;
  if (!path) return;
  S.modified.delete(path);
  // Drop cached view + pane so openFile re-fetches and rebuilds
  const entry = S.editors.get(path);
  if (entry && entry.view) { try { entry.view.destroy(); } catch {} }
  S.editors.delete(path);
  document.querySelectorAll(`.editor-tab-pane[data-path]`).forEach((p) => {
    if (p.dataset.path === path) p.remove();
  });
  const idx = S.tabs.indexOf(path);
  if (idx !== -1) S.tabs.splice(idx, 1);
  await openFile(path);
}
window.reloadCurrentFile = reloadCurrentFile;

function startFileWatcher() {
  if (_checkTimer) clearInterval(_checkTimer);
  _checkTimer = setInterval(checkFileChanges, 3000);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkFileChanges();
});

// ══════════════════════════════════════════
// Compile
// ══════════════════════════════════════════
/** Format milliseconds as a short elapsed label: 8s, 1:05. */
function formatCompileElapsed(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  if (total < 60) return `${total}s`;
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** Refresh elapsed time in the status-bar badge, not the Compile button. */
function updateCompileElapsed() {
  const badge = document.getElementById("compile-badge");
  if (badge && S.compileStartedAt) {
    badge.textContent = formatCompileElapsed(Date.now() - S.compileStartedAt);
  }
}

/** Keep the Compile button's size and label stable while compiling. */
function startCompileUI() {
  S.compileStartedAt = Date.now();
  const btn = document.getElementById("btn-compile");
  btn.style.width = `${btn.getBoundingClientRect().width}px`;
  btn.classList.add("compiling");
  const cancelLabel = `${t("compile")} — ${t("cancel_compilation")}`;
  btn.setAttribute("aria-label", cancelLabel);
  btn.title = cancelLabel;
  btn.innerHTML = '<span class="compile-spinner" aria-hidden="true"></span>'
    + `<span>${escapeHtml(t("compile"))}</span>`;
  const badge = document.getElementById("compile-badge");
  if (badge) {
    badge.hidden = false;
    badge.className = "compile-badge compiling";
    badge.textContent = "0s";
    badge.title = t("compiling");
  }
  updateCompileElapsed();
  clearInterval(S.compileTimer);
  S.compileTimer = setInterval(updateCompileElapsed, 1000);
}

/**
 * Restore the Compile button and show the result badge plus a toast.
 * @param {"success"|"failed"|"cancelled"} status
 */
function finishCompileUI(status) {
  clearInterval(S.compileTimer);
  S.compileTimer = null;
  const elapsed = S.compileStartedAt ? Date.now() - S.compileStartedAt : 0;
  const btn = document.getElementById("btn-compile");
  btn.classList.remove("compiling");
  btn.textContent = t("compile");
  btn.style.width = "";
  btn.removeAttribute("aria-label");
  btn.removeAttribute("title");
  S.compileStartedAt = 0;

  const ok = status === "success";
  const label = ok ? t("compile_success")
    : status === "cancelled" ? t("compile_cancelled") : t("compile_failed");
  const elapsedText = formatCompileElapsed(elapsed);
  const badge = document.getElementById("compile-badge");
  if (badge) {
    badge.hidden = false;
    badge.className = "compile-badge " +
      (ok ? "success" : status === "cancelled" ? "warning" : "error");
    badge.textContent = `${ok ? "✓" : status === "cancelled" ? "—" : "✕"} ${elapsedText}`;
    badge.title = `${label} · ${elapsedText}`;
    badge.setAttribute("aria-label", badge.title);
  }
  setCompileStatus(S.projectName, status, elapsed);
  showToast(`${label} (${elapsedText})`, ok ? "success" : status === "cancelled" ? "info" : "error");
}

/** Append a transient toast to the shared polite live region. */
function showToast(message, level = "info") {
  let host = document.getElementById("toast-container");
  if (!host) {
    host = document.createElement("div");
    host.id = "toast-container";
    // Visual only: #status-left already announces compile results, so a live
    // toast would repeat the same message to screen readers.
    document.body.appendChild(host);
  }
  const toast = document.createElement("div");
  toast.className = "toast " + level;
  toast.textContent = message;
  host.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}

async function compile() {
  if (S.compiling) {
    // Cancel the running compilation
    if (S.compileId) {
      try {
        await api("POST", `/api/projects/${enc(S.projectName)}/compile/${S.compileId}/cancel`);
      } catch {}
    }
    return;
  }
  S.compiling = true;

  if (S.modified.has(S.currentFile)) await saveCurrentFile();

  S._preCompileView = null;
  if (S.pdfDoc) {
    const loc = await captureViewPosition();
    if (loc) S._preCompileView = { preserveZoom: true, restoreLocation: loc };
  }

  const engine = document.getElementById("engine-select").value;
  startCompileUI();
  clearLog();
  setStatus(t("compiling"));

  try {
    // Compile the active .tex file when there is one; the selected main file
    // is the fallback for non-TeX tabs and API clients.
    const body = {
      engine,
      main_file: S.mainFile,
      current_file: S.currentFile || null,
      use_docker: S.useDocker,
    };
    if (S.useDocker) body.docker_image = S.dockerImage;

    const result = await api("POST", `/api/projects/${enc(S.projectName)}/compile`, body);
    S.compileId = result.compile_id;
    const evtSource = new EventSource(
      `/api/projects/${enc(S.projectName)}/compile/${result.compile_id}/stream`
    );

    evtSource.addEventListener("log", (e) => {
      const d = JSON.parse(e.data);
      appendLog(d.line, d.level);
    });

    evtSource.addEventListener("done", (e) => {
      const d = JSON.parse(e.data);
      evtSource.close();
      S.compiling = false;
      S.compileId = null;

      if (d.status === "success") {
        setStatus(t("compile_success"), "success");
        document.getElementById("log-status").innerHTML = `<span class="badge success">OK</span>`;
        finishCompileUI("success");
      } else if (d.status === "cancelled") {
        setStatus(t("compile_cancelled"), "warning");
        document.getElementById("log-status").innerHTML = `<span class="badge warning">CANCELLED</span>`;
        finishCompileUI("cancelled");
      } else {
        setStatus(t("compile_failed"), "error");
        document.getElementById("log-status").innerHTML = `<span class="badge error">FAILED</span>`;
        openLog();
        finishCompileUI("failed");
      }
      if (d.pdf_url) loadPDF(d.pdf_url, S._preCompileView || {});
      S._preCompileView = null;
      refreshFiles();
      refreshGit();
    });

    evtSource.onerror = () => {
      evtSource.close();
      S.compiling = false;
      S.compileId = null;
      S._preCompileView = null;
      finishCompileUI("failed");
      setStatus(t("connection_lost"), "error");
    };
  } catch (err) {
    S.compiling = false;
    S.compileId = null;
    S._preCompileView = null;
    finishCompileUI("failed");
    setStatus(`${t("compile_error")}: ${err.message}`, "error");
  }
}

// ══════════════════════════════════════════
// Clean
// ══════════════════════════════════════════
async function doClean() {
  if (!S.projectName) return;
  try {
    const r = await api("POST", `/api/projects/${enc(S.projectName)}/clean`);
    setStatus(t("cleaned").replace("{n}", r.count), "success");
    await refreshFiles();
  } catch (err) {
    setStatus(`Clean error: ${err.message}`, "error");
  }
}

// ══════════════════════════════════════════
// PDF Viewer
// ══════════════════════════════════════════

function releasePdf() {
  closePdfSearch();
  S.pdfRenderGen += 1;
  pdfLazyPageObserver?.disconnect();
  pdfPageObserver?.disconnect();
  pdfLazyPageObserver = null;
  pdfPageObserver = null;
  if (S.pdfDoc) {
    try { S.pdfDoc.destroy(); } catch {}
  }
  S.pdfDoc = null;
  S.pdfUrl = null;
  S.pdfTextPages = null;
  S.pdfPageItems = new Map();
  S.pdfSearchMatches = [];
  S.pdfSearchIndex = -1;
  document.getElementById("pdf-container").replaceChildren();
}

async function loadPDF(url, opts = {}) {
  const container = document.getElementById("pdf-container");
  // A new document supersedes any image preview and every in-flight render.
  S.pdfPreview = "pdf";
  const gen = ++S.pdfRenderGen;
  if (S.pdfDoc) {
    try { S.pdfDoc.destroy(); } catch {}
  }
  S.pdfDoc = null;
  container.innerHTML = "";
  setPdfStatus(t("loading_pdf"));
  S.pdfUrl = url;

  try {
    const pdfUrl = url + (url.includes("?") ? "&" : "?") + "t=" + Date.now();
    const pdfjs = await getPdfjs();
    const doc = await pdfjs.getDocument(pdfUrl).promise;
    // Another load (or navigation) started while this one was fetching.
    if (gen !== S.pdfRenderGen || S.pdfPreview !== "pdf") {
      doc.destroy();
      return;
    }
    S.pdfDoc = doc;
    if (!opts.preserveZoom) S.pdfZoom = 1.0;
    S.pdfTextPages = null;
    S.pdfPageItems = new Map();
    S.pdfSearchMatches = [];
    S.pdfSearchIndex = -1;
    updateZoomLabel();
    await renderPDF(false);
    if (S.pdfDoc !== doc) return;
    if (opts.restoreLocation) await restoreViewPosition(opts.restoreLocation);
  } catch (err) {
    if (gen !== S.pdfRenderGen || S.pdfPreview === "image") return;
    container.innerHTML = `<div class="pdf-placeholder">${t("pdf_error")}: ${escapeHtml(err.message)}</div>`;
    setPdfStatus(t("pdf_error"));
  }
}

// Set PDF status text and toggle page nav visibility.
// When showing a status message (loading, error, etc.), hide the page nav.
// When null, hide the status text (page nav is shown separately by renderPDF).
function setPdfStatus(text) {
  const statusEl = document.getElementById("pdf-status");
  const pageNav = document.getElementById("pdf-page-nav");
  if (text) {
    statusEl.textContent = text;
    statusEl.style.display = "";
    pageNav.classList.add("hidden");
  } else {
    statusEl.style.display = "none";
    pageNav.classList.remove("hidden");
  }
}

// Observers track the current page and render only pages near the viewport.
let pdfPageObserver = null;
let pdfLazyPageObserver = null;
const pdfPageRenderPromises = new WeakMap();

function setupPdfPageObserver() {
  if (pdfPageObserver) pdfPageObserver.disconnect();
  const container = document.getElementById("pdf-container");
  pdfPageObserver = new IntersectionObserver((entries) => {
    // Find the most visible canvas
    let best = null;
    let bestRatio = 0;
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
        bestRatio = entry.intersectionRatio;
        best = entry.target;
      }
    }
    if (best) {
      const pageNum = parseInt(best.dataset.pageNum);
      const input = document.getElementById("pdf-page-input");
      if (input && document.activeElement !== input) {
        input.value = pageNum;
      }
    }
  }, { root: container, threshold: [0, 0.25, 0.5, 0.75, 1] });

  container.querySelectorAll(".pdf-page-wrapper[data-page-num]").forEach((wrapper) => {
    pdfPageObserver.observe(wrapper);
  });
}

function jumpToPdfPage(pageNum) {
  if (!S.pdfDoc) return;
  const n = Math.max(1, Math.min(pageNum, S.pdfDoc.numPages));
  const container = document.getElementById("pdf-container");
  const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${n}"]`);
  if (wrapper) wrapper.scrollIntoView({ behavior: "auto", block: "start" });
  document.getElementById("pdf-page-input").value = n;
}

function renderPdfPage(wrapper, doc) {
  if (wrapper.dataset.rendered === "true") return Promise.resolve();
  const existing = pdfPageRenderPromises.get(wrapper);
  if (existing) return existing;
  const promise = renderPdfPageInternal(wrapper, doc)
    .finally(() => pdfPageRenderPromises.delete(wrapper));
  pdfPageRenderPromises.set(wrapper, promise);
  return promise;
}

async function renderPdfPageInternal(wrapper, doc) {
  if (wrapper.dataset.rendered === "true" || wrapper.dataset.rendering === "true") return;
  const pageNum = Number(wrapper.dataset.pageNum);
  const scale = Number(wrapper.dataset.scale);
  wrapper.dataset.rendering = "true";
  try {
    const page = await doc.getPage(pageNum);
    if (!wrapper.isConnected || S.pdfDoc !== doc) return;
    if (Number(wrapper.dataset.renderGen) !== S.pdfRenderGen) return;
    const viewport = page.getViewport({ scale });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Keep CSS geometry independent of PPI while bounding raster memory.
    const rasterScale = Math.min(dpr, 4096 / (viewport.width * dpr), 4096 / (viewport.height * dpr));
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width * rasterScale;
    canvas.height = viewport.height * rasterScale;
    canvas.style.width = viewport.width + "px";
    canvas.style.height = viewport.height + "px";
    canvas.dataset.pageNum = pageNum;
    canvas.dataset.scale = scale;
    canvas.title = t("pdf_canvas_title");
    const textLayerDiv = wrapper.querySelector(".textLayer");
    wrapper.insertBefore(canvas, textLayerDiv);
    const ctx = canvas.getContext("2d");
    ctx.scale(rasterScale, rasterScale);
    await page.render({ canvasContext: ctx, viewport }).promise;
    if (!wrapper.isConnected || S.pdfDoc !== doc) return;
    if (Number(wrapper.dataset.renderGen) !== S.pdfRenderGen) return;

    const textContent = await page.getTextContent();
    if (!wrapper.isConnected || S.pdfDoc !== doc) return;
    S.pdfPageItems.set(pageNum, textContent.items);
    try {
      const textLayer = new pdfjsLib.TextLayer({
        textContentSource: textContent,
        container: textLayerDiv,
        viewport,
      });
      await textLayer.render();
    } catch (err) {
      console.warn("PDF text layer:", err.message);
    }
    if (!wrapper.isConnected || S.pdfDoc !== doc) return;
    wrapper.dataset.rendered = "true";
    wrapper.removeAttribute("title");
    if (S.pdfSearchMatches.some((match) => match.pageNum === pageNum)) {
      renderPdfSearchHighlights();
    }
  } catch (err) {
    if (wrapper.isConnected) {
      wrapper.querySelector("canvas")?.remove();
      wrapper.dataset.rendered = "error";
      wrapper.title = err.message;
    }
  } finally {
    delete wrapper.dataset.rendering;
    pdfLazyPageObserver?.unobserve(wrapper);
  }
}

function capturePdfViewport() {
  const container = document.getElementById("pdf-container");
  const wrappers = [...container.querySelectorAll(".pdf-page-wrapper[data-page-num]")];
  if (!wrappers.length) return null;
  const center = container.scrollTop + container.clientHeight / 2;
  const wrapper = wrappers.find((el) => center >= el.offsetTop && center < el.offsetTop + el.offsetHeight)
    || wrappers[0];
  return {
    pageNum: Number(wrapper.dataset.pageNum),
    ratio: Math.max(0, Math.min(1, (center - wrapper.offsetTop) / wrapper.offsetHeight)),
    scrollLeft: container.scrollLeft,
  };
}

function restorePdfViewport(state) {
  if (!state) return;
  const container = document.getElementById("pdf-container");
  const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${state.pageNum}"]`);
  if (!wrapper) return;
  container.scrollTop = wrapper.offsetTop + state.ratio * wrapper.offsetHeight - container.clientHeight / 2;
  container.scrollLeft = state.scrollLeft;
  document.getElementById("pdf-page-input").value = state.pageNum;
}

async function renderPDF(preserveViewport = true) {
  if (!S.pdfDoc || S.pdfPreview !== "pdf") return;
  const viewState = preserveViewport ? capturePdfViewport() : null;
  const gen = ++S.pdfRenderGen;
  const doc = S.pdfDoc;
  const container = document.getElementById("pdf-container");
  pdfLazyPageObserver?.disconnect();
  container.innerHTML = "";

  setPdfStatus(null);
  const pageInput = document.getElementById("pdf-page-input");
  pageInput.value = 1;
  pageInput.max = doc.numPages;
  document.getElementById("pdf-page-total").textContent = `/ ${doc.numPages}`;

  pdfLazyPageObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) renderPdfPage(entry.target, doc);
    }
  }, { root: container, rootMargin: "100% 0px", threshold: 0 });

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    if (gen !== S.pdfRenderGen || S.pdfDoc !== doc) return;
    const baseScale = (container.clientWidth - 40) / page.getViewport({ scale: 1 }).width;
    const scale = baseScale * S.pdfZoom;
    const viewport = page.getViewport({ scale });
    const wrapper = document.createElement("div");
    wrapper.className = "pdf-page-wrapper";
    wrapper.dataset.pageNum = i;
    wrapper.dataset.scale = scale;
    wrapper.dataset.renderGen = gen;
    wrapper.style.width = viewport.width + "px";
    wrapper.style.height = viewport.height + "px";
    wrapper.title = t("loading_pdf");
    const textLayerDiv = document.createElement("div");
    textLayerDiv.className = "textLayer";
    textLayerDiv.style.setProperty("--scale-factor", String(scale));
    wrapper.appendChild(textLayerDiv);
    wrapper.addEventListener("click", async (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      let canvas = wrapper.querySelector("canvas");
      if (!canvas) {
        await renderPdfPage(wrapper, doc);
        canvas = wrapper.querySelector("canvas");
      }
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const pdfX = (e.clientX - rect.left) / scale;
      const pdfY = (e.clientY - rect.top) / scale;
      syncTexInverseSearch(i, pdfX, pdfY);
    });
    container.appendChild(wrapper);
    pdfLazyPageObserver.observe(wrapper);
  }
  if (gen !== S.pdfRenderGen || S.pdfDoc !== doc) return;
  setupPdfPageObserver();
  if (viewState) restorePdfViewport(viewState);
  if (S.pdfSearchMatches.length > 0) renderPdfSearchHighlights();
}

function updateZoomLabel() {
  document.getElementById("pdf-zoom-level").textContent = Math.round(S.pdfZoom * 100) + "%";
}

async function captureViewPosition() {
  if (!S.pdfDoc || !S.projectName) return null;
  const container = document.getElementById("pdf-container");
  const pageNum = parseInt(document.getElementById("pdf-page-input").value) || 1;
  const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${pageNum}"]`);
  if (!wrapper) return null;
  const scale = parseFloat(wrapper.dataset.scale);
  if (!scale) return null;
  const centerY = container.scrollTop + container.clientHeight / 2;
  const pdfY = (centerY - wrapper.offsetTop) / scale;
  const pdfX = (wrapper.clientWidth / 2) / scale;
  try {
    const data = await api("GET",
      `/api/projects/${enc(S.projectName)}/synctex?page=${pageNum}&x=${pdfX}&y=${pdfY}`);
    if (data.file && data.line) return { file: data.file, line: data.line };
  } catch (err) {
    console.warn("captureViewPosition:", err.message);
  }
  return null;
}

async function restoreViewPosition(location) {
  if (!location || !S.pdfDoc || !S.projectName) return;
  try {
    const data = await api("GET",
      `/api/projects/${enc(S.projectName)}/synctex/forward?file=${enc(location.file)}&line=${location.line}`);
    if (!data.page) return;
    const container = document.getElementById("pdf-container");
    const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${data.page}"]`);
    if (!wrapper) return;
    const scale = parseFloat(wrapper.dataset.scale);
    container.scrollTop = wrapper.offsetTop + data.y * scale - container.clientHeight / 2;
  } catch (err) {
    console.warn("restoreViewPosition:", err.message);
  }
}

let _editorBlinkSequence = 0;

function blinkEditorLine(view, line) {
  const sequence = ++_editorBlinkSequence;
  view.dom.classList.add("synctex-editor-target");
  requestAnimationFrame(() => {
    const position = view.domAtPos(line.from);
    const node = position.node.nodeType === Node.ELEMENT_NODE
      ? position.node
      : position.node.parentElement;
    const lineEl = node?.closest(".cm-line");
    lineEl?.classList.add("synctex-editor-blink");
    setTimeout(() => {
      if (sequence !== _editorBlinkSequence) return;
      lineEl?.classList.remove("synctex-editor-blink");
      view.dom.classList.remove("synctex-editor-target");
    }, 1600);
  });
}

async function syncTexInverseSearch(page, x, y) {
  try {
    const data = await api("GET",
      `/api/projects/${enc(S.projectName)}/synctex?page=${page}&x=${x}&y=${y}`);
    if (!data.file || !data.line) {
      setStatus(t("synctex_no_inverse_match"), "warning");
      return;
    }
    if (data.file !== S.currentFile) await openFile(data.file);
    if (S.editorView) {
      const line = S.editorView.state.doc.line(data.line);
      S.editorView.dispatch({
        selection: { anchor: line.from },
        effects: EditorView.scrollIntoView(line.from, { y: "center" })
      });
      S.editorView.focus();
      blinkEditorLine(S.editorView, line);
    }
  } catch (err) {
    setStatus(t("synctex_no_inverse_match"), "warning");
  }
}

async function ensurePdfLoaded() {
  if (S.pdfDoc && S.pdfPreview === "pdf") return true;
  if (!S.pdfUrl) return false;
  await loadPDF(S.pdfUrl);
  return !!S.pdfDoc && S.pdfPreview === "pdf";
}

async function syncTexForwardSearch() {
  if (!S.editorView || !S.currentFile || !S.projectName) return;
  if (!await ensurePdfLoaded()) {
    setStatus(t("pdf_error"), "error");
    return;
  }
  const container = document.getElementById("pdf-container");
  const lineNum = S.editorView.state.doc.lineAt(
    S.editorView.state.selection.main.head
  ).number;
  try {
    const data = await api("GET",
      `/api/projects/${enc(S.projectName)}/synctex/forward?file=${enc(S.currentFile)}&line=${lineNum}`);
    if (!data.page) {
      setStatus(t("synctex_no_forward_match"), "warning");
      return;
    }
    const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${data.page}"]`);
    if (!wrapper) {
      setStatus(t("synctex_no_forward_match"), "warning");
      return;
    }
    await renderPdfPage(wrapper, S.pdfDoc);
    const scale = parseFloat(wrapper.dataset.scale);
    const boxWidth = data.width > 0 ? data.width * scale : wrapper.clientWidth;
    const boxHeight = data.height + data.depth > 0
      ? (data.height + data.depth) * scale
      : 20;
    const left = Math.max(0, Math.min(wrapper.clientWidth, (data.x || 0) * scale));
    const top = Math.max(0, Math.min(wrapper.clientHeight, ((data.y || 0) - (data.height || 0)) * scale));
    if (left >= wrapper.clientWidth || top >= wrapper.clientHeight) {
      setStatus(t("synctex_no_forward_match"), "warning");
      return;
    }
    container.scrollTop = wrapper.offsetTop + top + boxHeight / 2 - container.clientHeight / 2;
    const marker = document.createElement("div");
    marker.className = "synctex-highlight";
    marker.style.left = `${left}px`;
    marker.style.top = `${top}px`;
    marker.style.width = `${Math.max(0, Math.min(boxWidth, wrapper.clientWidth - left))}px`;
    marker.style.height = `${boxHeight}px`;
    wrapper.appendChild(marker);
    setTimeout(() => marker.remove(), 1600);
  } catch (err) {
    setStatus(t("synctex_no_forward_match"), "warning");
  }
}

function showImagePreview(url, filePath) {
  // Enter image mode and cancel any in-flight PDF render, whose canvas must
  // not replace the image when it resolves.
  S.pdfPreview = "image";
  S.pdfRenderGen += 1;
  const container = document.getElementById("pdf-container");
  container.innerHTML = "";
  const name = filePath.split("/").pop();
  setPdfStatus(name);
  const img = document.createElement("img");
  img.src = url + (url.includes("?") ? "&" : "?") + "t=" + Date.now();
  img.alt = name;
  img.style.cssText = "max-width:100%;max-height:100%;object-fit:contain;display:block;margin:auto;padding:16px";
  img.onerror = () => {
    container.innerHTML = `<div class="pdf-placeholder">${t("image_error")}</div>`;
  };
  container.appendChild(img);
}

// ══════════════════════════════════════════
// PDF Search
// ══════════════════════════════════════════

// Extract text only when PDF search needs it. A document change cancels the
// result so pages from two documents can never be mixed.
async function extractPdfText() {
  const doc = S.pdfDoc;
  if (!doc) return;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    let items = S.pdfPageItems.get(i);
    if (!items) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      if (S.pdfDoc !== doc) return;
      items = content.items;
      S.pdfPageItems.set(i, items);
    }
    pages.push({ pageNum: i, items });
  }
  if (S.pdfDoc === doc) S.pdfTextPages = pages;
}

let _pdfTextPromise = null;
let _pdfTextDocument = null;

function ensurePdfText() {
  if (S.pdfTextPages) return Promise.resolve();
  if (_pdfTextPromise && _pdfTextDocument === S.pdfDoc) return _pdfTextPromise;
  const doc = S.pdfDoc;
  const promise = extractPdfText().finally(() => {
    if (_pdfTextPromise === promise) {
      _pdfTextPromise = null;
      _pdfTextDocument = null;
    }
  });
  _pdfTextPromise = promise;
  _pdfTextDocument = doc;
  return promise;
}

// Search extracted text for query string (case-insensitive).
// Returns an array of match objects with page, item index, and
// character offset within the item string.
function searchPdfText(query) {
  if (!S.pdfTextPages || !query) return [];
  const matches = [];
  const q = query.toLowerCase();
  const qLen = q.length;

  for (const page of S.pdfTextPages) {
    // Build a concatenated text for the page so we can find matches
    // that span across text items. Track item boundaries.
    const items = page.items.filter((it) => it.str.length > 0);
    let fullText = "";
    const itemBounds = []; // {start, end, itemIdx}
    for (let idx = 0; idx < items.length; idx++) {
      const start = fullText.length;
      fullText += items[idx].str;
      itemBounds.push({ start, end: fullText.length, itemIdx: idx });
    }

    const lowerText = fullText.toLowerCase();
    let pos = 0;
    while ((pos = lowerText.indexOf(q, pos)) !== -1) {
      // Find which items this match spans
      const matchEnd = pos + qLen;
      const spannedItems = [];
      for (const bound of itemBounds) {
        if (bound.end > pos && bound.start < matchEnd) {
          spannedItems.push({
            item: items[bound.itemIdx],
            itemIdx: bound.itemIdx,
            // Character range within this item that is part of the match
            charStart: Math.max(0, pos - bound.start),
            charEnd: Math.min(bound.end - bound.start, matchEnd - bound.start),
          });
        }
      }
      matches.push({ pageNum: page.pageNum, pos, spannedItems });
      pos++;
    }
  }
  return matches;
}

// Calculate CSS position and size for a text match highlight on a canvas.
// Uses pdf.js text item transforms to map PDF coordinates to canvas pixels.
function calcHighlightRect(item, charStart, charEnd, scale, viewportHeight) {
  // item.transform = [scaleX, skewY, skewX, scaleY, translateX, translateY]
  const tx = item.transform;
  const fontSize = Math.sqrt(tx[0] * tx[0] + tx[1] * tx[1]);
  const x = tx[4];
  const y = tx[5];

  // Approximate character width — use item.width / item.str.length
  const avgCharW = item.str.length > 0 ? (item.width || 0) / item.str.length : 0;
  const hlX = x + avgCharW * charStart;
  const hlW = avgCharW * (charEnd - charStart);

  // PDF coordinates have origin at bottom-left; canvas CSS has origin at top-left
  const cssX = hlX * scale;
  const cssY = (viewportHeight - y - fontSize) * scale;
  const cssW = hlW * scale;
  const cssH = fontSize * scale * 1.2; // slight padding

  return { left: cssX, top: cssY, width: cssW, height: cssH };
}

// Remove all search highlight elements from the PDF container.
function clearPdfSearchHighlights() {
  const container = document.getElementById("pdf-container");
  container.querySelectorAll(".pdf-search-highlight").forEach((el) => el.remove());
}

// Render highlight overlays for all current matches on the correct page wrappers.
function renderPdfSearchHighlights() {
  clearPdfSearchHighlights();
  const container = document.getElementById("pdf-container");

  for (let mi = 0; mi < S.pdfSearchMatches.length; mi++) {
    const match = S.pdfSearchMatches[mi];
    const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${match.pageNum}"]`);
    if (!wrapper) continue;
    const canvas = wrapper.querySelector("canvas");
    if (!canvas) continue;
    const scale = parseFloat(wrapper.dataset.scale);
    const viewportHeight = parseFloat(wrapper.style.height) / scale;

    for (const span of match.spannedItems) {
      const rect = calcHighlightRect(span.item, span.charStart, span.charEnd, scale, viewportHeight);
      if (rect.width <= 0) continue;
      const hl = document.createElement("div");
      hl.className = "pdf-search-highlight" + (mi === S.pdfSearchIndex ? " active" : "");
      hl.style.left = rect.left + "px";
      hl.style.top = rect.top + "px";
      hl.style.width = rect.width + "px";
      hl.style.height = rect.height + "px";
      hl.dataset.matchIndex = mi;
      wrapper.appendChild(hl);
    }
  }
}

// Update the match count display in the search bar.
function updatePdfSearchCount() {
  const countEl = document.getElementById("pdf-search-count");
  const total = S.pdfSearchMatches.length;
  const query = document.getElementById("pdf-search-input").value.trim();
  if (query && !S.pdfTextPages) {
    countEl.textContent = t("loading");
  } else if (total === 0) {
    countEl.textContent = query ? t("pdf_search_no_results") : "";
  } else {
    countEl.textContent = t("pdf_search_count")
      .replace("{current}", S.pdfSearchIndex + 1)
      .replace("{total}", total);
  }
}

// Scroll to the currently active match in the PDF container.
function scrollToPdfMatch(index) {
  if (index < 0 || index >= S.pdfSearchMatches.length) return;
  S.pdfSearchIndex = index;
  const match = S.pdfSearchMatches[index];
  const container = document.getElementById("pdf-container");
  const wrapper = container.querySelector(`.pdf-page-wrapper[data-page-num="${match.pageNum}"]`);
  if (wrapper) {
    // Scroll so the match is visible
    const activeHl = wrapper.querySelector(`.pdf-search-highlight[data-match-index="${index}"]`);
    if (activeHl) {
      activeHl.scrollIntoView({ behavior: "auto", block: "center" });
    } else {
      wrapper.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }
  // Update page input
  document.getElementById("pdf-page-input").value = match.pageNum;
  // Re-render highlights to update active state
  renderPdfSearchHighlights();
  updatePdfSearchCount();
}

// Run a PDF search with the given query string, extracting text on demand.
async function executePdfSearch(query) {
  const input = document.getElementById("pdf-search-input");
  const bar = document.getElementById("pdf-search-bar");
  if (query && !S.pdfTextPages) {
    updatePdfSearchCount();
    try {
      await ensurePdfText();
    } catch {
      document.getElementById("pdf-search-count").textContent = t("pdf_error");
      return;
    }
  }
  if (bar.classList.contains("hidden") || input.value.trim() !== query) return;
  S.pdfSearchMatches = searchPdfText(query);
  S.pdfSearchIndex = S.pdfSearchMatches.length > 0 ? 0 : -1;
  renderPdfSearchHighlights();
  updatePdfSearchCount();
  if (S.pdfSearchIndex >= 0) scrollToPdfMatch(0);
}

// Navigate to the next or previous match.
function pdfSearchNext() {
  if (S.pdfSearchMatches.length === 0) return;
  const next = (S.pdfSearchIndex + 1) % S.pdfSearchMatches.length;
  scrollToPdfMatch(next);
}

function pdfSearchPrev() {
  if (S.pdfSearchMatches.length === 0) return;
  const prev = (S.pdfSearchIndex - 1 + S.pdfSearchMatches.length) % S.pdfSearchMatches.length;
  scrollToPdfMatch(prev);
}

// Open the PDF search bar and focus the input.
async function openPdfSearch() {
  if (!await ensurePdfLoaded()) {
    setStatus(t("pdf_error"), "error");
    return;
  }
  const bar = document.getElementById("pdf-search-bar");
  bar.classList.remove("hidden");
  const input = document.getElementById("pdf-search-input");
  input.focus();
  input.select();
}

// Close the PDF search bar and clear highlights.
function closePdfSearch() {
  const bar = document.getElementById("pdf-search-bar");
  if (bar.classList.contains("hidden")) return;
  const focusWasInBar = bar.contains(document.activeElement);
  bar.classList.add("hidden");
  document.getElementById("pdf-search-input").value = "";
  document.getElementById("pdf-search-count").textContent = "";
  S.pdfSearchMatches = [];
  S.pdfSearchIndex = -1;
  clearPdfSearchHighlights();
  if (focusWasInBar) document.getElementById("btn-pdf-search").focus();
}

// ══════════════════════════════════════════
// Compile Log
// ══════════════════════════════════════════
function openLog() { document.getElementById("log-panel").classList.add("open"); }
function toggleLog() { document.getElementById("log-panel").classList.toggle("open"); }

// ══════════════════════════════════════════
// Layout Switcher
// ══════════════════════════════════════════
function setLayout(mode) {
  const editorPane = document.getElementById("editor-pane");
  const pdfPane = document.getElementById("pdf-pane");
  const resizePdf = document.getElementById("resize-pdf");
  const pdfOnly = mode === "pdf";

  // Every layout preserves the current sidebar state. Refresh restores the
  // saved state separately in initPanels.
  setSidebarCollapsed(document.getElementById("sidebar").classList.contains("collapsed"));
  editorPane.classList.toggle("hidden", pdfOnly);
  pdfPane.classList.toggle("collapsed", mode === "editor");
  resizePdf.classList.toggle("hidden", mode !== "split");
  if (mode === "split") {
    const savedPdfW = localStorage.getItem("tinyleaf-pdf-width");
    if (savedPdfW) pdfPane.style.flex = "0 0 " + savedPdfW + "px";
  } else if (pdfOnly) {
    pdfPane.style.flex = "";
  }

  document.querySelectorAll(".layout-btn").forEach(btn => {
    const on = btn.dataset.layout === mode;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });

  localStorage.setItem("tinyleaf-layout", mode);
  S.layoutMode = mode;
  if (mode !== "editor" && !S.pdfDoc && S.pdfUrl) {
    loadPDF(S.pdfUrl);
  } else if (S.pdfDoc) {
    requestAnimationFrame(() => requestAnimationFrame(() => renderPDF()));
  }
}

function setSidebarCollapsed(collapsed) {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("btn-sidebar-status-toggle");
  sidebar.classList.toggle("collapsed", collapsed);
  document.getElementById("resize-sidebar").classList.toggle("hidden", collapsed);
  document.getElementById("editor-view").classList.toggle("sidebar-collapsed", collapsed);
  toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  toggle.style.display = S.projectName ? "inline-flex" : "none";
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("btn-sidebar-status-toggle");
  const focusWasInSidebar = sidebar.contains(document.activeElement);
  const collapsed = !sidebar.classList.contains("collapsed");
  setSidebarCollapsed(collapsed);
  localStorage.setItem("tinyleaf-sidebar-collapsed", collapsed ? "1" : "0");
  if (collapsed && focusWasInSidebar) toggle.focus();
}

function clearLog() {
  document.getElementById("log-content").innerHTML = "";
  document.getElementById("log-status").innerHTML = "";
}

/**
 * Normalize a path from the compile log to a project-relative path.
 * Strips leading `./` and `/workspace/` prefixes produced by Docker builds.
 * @param {string} rawPath - Path as it appears in the log.
 * @returns {string} Normalized relative path.
 */
function normalizeLogPath(rawPath) {
  if (rawPath.startsWith("/workspace/")) return rawPath.slice("/workspace/".length);
  if (rawPath.startsWith("./")) return rawPath.slice(2);
  return rawPath;
}

/**
 * Build an HTML string for a log line, turning recognized `filename:line:`
 * references into clickable `.log-link` spans. Non-matching text is HTML-escaped
 * so that characters like `<`, `>`, `&` render safely.
 *
 * Only references whose resolved path exists in `S.files` are linkified;
 * unrecognized paths fall through as plain escaped text.
 *
 * @param {string} line - Raw log line text.
 * @returns {string} HTML string safe to set as innerHTML.
 */
function buildLogLineHTML(line) {
  // Matches -file-line-error format: ./path/file.tex:42: or /workspace/path/file.tex:42:
  // Character set covers typical LaTeX file paths (alphanumeric, slashes, dots, hyphens, underscores).
  const re = /((?:\.\/|\/workspace\/)?[-\w./]+\.(?:tex|sty|bib|cls|bbl)):(\d+):/g;
  let result = "";
  let lastIndex = 0;
  let match;
  while ((match = re.exec(line)) !== null) {
    const [full, rawPath, lineStr] = match;
    const normalizedPath = normalizeLogPath(rawPath);
    // Only linkify if the file is known in the current project
    if (S.files && S.files.includes(normalizedPath)) {
      // Escape and append the text segment before this match
      result += escapeHtml(line.slice(lastIndex, match.index));
      // Build the clickable span; store normalized path and line number as data attrs
      const safeFile = escapeHtml(normalizedPath);
      result += `<span class="log-link" data-file="${safeFile}" data-line="${lineStr}">${escapeHtml(full)}</span>`;
      lastIndex = match.index + full.length;
    }
  }
  // Append any remaining text after the last match
  result += escapeHtml(line.slice(lastIndex));
  return result;
}

function appendLog(line, level = "info") {
  const el = document.getElementById("log-content");
  const div = document.createElement("div");
  div.className = "log-line " + level;
  // Use innerHTML so that log-link spans are rendered; textContent on the div
  // still returns the full plain text (used by copyLog).
  div.innerHTML = buildLogLineHTML(line);
  el.appendChild(div);
  el.scrollTop = el.scrollHeight;
}
function copyLog() {
  const el = document.getElementById("log-content");
  const text = [...el.querySelectorAll(".log-line")].map((l) => l.textContent).join("\n");
  navigator.clipboard.writeText(text).then(() => setStatus(t("log_copied"), "success"));
}

/**
 * Set up event delegation on the compile log panel for `.log-link` clicks.
 * Delegates to openFileAtLine so the referenced file is opened and scrolled to.
 */
function setupLogClickHandler() {
  document.getElementById("log-content").addEventListener("click", (e) => {
    const link = e.target.closest(".log-link");
    if (!link) return;
    const file = link.dataset.file;
    const line = parseInt(link.dataset.line, 10);
    if (file && line) openFileAtLine(file, line);
  });
}

// ══════════════════════════════════════════
// Sidebar Tab Switching
// ══════════════════════════════════════════
function switchSidebarTab(tabName, focusSearch = true) {
  document.querySelectorAll(".sidebar-tab").forEach((t) => {
    const on = t.dataset.tab === tabName;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on ? "true" : "false");
    t.tabIndex = on ? 0 : -1;
  });
  document.getElementById("sidebar-files").style.display = tabName === "files" ? "flex" : "none";
  document.getElementById("sidebar-git").style.display = tabName === "git" ? "flex" : "none";
  document.getElementById("sidebar-search").style.display = tabName === "search" ? "flex" : "none";
  document.getElementById("sidebar-outline").style.display = tabName === "outline" ? "flex" : "none";
  if (tabName === "git") refreshGit();
  if (tabName === "search" && focusSearch) document.getElementById("project-search-input").focus();
  if (tabName === "outline") renderOutline();
}

/** Arrow/Home/End navigation with one Tab stop for a tab list. */
function setupTabKeyboard(list, tabSelector, activate) {
  if (!list) return;
  list.addEventListener("keydown", (e) => {
    const current = e.target.closest("[role='tab']");
    if (!current || !list.contains(current)) return;
    const tabs = [...list.querySelectorAll(tabSelector)].filter((tab) => !tab.disabled);
    const index = tabs.indexOf(current);
    if (index < 0) return;
    let nextIndex;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;
    else return;
    e.preventDefault();
    const next = tabs[nextIndex];
    next.focus();
    activate(next);
  });
}

// ══════════════════════════════════════════
// Project Search
// ══════════════════════════════════════════
let _searchTimer = null;

async function projectSearch(query) {
  const statusEl = document.getElementById("search-status");
  const resultsEl = document.getElementById("search-results");
  if (!query || !query.trim()) {
    statusEl.textContent = "";
    resultsEl.innerHTML = "";
    return;
  }
  const caseSensitive = document.getElementById("search-case-cb").checked;
  statusEl.textContent = "…";
  try {
    const data = await api("GET",
      `/api/projects/${enc(S.projectName)}/search?q=${encodeURIComponent(query)}&case=${caseSensitive ? 1 : 0}`);
    renderSearchResults(data, query, caseSensitive);
  } catch (err) {
    statusEl.textContent = err.message;
    resultsEl.innerHTML = "";
  }
}

function renderSearchResults(data, query, caseSensitive) {
  const statusEl = document.getElementById("search-status");
  const resultsEl = document.getElementById("search-results");
  const files = Object.keys(data.results);
  if (data.total === 0) {
    statusEl.textContent = t("no_results");
    resultsEl.innerHTML = "";
    return;
  }
  let summary = t("search_summary").replace("{n}", data.total).replace("{f}", files.length);
  if (data.truncated) summary += " — " + t("results_truncated").replace("{n}", 500);
  statusEl.textContent = summary;

  const flags = caseSensitive ? "g" : "gi";
  const highlightRe = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);

  let html = "";
  for (const [fileIndex, file] of files.entries()) {
    const matches = data.results[file];
    const groupId = `search-group-${fileIndex}`;
    html += `<div class="search-file-group">`;
    html += `<button type="button" class="search-file-header" data-toggle aria-expanded="true" aria-controls="${groupId}">`;
    html += `<span dir="ltr">${escapeHtml(file)}</span><span class="match-count">${matches.length}</span></button>`;
    html += `<div id="${groupId}">`;
    for (const m of matches) {
      // Highlight by escaping each segment separately. Escaping first would
      // turn query characters like & " ' into entities, so the query would
      // no longer match; this keeps the highlight and stays XSS-safe.
      const parts = [];
      let last = 0;
      for (const hit of m.text.matchAll(highlightRe)) {
        if (hit.index > last) parts.push(escapeHtml(m.text.slice(last, hit.index)));
        parts.push(`<mark>${escapeHtml(hit[0])}</mark>`);
        last = hit.index + hit[0].length;
      }
      if (last < m.text.length) parts.push(escapeHtml(m.text.slice(last)));
      const safe = parts.join("");
      html += `<button type="button" class="search-match" data-file="${escapeHtml(file)}" data-line="${m.line}">`;
      html += `<span class="line-num">${m.line}</span><span class="line-text" dir="ltr">${safe}</span></button>`;
    }
    html += `</div></div>`;
  }
  resultsEl.innerHTML = html;
}

async function openFileAtLine(filePath, lineNum) {
  if (filePath !== S.currentFile) await openFile(filePath);
  // PDFs and images open in the preview pane and keep the previous editor
  // active; only jump when the requested file is the active editor tab.
  if (S.currentFile === filePath && S.editorView) {
    // Ignore the scroll events produced by this jump; the hash already points
    // at the requested line.
    S._deepLinkJumpUntil = Date.now() + 1200;
    const line = S.editorView.state.doc.line(Math.min(lineNum, S.editorView.state.doc.lines));
    S.editorView.dispatch({
      selection: { anchor: line.from },
      effects: EditorView.scrollIntoView(line.from, { y: "center" })
    });
    S.editorView.focus();
  }
}

// ══════════════════════════════════════════
// LaTeX Outline
// ══════════════════════════════════════════

/**
 * Indent levels for LaTeX sectioning commands.
 * Lower number = higher in hierarchy.
 * @type {Object<string, number>}
 */
const OUTLINE_LEVELS = {
  part: 0,
  chapter: 1,
  section: 2,
  subsection: 3,
  subsubsection: 4,
  paragraph: 5,
  subparagraph: 6,
};

/**
 * Parse LaTeX content and extract sectioning commands and \input{}/\include{} directives.
 *
 * @param {string} content - Raw LaTeX source text.
 * @param {string} sourceFile - Project-relative path of the file being parsed.
 * @returns {Array<{kind: "section"|"input", level?: number, title?: string, line: number, file: string, path?: string}>}
 *   Ordered list of sectioning entries and include directives.
 */
function parseOutline(content, sourceFile) {
  const items = [];
  // Sectioning regex: optional star, command name, optional title argument.
  // Handles \section{title}, \section*{title}, \section[short]{title}
  const sectionRe = /^\s*\\(part|chapter|section|subsection|subsubsection|paragraph|subparagraph)\*?\s*(?:\[[^\]]*\])?\{([^}]*)\}/;
  // \input{path} / \include{path} / \subfile{path}
  const inputRe = /^\s*\\(input|include|subfile)\{([^}]+)\}/;
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    // Skip fully-commented lines (% not preceded by \)
    const stripped = raw.replace(/^(\s*)/, "");
    if (stripped.startsWith("%")) continue;
    // Remove inline comments before matching
    const noComment = raw.replace(/(?<!\\)%.*$/, "");
    const sm = noComment.match(sectionRe);
    if (sm) {
      const cmd = sm[1];
      const title = sm[2].trim();
      items.push({ kind: "section", level: OUTLINE_LEVELS[cmd], title, line: i + 1, file: sourceFile });
      continue;
    }
    const im = noComment.match(inputRe);
    if (im) {
      items.push({ kind: "input", path: im[2].trim(), line: i + 1, file: sourceFile });
    }
  }
  return items;
}

/**
 * Resolve a LaTeX \input{} path relative to the file that contains the directive.
 * Adds a `.tex` extension when missing and normalizes `./` and `../` segments.
 *
 * @param {string} rawPath - Argument of \input / \include / \subfile.
 * @param {string} sourceFile - Project-relative path of the file containing the directive.
 * @returns {string} Project-relative resolved path.
 */
function resolveInputPath(rawPath, sourceFile) {
  let p = rawPath.trim();
  if (!/\.[a-zA-Z]+$/.test(p)) p += ".tex";
  // Strip leading ./
  p = p.replace(/^\.\//, "");
  // If absolute-ish (starts with /), drop the leading slash and treat as project root
  if (p.startsWith("/")) return p.replace(/^\/+/, "");
  // Resolve relative to sourceFile's directory
  const dir = sourceFile.includes("/") ? sourceFile.slice(0, sourceFile.lastIndexOf("/")) : "";
  const parts = (dir ? dir.split("/") : []).concat(p.split("/"));
  const out = [];
  for (const seg of parts) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") { out.pop(); continue; }
    out.push(seg);
  }
  return out.join("/");
}

/**
 * Recursively expand an outline by following \input{} / \include{} directives.
 *
 * @param {string} rootFile - Project-relative path of the starting file.
 * @param {string} rootContent - Source of the starting file.
 * @param {Set<string>} seen - Files already visited (cycle guard, mutated).
 * @param {number} depth - Current recursion depth (capped at 6 to avoid runaway).
 * @returns {Promise<Array<{level: number, title: string, line: number, file: string}>>}
 */
async function expandOutline(rootFile, rootContent, seen, depth) {
  if (depth > 6) return [];
  if (seen.has(rootFile)) return [];
  seen.add(rootFile);
  const result = [];
  const items = parseOutline(rootContent, rootFile);
  for (const it of items) {
    if (it.kind === "section") {
      result.push({ level: it.level, title: it.title, line: it.line, file: it.file });
    } else if (it.kind === "input") {
      const resolved = resolveInputPath(it.path, rootFile);
      // Only follow inputs that exist in the project file list (avoid 404 noise).
      if (!S.files || !S.files.includes(resolved)) continue;
      try {
        const data = await api("GET", `/api/projects/${enc(S.projectName)}/files/${enc(resolved)}`);
        const sub = await expandOutline(resolved, data.content, seen, depth + 1);
        for (const s of sub) result.push(s);
      } catch {
        // Skip files that fail to load
      }
    }
  }
  return result;
}

/**
 * Render the outline tree for the currently open file.
 * Reads content from the live editor if available, otherwise fetches from API.
 */
async function renderOutline() {
  const statusEl = document.getElementById("outline-status");
  const treeEl = document.getElementById("outline-tree");

  if (!S.currentFile || !S.projectName) {
    statusEl.textContent = t("outline_no_file");
    treeEl.innerHTML = "";
    return;
  }
  if (!S.currentFile.endsWith(".tex")) {
    statusEl.textContent = t("outline_no_file");
    treeEl.innerHTML = "";
    return;
  }

  // Prefer the project's main file as the outline root so the full document
  // structure stays visible no matter which included file the user is editing
  // (matches Overleaf behaviour). Fall back to the current file otherwise.
  const rootFile = (S.mainFile && S.files && S.files.includes(S.mainFile))
    ? S.mainFile
    : S.currentFile;

  let rootContent;
  if (rootFile === S.currentFile && S.editorView) {
    // Live buffer for the file in the editor — reflects unsaved edits.
    rootContent = S.editorView.state.doc.toString();
  } else {
    try {
      const data = await api("GET", `/api/projects/${enc(S.projectName)}/files/${enc(rootFile)}`);
      rootContent = data.content;
    } catch (err) {
      statusEl.textContent = err.message;
      treeEl.innerHTML = "";
      return;
    }
  }

  // Expand \input{}/\include{} recursively so the outline reflects the
  // whole document, not just the file currently in the editor.
  const items = await expandOutline(rootFile, rootContent, new Set(), 0);
  if (items.length === 0) {
    statusEl.textContent = t("outline_no_sections");
    treeEl.innerHTML = "";
    return;
  }

  statusEl.textContent = "";

  // Compute indent relative to the minimum level present so shallow trees
  // (e.g., only \section and \subsection) still start at indent 0.
  const minLevel = items.reduce((m, it) => Math.min(m, it.level), Infinity);
  const INDENT_PX = 14;

  let html = "";
  for (const item of items) {
    const indent = (item.level - minLevel) * INDENT_PX;
    const fileAttr = escapeHtml(item.file);
    // Only show a file tag when the section comes from a different file than
    // the one currently being edited — keeps the outline visually clean.
    const fileTag = item.file === S.currentFile
      ? ""
      : `<span class="outline-filetag" dir="ltr">${escapeHtml(item.file.split("/").pop())}</span>`;
    html += `<button type="button" class="outline-item" data-line="${item.line}" data-file="${fileAttr}" style="padding-inline-start:${10 + indent}px" title="${escapeHtml(item.title)} (${escapeHtml(item.file)}:${item.line})">`;
    html += `<span class="outline-label" dir="auto">${escapeHtml(item.title)}</span>`;
    html += fileTag;
    html += `<span class="outline-linenum">${item.line}</span>`;
    html += `</button>`;
  }
  treeEl.innerHTML = html;

  // Attach click handlers — navigate cross-file when needed.
  treeEl.querySelectorAll(".outline-item").forEach((el) => {
    el.onclick = async () => {
      const lineNum = parseInt(el.dataset.line, 10);
      const filePath = el.dataset.file;
      if (filePath && filePath !== S.currentFile) {
        await openFile(filePath);
      }
      jumpToOutlineLine(lineNum);
    };
  });

  // Highlight the section containing the current cursor
  highlightOutlineActive();
}

/**
 * Jump the editor to the given 1-based line number in the current file.
 *
 * @param {number} lineNum - 1-based line number to scroll to.
 */
function jumpToOutlineLine(lineNum) {
  if (!S.editorView) return;
  const totalLines = S.editorView.state.doc.lines;
  const clampedLine = Math.min(Math.max(lineNum, 1), totalLines);
  const line = S.editorView.state.doc.line(clampedLine);
  S.editorView.dispatch({
    selection: { anchor: line.from },
    effects: EditorView.scrollIntoView(line.from, { y: "center" }),
  });
  S.editorView.focus();
  highlightOutlineActive();
}

/**
 * Mark the outline item whose section the editor cursor is currently inside.
 * The active item is the last one whose line number is ≤ the cursor line.
 */
function highlightOutlineActive() {
  if (!S.editorView) return;
  const cursorLine = S.editorView.state.doc.lineAt(
    S.editorView.state.selection.main.head
  ).number;
  const items = document.querySelectorAll("#outline-tree .outline-item");
  let activeEl = null;
  items.forEach((el) => {
    el.classList.remove("active");
    el.removeAttribute("aria-current");
    // Only items from the currently open file are candidates for cursor-based highlight.
    if (el.dataset.file && el.dataset.file !== S.currentFile) return;
    const ln = parseInt(el.dataset.line, 10);
    if (ln <= cursorLine) activeEl = el;
  });
  if (activeEl) {
    activeEl.classList.add("active");
    activeEl.setAttribute("aria-current", "location");
  }
}

/** Debounce timer for outline refresh triggered by editor changes. */
let _outlineRefreshTimer = null;

/**
 * Schedule a deferred outline refresh (debounced at 500 ms).
 * Called on document edits so the outline stays in sync without live-parsing on every keystroke.
 */
function scheduleOutlineRefresh() {
  if (document.getElementById("sidebar-outline").style.display === "none") return;
  clearTimeout(_outlineRefreshTimer);
  _outlineRefreshTimer = setTimeout(() => renderOutline(), 500);
}

// ══════════════════════════════════════════
// Git
// ══════════════════════════════════════════
async function refreshGit() {
  try {
    // include_artifacts=1 returns both halves; the client groups them so the
    // commit can opt in explicitly (allow_artifacts) and never stages by
    // accident.
    const st = await api("GET",
      `/api/projects/${enc(S.projectName)}/git/status?include_artifacts=1`);
    if (!st.git) { return; }
    document.getElementById("git-branch").textContent =
      `${st.branch || "???"}` +
      (st.ahead ? ` \u2191${st.ahead}` : "") +
      (st.behind ? ` \u2193${st.behind}` : "");

    S.gitFiles = st.files || [];
    const sources = S.gitFiles.filter((f) => !isArtifact(f.path));
    const artifacts = S.gitFiles.filter((f) => isArtifact(f.path));

    const fd = document.getElementById("git-files");
    // Legacy diff view (sidebar widget) — keep hidden
    const legacyDiffView = document.getElementById("git-diff-view");
    fd.innerHTML = "";
    legacyDiffView.style.display = "none";
    legacyDiffView.innerHTML = "";

    if (S.gitFiles.length === 0) {
      fd.innerHTML = `<div style="padding:6px 14px;font-size:12px;color:var(--text-dim)">${t("no_changes")}</div>`;
      return;
    }

    for (const f of sources) fd.appendChild(_gitFileRow(f, true));
    if (artifacts.length > 0) fd.appendChild(_gitArtifactGroup(artifacts));
  } catch { /* git not available */ }
}

/** Build one git change row with a checkbox. */
function _gitFileRow(f, checked) {
  const cls = f.status === "??" ? "U" : f.status.includes("D") ? "D" : f.status.includes("A") ? "A" : "M";
  const div = document.createElement("div");
  div.className = "git-file";
  div.dataset.path = f.path;
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.checked = checked;
  cb.dataset.path = f.path;
  div.appendChild(cb);
  const statusSpan = document.createElement("span");
  statusSpan.className = `git-status ${cls}`;
  statusSpan.textContent = cls;
  div.appendChild(statusSpan);
  const nameSpan = document.createElement("button");
  nameSpan.type = "button";
  nameSpan.className = "git-file-name";
  nameSpan.dir = "ltr";
  nameSpan.textContent = f.path;
  nameSpan.title = f.path;
  div.appendChild(nameSpan);
  nameSpan.onclick = () => showGitDiff(f.path, div);
  return div;
}

/**
 * Build the collapsed build-artifact group. Artifact rows are disabled until
 * the group checkbox is explicitly ticked, which is also what makes doCommit
 * send `allow_artifacts: true`.
 */
function _gitArtifactGroup(artifacts) {
  const group = document.createElement("div");
  group.className = "git-artifacts";
  group.dataset.testid = "git-artifacts-group";

  const header = document.createElement("div");
  header.className = "git-artifacts-header";

  const disclose = document.createElement("button");
  disclose.type = "button";
  disclose.className = "git-artifacts-disclose";
  disclose.setAttribute("aria-expanded", "false");
  disclose.setAttribute("aria-controls", "git-artifacts-list");
  disclose.setAttribute("aria-label", t("build_artifacts"));
  disclose.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  header.appendChild(disclose);

  const include = document.createElement("input");
  include.type = "checkbox";
  include.id = "git-artifacts-toggle";
  include.dataset.testid = "git-artifacts-toggle";
  header.appendChild(include);

  const label = document.createElement("label");
  label.htmlFor = "git-artifacts-toggle";
  label.textContent = `${t("build_artifacts")} (${artifacts.length})`;
  header.appendChild(label);
  group.appendChild(header);

  const list = document.createElement("div");
  list.id = "git-artifacts-list";
  list.className = "git-artifacts-list";
  list.hidden = true;
  for (const f of artifacts) {
    const row = _gitFileRow(f, false);
    row.querySelector("input").disabled = true;
    list.appendChild(row);
  }
  group.appendChild(list);

  const setOpen = (open) => {
    list.hidden = !open;
    disclose.setAttribute("aria-expanded", open ? "true" : "false");
    disclose.classList.toggle("open", open);
  };
  disclose.onclick = () => setOpen(list.hidden);
  include.onchange = () => {
    list.querySelectorAll("input[type=checkbox]").forEach((cb) => {
      cb.disabled = !include.checked;
      cb.checked = include.checked;
    });
    if (include.checked) setOpen(true);
    else setOpen(false);
  };
  return group;
}

/**
 * Offer to add the artifact patterns to .gitignore and stop tracking any
 * tracked artifacts. Runs a dry run first and shows exactly what would change.
 */
async function ignoreArtifacts() {
  if (!S.projectName) return;
  let dry;
  try {
    dry = await api("POST",
      `/api/projects/${enc(S.projectName)}/git/ignore-artifacts`,
      { dry_run: true, untrack: true });
  } catch (err) {
    setStatus(err.message, "error");
    return;
  }
  const added = dry.gitignore?.added || [];
  const removed = dry.removed_from_index || [];
  if (added.length === 0 && removed.length === 0) {
    setStatus(t("ignore_none"), "info");
    showToast(t("ignore_none"), "info");
    return;
  }
  const preview = (items) => {
    const shown = items.slice(0, 12).map((item) => `<div>${escapeHtml(item)}</div>`).join("");
    const more = items.length > 12 ? `<div>…</div>` : "";
    return `<div class="ignore-preview">${shown}${more}</div>`;
  };
  const summary = t("ignore_confirm")
    .replace("{added}", String(added.length))
    .replace("{removed}", String(removed.length));
  showModal(t("stop_tracking_artifacts"),
    `<p style="margin-bottom:10px">${escapeHtml(summary)}</p>`
    + (added.length ? preview(added) : "")
    + (removed.length ? preview(removed) : ""),
    [
      { label: t("cancel"), action: closeModal },
      { label: t("apply"), primary: true, action: async () => {
        try {
          const r = await api("POST",
            `/api/projects/${enc(S.projectName)}/git/ignore-artifacts`,
            { dry_run: false, untrack: true });
          closeModal();
          const count = (r.removed_from_index || []).length;
          const msg = t("ignore_done").replace("{removed}", String(count));
          if (r.failed?.length) {
            setStatus(`${msg} · ${r.failed.length} failed`, "warning");
          } else {
            setStatus(msg, "success");
            showToast(msg, "success");
          }
          refreshGit();
        } catch (err) {
          setStatus(err.message, "error");
        }
      } },
    ]);
}

/** Uncheck the artifact group and re-check every source row. */
function selectGitSourcesOnly() {
  document.querySelectorAll("#git-files > .git-file input[type=checkbox]").forEach((cb) => {
    cb.checked = true;
  });
  const include = document.getElementById("git-artifacts-toggle");
  if (include) {
    include.checked = false;
    include.dispatchEvent(new Event("change"));
  }
  setStatus(t("sources_only"), "info");
}

// ── Diff pane helpers ──

let _diffRequestSequence = 0;
let _diffAbortController = null;

function _beginDiffRequest() {
  const id = ++_diffRequestSequence;
  if (_diffAbortController) _diffAbortController.abort();
  _diffAbortController = new AbortController();
  return { id, controller: _diffAbortController };
}

/** Open the diff pane in the editor area, hiding the editor container. */
function _openDiffPane() {
  document.getElementById("editor-container").style.display = "none";
  document.getElementById("diff-pane").classList.add("open");
}

/** Close the diff pane and restore the editor container. */
function closeDiffPane() {
  _diffRequestSequence += 1;
  if (_diffAbortController) _diffAbortController.abort();
  document.getElementById("diff-pane").classList.remove("open");
  document.getElementById("editor-container").style.display = "";
  document.querySelectorAll("#git-files .git-file").forEach((el) => el.classList.remove("active"));
  S._diffFilePath = null;
  // Ask CodeMirror to re-measure layout after the container becomes visible.
  if (S.editorView) S.editorView.requestMeasure();
}

/**
 * Render a unified-diff string into a table with old/new line numbers.
 *
 * @param {string} diffText  Raw unified diff text.
 * @param {HTMLElement} container  Element to append rendered rows into.
 */
function _renderDiffText(diffText, container) {
  if (!diffText || !diffText.trim()) return false;

  const table = document.createElement("table");
  table.className = "diff-table";

  const colgroup = document.createElement("colgroup");
  colgroup.innerHTML = '<col class="ln-old"><col class="ln-new"><col class="code">';
  table.appendChild(colgroup);

  const tbody = document.createElement("tbody");
  table.appendChild(tbody);

  const hunkRe = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;
  let oldLine = 0, newLine = 0;
  let hasContent = false;

  for (const rawLine of diffText.split("\n")) {
    // Skip diff file headers (--- a/... +++ b/...)
    if (rawLine.startsWith("--- ") || rawLine.startsWith("+++ ")) continue;
    if (rawLine.startsWith("diff --git") || rawLine.startsWith("index ")) continue;
    if (rawLine.startsWith("new file mode") || rawLine.startsWith("deleted file mode")) continue;

    const tr = document.createElement("tr");
    const tdOld = document.createElement("td");
    tdOld.className = "diff-ln";
    const tdNew = document.createElement("td");
    tdNew.className = "diff-ln";
    const tdCode = document.createElement("td");
    tdCode.className = "diff-code";

    const hunkMatch = rawLine.match(hunkRe);
    if (hunkMatch) {
      oldLine = parseInt(hunkMatch[1], 10);
      newLine = parseInt(hunkMatch[2], 10);
      tr.className = "diff-row-hunk";
      tdOld.textContent = "";
      tdNew.textContent = "";
      tdCode.textContent = rawLine;
      hasContent = true;
    } else if (rawLine.startsWith("+")) {
      tr.className = "diff-row-add";
      tdOld.textContent = "";
      tdNew.textContent = newLine++;
      tdCode.textContent = rawLine;
      hasContent = true;
    } else if (rawLine.startsWith("-")) {
      tr.className = "diff-row-del";
      tdOld.textContent = oldLine++;
      tdNew.textContent = "";
      tdCode.textContent = rawLine;
      hasContent = true;
    } else {
      tr.className = "diff-row-ctx";
      tdOld.textContent = oldLine > 0 ? oldLine++ : "";
      tdNew.textContent = newLine > 0 ? newLine++ : "";
      tdCode.textContent = rawLine;
    }

    tr.appendChild(tdOld);
    tr.appendChild(tdNew);
    tr.appendChild(tdCode);
    tbody.appendChild(tr);
  }

  if (hasContent) container.appendChild(table);
  return hasContent;
}

async function showGitDiff(filePath, activeEl) {
  const request = _beginDiffRequest();
  const projectName = S.projectName;
  document.querySelectorAll("#git-files .git-file").forEach((el) => el.classList.remove("active"));
  if (activeEl) activeEl.classList.add("active");

  S._diffFilePath = filePath;
  document.getElementById("diff-title").textContent = filePath;

  const content = document.getElementById("diff-content");
  content.innerHTML = `<div class="diff-no-changes" style="color:var(--text-dim)">${t("loading")}…</div>`;
  _openDiffPane();

  try {
    const resp = await fetch(
      `/api/projects/${enc(projectName)}/git/diff/${enc(filePath)}?format=json`,
      { signal: request.controller.signal },
    );
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (request.id !== _diffRequestSequence || projectName !== S.projectName) return;

    content.innerHTML = "";

    const hasBoth = data.staged && data.unstaged;
    const hasAny = (data.staged && data.staged.trim()) || (data.unstaged && data.unstaged.trim());

    if (!hasAny) {
      content.innerHTML = `<div class="diff-no-changes">${t("diff_no_changes")}</div>`;
      return;
    }

    // Render unstaged section.
    if (data.unstaged && data.unstaged.trim()) {
      if (hasBoth) {
        const hdr = document.createElement("div");
        hdr.className = "diff-section-header";
        hdr.textContent = t("diff_unstaged");
        content.appendChild(hdr);
      }
      _renderDiffText(data.unstaged, content);
    }

    // Render staged section.
    if (data.staged && data.staged.trim()) {
      if (hasBoth) {
        const hdr = document.createElement("div");
        hdr.className = "diff-section-header";
        hdr.textContent = t("diff_staged");
        content.appendChild(hdr);
      }
      _renderDiffText(data.staged, content);
    }

    // Handle pseudo-diff for untracked files: only the unstaged section.
    // If nothing rendered at all (e.g. truly empty), show friendly message.
    if (!content.querySelector("table, .diff-no-changes")) {
      content.innerHTML = `<div class="diff-no-changes">${t("diff_no_changes")}</div>`;
    }
  } catch (err) {
    if (err.name === "AbortError" || request.id !== _diffRequestSequence) return;
    content.innerHTML = `<div class="diff-no-changes" style="color:var(--red)">${escapeHtml(t("diff_load_failed"))}</div>`;
  }
}

async function doCommit() {
  // Only change rows carry a path; the artifact-group checkbox has none.
  const checkboxes = document.querySelectorAll("#git-files .git-file input[type=checkbox]");
  const selectedFiles = [...checkboxes]
    .filter((cb) => cb.checked && !cb.disabled && cb.dataset.path)
    .map((cb) => cb.dataset.path);
  const includesArtifacts = selectedFiles.some((path) => isArtifact(path));

  if (S.gitFiles && S.gitFiles.length > 0 && selectedFiles.length === 0) {
    setStatus(t("no_files_selected"), "warning");
    return;
  }

  const msgEl = document.getElementById("git-commit-msg");
  const msg = msgEl ? msgEl.value.trim() : "";
  if (!msg) {
    // Switch to git tab and focus the textarea
    switchSidebarTab("git");
    setTimeout(() => { msgEl?.focus(); }, 50);
    setStatus(t("commit_message"), "warning");
    return;
  }

  if (S.modified.has(S.currentFile)) await saveCurrentFile();
  const payload = {
    message: msg,
    files: selectedFiles.length ? selectedFiles : null,
  };
  // Artifacts travel only after an explicit opt-in; the backend rejects them
  // otherwise with a 400 artifacts_not_allowed envelope.
  if (includesArtifacts) payload.allow_artifacts = true;
  try {
    const r = await api("POST", `/api/projects/${enc(S.projectName)}/git/commit`, payload);
    setStatus(r.success ? t("committed") : r.message, r.success ? "success" : "error");
    if (r.success && msgEl) msgEl.value = "";
    refreshGit();
  } catch (err) {
    if (err.code === "artifacts_not_allowed") {
      const paths = err.detail?.paths || [];
      const detail = paths.length ? `: ${paths.join(", ")}` : "";
      setStatus(`${t("commit_artifacts_blocked")}${detail}`, "error");
    } else {
      setStatus(err.message, "error");
    }
  }
}

async function doPush() {
  setStatus(t("pushing"));
  const r = await api("POST", `/api/projects/${enc(S.projectName)}/git/push`);
  setStatus(r.success ? t("pushed") : r.message, r.success ? "success" : "error");
  refreshGit();
}

// ── Branch selector ──

let _branchDropdownCloser = null;

async function loadBranches() {
  try {
    return await api("GET", `/api/projects/${enc(S.projectName)}/git/branches`);
  } catch { return { current: "", local: [], remote: [] }; }
}

function toggleBranchDropdown() {
  const dd = document.getElementById("git-branch-dropdown");
  if (dd.style.display === "none") {
    showBranchDropdown();
  } else {
    dd.style.display = "none";
    if (_branchDropdownCloser) {
      document.removeEventListener("click", _branchDropdownCloser);
      _branchDropdownCloser = null;
    }
  }
}

async function showBranchDropdown() {
  const dd = document.getElementById("git-branch-dropdown");
  const list = document.getElementById("git-branch-list");
  dd.style.display = "block";
  list.innerHTML = `<div style="padding:8px 12px;font-size:12px;color:var(--text-dim)">${t("loading")}</div>`;

  const branches = await loadBranches();
  list.innerHTML = "";

  // Local branches
  if (branches.local.length > 0) {
    const label = document.createElement("div");
    label.className = "git-branch-section-label";
    label.textContent = t("local_branches");
    list.appendChild(label);

    for (const b of branches.local) {
      const item = document.createElement("div");
      item.className = "git-branch-item" + (b === branches.current ? " current" : "");

      const nameSpan = document.createElement("span");
      nameSpan.className = "branch-name";
      nameSpan.textContent = b;
      item.appendChild(nameSpan);

      if (b !== branches.current) {
        const wt = document.createElement("span");
        wt.className = "branch-worktree";
        wt.textContent = "⧉";
        wt.title = t("open_as_worktree");
        wt.onclick = (e) => {
          e.stopPropagation();
          dd.style.display = "none";
          openAsWorktree(b);
        };
        item.appendChild(wt);

        const del = document.createElement("span");
        del.className = "branch-delete";
        del.textContent = "✕";
        del.title = t("delete_branch");
        del.onclick = (e) => { e.stopPropagation(); deleteBranch(b); };
        item.appendChild(del);

        item.onclick = () => switchBranch(b);
      }
      list.appendChild(item);
    }
  }

  // Remote branches
  if (branches.remote.length > 0) {
    const label = document.createElement("div");
    label.className = "git-branch-section-label";
    label.textContent = t("remote_branches");
    list.appendChild(label);

    for (const b of branches.remote) {
      const item = document.createElement("div");
      item.className = "git-branch-item";
      const nameSpan = document.createElement("span");
      nameSpan.className = "branch-name";
      nameSpan.textContent = b;
      nameSpan.style.color = "var(--text-dim)";
      item.appendChild(nameSpan);
      // Extract local name from remote ref (e.g., "origin/feature" → "feature")
      const localName = b.includes("/") ? b.substring(b.indexOf("/") + 1) : b;
      item.style.cursor = "pointer";
      item.onclick = () => switchBranch(localName);
      list.appendChild(item);
    }
  }

  // Close on outside click
  if (_branchDropdownCloser) {
    document.removeEventListener("click", _branchDropdownCloser);
  }
  const closer = (e) => {
    if (!document.getElementById("git-branch-selector").contains(e.target)) {
      dd.style.display = "none";
      document.removeEventListener("click", closer);
      _branchDropdownCloser = null;
    }
  };
  _branchDropdownCloser = closer;
  setTimeout(() => document.addEventListener("click", closer), 0);
}

async function switchBranch(branch) {
  document.getElementById("git-branch-dropdown").style.display = "none";

  // Check for dirty state
  const st = await api("GET", `/api/projects/${enc(S.projectName)}/git/status`);
  if (st.files && st.files.length > 0) {
    showDirtyDialog(branch);
    return;
  }

  await doSwitchBranch(branch);
}

async function doSwitchBranch(branch, force = false) {
  setStatus(t("switching"));
  try {
    const result = await api("POST", `/api/projects/${enc(S.projectName)}/git/branches/switch`, { branch, force });
    if (result.success) {
      setStatus(`${t("branch_switched")} ${branch}`, "success");
      await refreshFiles();
      await refreshGit();
      if (S.currentFile) {
        openFile(S.currentFile);
      }
    } else {
      setStatus(result.message, "error");
    }
  } catch (e) {
    setStatus(e.message, "error");
  }
}

function showDirtyDialog(targetBranch) {
  const { dialog, close } = openDialog();
  dialog.innerHTML = `
    <h3>${t("dirty_working_tree")}</h3>
    <p>${t("dirty_working_tree_desc")}</p>
    <div class="git-dialog-buttons">
      <button class="sm" id="dirty-cancel">${t("cancel")}</button>
      <button class="sm" id="dirty-discard">${t("dirty_discard_and_switch")}</button>
      <button class="sm primary" id="dirty-stash">${t("dirty_stash_and_switch")}</button>
    </div>
  `;

  document.getElementById("dirty-cancel").onclick = close;

  document.getElementById("dirty-discard").onclick = async () => {
    close();
    await doSwitchBranch(targetBranch, true);
  };

  document.getElementById("dirty-stash").onclick = async () => {
    close();
    setStatus(t("stashing"));
    try {
      await api("POST", `/api/projects/${enc(S.projectName)}/git/stash`);
      await doSwitchBranch(targetBranch);
    } catch (e) {
      setStatus(e.message, "error");
    }
  };
}

async function createBranchDialog() {
  document.getElementById("git-branch-dropdown").style.display = "none";

  const { dialog, close } = openDialog();
  dialog.innerHTML = `
    <h3>${t("create_branch")}</h3>
    <div style="margin-bottom:12px">
      <label style="font-size:12px;color:var(--text-dim);display:block;margin-bottom:4px">${t("branch_name")}</label>
      <input type="text" id="new-branch-name" style="width:100%;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--bg);color:var(--text);font-size:13px;box-sizing:border-box" />
    </div>
    <div style="margin-bottom:16px">
      <label style="font-size:12px;color:var(--text-dim);display:block;margin-bottom:4px">${t("start_point")}</label>
      <input type="text" id="new-branch-start" style="width:100%;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--bg);color:var(--text);font-size:13px;box-sizing:border-box" placeholder="HEAD" />
    </div>
    <div class="git-dialog-buttons">
      <button class="sm" id="create-branch-cancel">${t("cancel")}</button>
      <button class="sm primary" id="create-branch-ok">${t("create_branch")}</button>
    </div>
  `;

  document.getElementById("new-branch-name").focus();
  document.getElementById("create-branch-cancel").onclick = close;

  document.getElementById("create-branch-ok").onclick = async () => {
    const name = document.getElementById("new-branch-name").value.trim();
    if (!name) return;
    const startPoint = document.getElementById("new-branch-start").value.trim() || undefined;
    close();
    try {
      const result = await api("POST", `/api/projects/${enc(S.projectName)}/git/branches`, { name, start_point: startPoint });
      if (result.success) {
        setStatus(`${t("branch_created")}: ${name}`, "success");
        await refreshFiles();
        await refreshGit();
      } else {
        setStatus(result.message, "error");
      }
    } catch (e) {
      setStatus(e.message, "error");
    }
  };

  // Allow Enter to submit
  document.getElementById("new-branch-name").onkeydown = (e) => {
    if (e.key === "Enter") document.getElementById("create-branch-ok").click();
  };
}

async function deleteBranch(name) {
  if (!confirm(t("confirm_delete_branch").replace("{name}", name))) return;
  try {
    const result = await api("DELETE", `/api/projects/${enc(S.projectName)}/git/branches/${enc(name)}`);
    if (result.success) {
      setStatus(`${t("branch_deleted")}: ${name}`, "success");
      // Refresh dropdown if open
      const dd = document.getElementById("git-branch-dropdown");
      if (dd.style.display !== "none") showBranchDropdown();
    } else {
      setStatus(result.message, "error");
    }
  } catch (e) {
    setStatus(e.message, "error");
  }
}

// ── Worktree management ──

let _worktreeListSequence = 0;

async function refreshWorktrees() {
  const requestId = ++_worktreeListSequence;
  const projectName = S.projectName;
  const list = document.getElementById("git-worktree-list");
  list.innerHTML = `<div style="padding:8px 12px;font-size:12px;color:var(--text-dim)">${t("loading")}</div>`;

  try {
    const worktrees = await api("GET", `/api/projects/${enc(projectName)}/git/worktrees`);
    if (requestId !== _worktreeListSequence || projectName !== S.projectName) return;
    list.innerHTML = "";

    if (worktrees.length <= 1) {
      list.innerHTML = `<div class="git-worktree-empty">${t("no_worktrees")}</div>`;
      return;
    }

    for (const wt of worktrees) {
      const current = wt.is_current === true;
      const item = document.createElement("div");
      item.className = "git-worktree-item" + (current ? " current" : "");

      const switchButton = document.createElement("button");
      switchButton.type = "button";
      switchButton.className = "git-worktree-switch";
      switchButton.disabled = current;
      switchButton.setAttribute("aria-pressed", current ? "true" : "false");
      switchButton.setAttribute("aria-label", `${t("worktree_switch")}: ${wt.branch}`);

      const info = document.createElement("span");
      info.style.cssText = "display:block;flex:1;min-width:0";

      const topRow = document.createElement("span");
      topRow.style.cssText = "display:flex;align-items:center;gap:6px";

      const branchSpan = document.createElement("span");
      branchSpan.className = "git-worktree-branch";
      branchSpan.textContent = wt.branch;
      topRow.appendChild(branchSpan);

      const headSpan = document.createElement("span");
      headSpan.className = "git-worktree-head";
      headSpan.textContent = wt.head;
      topRow.appendChild(headSpan);

      if (wt.is_main) {
        const badge = document.createElement("span");
        badge.className = "git-worktree-main-badge";
        badge.textContent = t("worktree_main");
        topRow.appendChild(badge);
      }

      info.appendChild(topRow);

      const pathSpan = document.createElement("span");
      pathSpan.className = "git-worktree-path";
      pathSpan.style.display = "block";
      pathSpan.textContent = wt.path;
      pathSpan.title = wt.path;
      info.appendChild(pathSpan);

      switchButton.appendChild(info);
      switchButton.onclick = () => {
        if (!current) switchWorktree(wt.path);
      };
      item.appendChild(switchButton);

      if (!wt.is_main) {
        const actions = document.createElement("div");
        actions.className = "git-worktree-actions";
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "✕";
        removeBtn.title = t("remove_worktree");
        removeBtn.onclick = (e) => { e.stopPropagation(); removeWorktree(wt.path, wt.branch); };
        actions.appendChild(removeBtn);
        item.appendChild(actions);
      }

      list.appendChild(item);
    }
  } catch (err) {
    if (requestId !== _worktreeListSequence || projectName !== S.projectName) return;
    list.innerHTML = `<div class="git-worktree-empty">${escapeHtml(err.message)}</div>`;
  }
}

async function switchWorktree(path) {
  // Check for unsaved editor changes before switching
  if (S.modified && S.modified.size > 0) {
    const action = await new Promise((resolve) => {
      let settled = false;
      const finish = (value) => { if (settled) return; settled = true; resolve(value); close(); };
      const { dialog, close } = openDialog(() => finish("cancel"));

      const title = document.createElement("h3");
      title.textContent = t("unsaved_changes");
      dialog.appendChild(title);

      const btns = document.createElement("div");
      btns.className = "git-dialog-buttons";

      const cancelBtn = document.createElement("button");
      cancelBtn.className = "sm";
      cancelBtn.textContent = t("cancel");
      cancelBtn.onclick = close;

      const discardBtn = document.createElement("button");
      discardBtn.className = "sm";
      discardBtn.textContent = t("discard_and_continue");
      discardBtn.onclick = () => finish("discard");

      const saveBtn = document.createElement("button");
      saveBtn.className = "sm primary";
      saveBtn.textContent = t("save_and_continue");
      saveBtn.onclick = () => finish("save");

      btns.appendChild(cancelBtn);
      btns.appendChild(discardBtn);
      btns.appendChild(saveBtn);
      dialog.appendChild(btns);
    });
    if (action === "cancel") return;
    if (action === "save") {
      try {
        await flushDirtyTabs();
      } catch (err) {
        setStatus(err.message, "error");
        return;
      }
    }
    if (action === "discard") S.modified.clear();
  }

  const projectName = S.projectName;
  const preferredFile = S.currentFile;
  const preferredMainFile = S.mainFile;
  setStatus(t("worktree_switching"));
  try {
    const result = await api("POST", `/api/projects/${enc(projectName)}/git/worktrees/switch`, { path });
    if (!result.success) {
      setStatus(result.message || t("worktree_switch_failed"), "error");
      return;
    }
    if (projectName !== S.projectName) return;
    const opened = await openProject(projectName, { flush: false, preferredFile, preferredMainFile });
    if (opened) setStatus(t("worktree_switched"), "success");
  } catch (e) {
    setStatus(e.message, "error");
  }
}

async function addWorktreeDialog() {
  let branches;
  try {
    branches = await loadBranches();
  } catch {
    setStatus("Failed to load branches", "error");
    return;
  }
  const availableBranches = branches.local.filter(b => b !== branches.current);
  const { dialog, close } = openDialog();

  // Title
  const title = document.createElement("h3");
  title.textContent = t("add_worktree").replace(/^\+\s*/, "");
  dialog.appendChild(title);

  // Branch select
  const selectDiv = document.createElement("div");
  selectDiv.style.cssText = "margin-bottom:12px";
  const selectLabel = document.createElement("label");
  selectLabel.style.cssText = "font-size:12px;color:var(--text-dim);display:block;margin-bottom:4px";
  selectLabel.textContent = t("select_branch");
  selectDiv.appendChild(selectLabel);

  const select = document.createElement("select");
  select.id = "worktree-branch-select";
  select.style.cssText = "width:100%;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--bg);color:var(--fg);font-size:13px;box-sizing:border-box";

  if (availableBranches.length === 0) {
    addOption(select, "", t("no_worktrees")).disabled = true;
  } else {
    for (const b of availableBranches) {
      addOption(select, b, b);
    }
  }
  selectDiv.appendChild(select);
  dialog.appendChild(selectDiv);

  // Buttons
  const btns = document.createElement("div");
  btns.className = "git-dialog-buttons";
  const cancelBtn = document.createElement("button");
  cancelBtn.className = "sm";
  cancelBtn.textContent = t("cancel");
  const okBtn = document.createElement("button");
  okBtn.className = "sm primary";
  okBtn.textContent = t("create_worktree");
  if (availableBranches.length === 0) okBtn.disabled = true;
  btns.appendChild(cancelBtn);
  btns.appendChild(okBtn);
  dialog.appendChild(btns);

  cancelBtn.onclick = close;
  okBtn.onclick = async () => {
    const branch = select.value;
    if (!branch) return;
    close();
    setStatus(t("loading"));
    try {
      const result = await api("POST", `/api/projects/${enc(S.projectName)}/git/worktrees`, { branch });
      if (result.success) {
        setStatus(`${t("worktree_created")}: ${branch}`, "success");
        await refreshWorktrees();
      } else {
        setStatus(result.message, "error");
      }
    } catch (e) {
      setStatus(e.message, "error");
    }
  };
}

async function removeWorktree(path, branchName) {
  const confirmed = await new Promise((resolve) => {
    let settled = false;
    const finish = (value) => { if (settled) return; settled = true; resolve(value); close(); };
    const { dialog, close } = openDialog(() => finish(false));

    const title = document.createElement("h3");
    title.textContent = t("confirm_remove_worktree").replace("{name}", branchName);
    dialog.appendChild(title);

    const btns = document.createElement("div");
    btns.className = "git-dialog-buttons";

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "sm";
    cancelBtn.textContent = t("cancel");

    const okBtn = document.createElement("button");
    okBtn.className = "sm primary";
    okBtn.textContent = t("remove_worktree");

    btns.appendChild(cancelBtn);
    btns.appendChild(okBtn);
    dialog.appendChild(btns);

    cancelBtn.onclick = () => finish(false);
    okBtn.onclick = () => finish(true);
  });
  if (!confirmed) return;

  try {
    const result = await api("DELETE", `/api/projects/${enc(S.projectName)}/git/worktrees`, { path });
    if (result.success) {
      setStatus(`${t("worktree_removed")}: ${branchName}`, "success");
      await refreshWorktrees();
    } else {
      setStatus(result.message, "error");
    }
  } catch (e) {
    setStatus(e.message, "error");
  }
}

async function openAsWorktree(branch) {
  setStatus(t("loading"));
  try {
    const result = await api("POST", `/api/projects/${enc(S.projectName)}/git/worktrees`, { branch });
    if (result.success) {
      setStatus(`${t("worktree_created")}: ${branch}`, "success");
      await switchWorktree(result.path);
      switchGitSubTab("versions");
    } else {
      setStatus(result.message, "error");
    }
  } catch (e) {
    setStatus(e.message, "error");
  }
}

function switchGitSubTab(tabName) {
  document.querySelectorAll(".git-sub-tab").forEach(b => {
    const on = b.dataset.gitTab === tabName;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
    b.tabIndex = on ? 0 : -1;
  });
  document.getElementById("git-changes-panel").style.display = tabName === "changes" ? "" : "none";
  document.getElementById("git-history-panel").style.display = tabName === "history" ? "" : "none";
  document.getElementById("git-versions-panel").style.display = tabName === "versions" ? "" : "none";
  if (tabName === "history") refreshGitLog();
  if (tabName === "versions") refreshWorktrees();
}

async function refreshGitLog() {
  if (!S.projectName) return;
  const list = document.getElementById("git-log-list");
  list.innerHTML = "";
  try {
    const commits = await api("GET", `/api/projects/${enc(S.projectName)}/git/log`);
    if (!commits.length) {
      list.innerHTML = `<div class="git-log-empty">${t("no_commits")}</div>`;
      return;
    }
    for (const c of commits) {
      const entry = document.createElement("button");
      entry.type = "button";
      entry.className = "git-log-entry";
      entry.innerHTML = `<span class="git-log-top"><span class="git-log-hash" dir="ltr">${escapeHtml(c.hash)}</span><span class="git-log-date">${escapeHtml(formatDate(c.date))}</span></span>`
        + `<span class="git-log-msg" dir="auto">${escapeHtml(c.message)}</span>`
        + `<span class="git-log-author" dir="auto">${escapeHtml(c.author)}</span>`;
      entry.onclick = () => showCommitDiff(c.hash);
      list.appendChild(entry);
    }
  } catch (err) {
    list.innerHTML = `<div class="git-log-empty">${escapeHtml(err.message)}</div>`;
  }
}

async function showCommitDiff(hash) {
  if (!S.projectName) return;
  const request = _beginDiffRequest();
  const projectName = S.projectName;
  _openDiffPane();
  document.getElementById("diff-title").textContent = hash;
  const content = document.getElementById("diff-content");
  content.innerHTML = `<div class="diff-no-changes">${t("loading")}</div>`;
  try {
    const resp = await fetch(
      `/api/projects/${enc(projectName)}/git/diff?commit=${encodeURIComponent(hash)}`,
      { signal: request.controller.signal },
    );
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    if (request.id !== _diffRequestSequence || projectName !== S.projectName) return;
    content.innerHTML = "";
    if (!text.trim()) {
      content.innerHTML = `<div class="diff-no-changes">${t("empty_commit")}</div>`;
      return;
    }
    _renderDiffText(text, content);
  } catch (err) {
    if (err.name === "AbortError" || request.id !== _diffRequestSequence) return;
    content.innerHTML = `<div class="diff-no-changes" style="color:var(--red)">${escapeHtml(t("diff_load_failed"))}</div>`;
  }
}

// ══════════════════════════════════════════
// New File / Folder (root level)
// ══════════════════════════════════════════
function showNewFileModal() {
  showNewFileInDirModal("");
}

function showNewFolderModal() {
  showNewFolderInDirModal("");
}

// ══════════════════════════════════════════
// Modal
// ══════════════════════════════════════════
function showModal(title, bodyHtml, buttons) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHtml;
  const actions = document.getElementById("modal-actions");
  actions.innerHTML = "";
  for (const b of buttons) {
    const btn = document.createElement("button");
    btn.textContent = b.label;
    if (b.primary) btn.className = "primary";
    btn.onclick = b.action;
    actions.appendChild(btn);
  }
  const overlay = document.getElementById("modal-overlay");
  overlay.style.display = "flex";
  overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
}

function closeModal() { document.getElementById("modal-overlay").style.display = "none"; }

// ══════════════════════════════════════════
// Keyboard Shortcuts
// ══════════════════════════════════════════

const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
const MOD = isMac ? "⌘" : "Ctrl";

function showShortcutsPopup() {
  const groupOrder = ["shortcut_editing", "shortcut_compile", "shortcut_navigation", "shortcut_git", "shortcut_pdf", "shortcut_layout", "shortcut_general"];
  const groups = {};
  for (const g of groupOrder) groups[g] = [];

  for (const [id, b] of Object.entries(keybindings)) {
    if (b.group && groups[b.group]) {
      const overrides = (S._globalSettings && S._globalSettings.keybindings) || {};
      groups[b.group].push({ id, keys: keybindingLabel(id), desc: t(b.desc), customized: !!overrides[id] });
    }
  }
  // Add non-rebindable entries
  groups["shortcut_pdf"].unshift({ id: "_synctex", keys: MOD + "+Click", desc: t("sc_synctex") });
  groups["shortcut_general"].push({ id: "_escape", keys: "Esc", desc: t("sc_close") });

  const container = document.getElementById("shortcuts-content");
  container.innerHTML = groupOrder.map(g => {
    const items = groups[g];
    if (!items.length) return "";
    return `
    <div class="shortcut-group">
      <div class="shortcut-group-title">${t(g)}</div>
      ${items.map(s => `
        <div class="shortcut-row${s.id.startsWith("_") ? "" : " rebindable"}" data-action="${s.id}">
          <span class="shortcut-desc">${s.desc}</span>
          <span class="shortcut-keys">${s.keys.split("+").map(k => `<kbd>${k}</kbd>`).join('<span>+</span>')}</span>
          ${s.customized ? `<button class="reset-btn" title="${t("reset_keybinding")}">&times;</button>` : ""}
        </div>
      `).join("")}
    </div>
  `;
  }).join("");

  container.querySelectorAll(".shortcut-row.rebindable").forEach(row => {
    row.onclick = (e) => {
      if (e.target.closest(".reset-btn")) { resetKeybinding(row.dataset.action); return; }
      startRebind(row.dataset.action, row);
    };
  });

  document.getElementById("shortcuts-popup").classList.add("open");
}

let _activeRebindCleanup = null;

function startRebind(actionId, row) {
  if (_activeRebindCleanup) _activeRebindCleanup();
  const keysSpan = row.querySelector(".shortcut-keys");
  const orig = keysSpan.innerHTML;
  keysSpan.innerHTML = '<kbd class="recording">' + t("press_new_key") + '</kbd>';
  row.classList.add("recording");

  function cleanup() {
    row.classList.remove("recording");
    document.removeEventListener("keydown", handler, true);
    _activeRebindCleanup = null;
  }

  _activeRebindCleanup = () => { keysSpan.innerHTML = orig; cleanup(); };

  function handler(e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.key === "Escape") { _activeRebindCleanup(); return; }
    if (["Control", "Meta", "Shift", "Alt"].includes(e.key)) return;

    const newBinding = { key: e.key };
    if (e.metaKey && !e.ctrlKey) newBinding.mod = true;
    else if (e.ctrlKey && !e.metaKey) {
      const origBinding = DEFAULT_KEYBINDINGS[actionId];
      if (origBinding && origBinding.ctrl) newBinding.ctrl = true;
      else newBinding.mod = true;
    } else if (e.ctrlKey || e.metaKey) newBinding.mod = true;
    if (e.shiftKey) newBinding.shift = true;
    if (e.altKey) newBinding.alt = true;

    // Conflict detection
    for (const [id, b] of Object.entries(keybindings)) {
      if (id === actionId) continue;
      const testEvt = { key: newBinding.key, ctrlKey: !!newBinding.mod || !!newBinding.ctrl, metaKey: !!newBinding.mod, shiftKey: !!newBinding.shift, altKey: !!newBinding.alt };
      if (matchesKeybinding(testEvt, id)) {
        const conflictDesc = t(b.desc);
        if (!confirm(`This combo is already used by "${conflictDesc}". Override?`)) {
          _activeRebindCleanup();
          return;
        }
        break;
      }
    }

    const overrides = (S._globalSettings && S._globalSettings.keybindings) || {};
    overrides[actionId] = newBinding;
    api("PUT", "/api/settings", { keybindings: overrides }).catch(err => {
      console.warn("Failed to save keybinding:", err.message);
    });
    S._globalSettings = S._globalSettings || {};
    S._globalSettings.keybindings = overrides;
    loadKeybindings(overrides);
    cleanup();
    showShortcutsPopup();
  }
  document.addEventListener("keydown", handler, true);
}

function resetKeybinding(actionId) {
  const overrides = (S._globalSettings && S._globalSettings.keybindings) || {};
  delete overrides[actionId];
  api("PUT", "/api/settings", { keybindings: overrides }).catch(err => {
    console.warn("Failed to save keybinding:", err.message);
  });
  S._globalSettings = S._globalSettings || {};
  S._globalSettings.keybindings = overrides;
  loadKeybindings(overrides);
  showShortcutsPopup();
}

// ══════════════════════════════════════════
// Word Count
// ══════════════════════════════════════════
async function showWordCount() {
  if (!S.projectName) return;

  const container = document.getElementById("wordcount-content");
  container.innerHTML = `<div style="text-align:center;padding:16px;color:var(--text-dim)">${t("wc_loading")}</div>`;
  document.getElementById("wordcount-popup").classList.add("open");

  try {
    const stats = await api("GET", `/api/projects/${enc(S.projectName)}/wordcount`);
    const rows = [
      { label: t("wc_words_in_text"), value: stats.words_in_text },
      { label: t("wc_words_in_headers"), value: stats.words_in_headers },
      { label: t("wc_words_outside_text"), value: stats.words_outside_text },
      { label: t("wc_words_in_captions"), value: stats.words_in_captions },
      { label: t("wc_math_inline"), value: stats.math_inline },
      { label: t("wc_math_display"), value: stats.math_display },
    ];
    container.innerHTML = rows.map(r => `
      <div class="wordcount-row">
        <span class="wc-label">${r.label}</span>
        <span class="wc-value">${r.value.toLocaleString()}</span>
      </div>
    `).join("") + `
      <div class="wordcount-row wc-total">
        <span class="wc-label">${t("wc_total")}</span>
        <span class="wc-value">${stats.total.toLocaleString()}</span>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div style="text-align:center;padding:16px;color:var(--red)">${t("wc_error")}: ${escapeHtml(err.message)}</div>`;
  }
}

// ══════════════════════════════════════════
// Deep links (#/<project>/<file>:<line>)
// ══════════════════════════════════════════

/**
 * Parse `#/<project>/<file>:<line>` into its parts. Returns null when the
 * hash is not a deep link.
 */
function parseDeepLink(hash) {
  if (!hash || !hash.startsWith("#/")) return null;
  const rest = hash.slice(2);
  const slash = rest.indexOf("/");
  if (slash <= 0) return null;
  let project;
  try {
    project = decodeURIComponent(rest.slice(0, slash));
  } catch {
    return null;
  }
  let filePart = rest.slice(slash + 1);
  let line = null;
  const lineMatch = filePart.match(/:(\d+)$/);
  if (lineMatch) {
    line = parseInt(lineMatch[1], 10);
    filePart = filePart.slice(0, lineMatch.index);
  }
  if (!project || !filePart) return null;
  let file;
  try {
    file = filePart.split("/").map(decodeURIComponent).join("/");
  } catch {
    return null;
  }
  if (!file) return null;
  return { project, file, line };
}

/** Replace the hash without adding a history entry or firing hashchange. */
function _setHash(hash) {
  const target = hash || (location.pathname + location.search);
  // `history` is the CodeMirror undo helper in this module; use the window
  // property explicitly.
  if (location.hash !== (hash || "")) {
    window.history.replaceState(null, "", target);
  }
}

function clearDeepLink() {
  _setHash("");
}

function writeDeepLink(filePath, line = 1) {
  if (!S.projectName || !filePath) return;
  const project = encodeURIComponent(S.projectName);
  const file = filePath.split("/").map(encodeURIComponent).join("/");
  _setHash(`#/${project}/${file}:${line}`);
}

let _deepLinkTimer = null;

function activeEditor() {
  const entry = S.activeTab ? S.editors.get(S.activeTab) : null;
  return entry ? entry.view : null;
}

function lineFromCursor(view) {
  return view.state.doc.lineAt(view.state.selection.main.head).number;
}

function lineFromViewport(view) {
  const block = view.lineBlockAtHeight(Math.max(0, view.scrollDOM.scrollTop + 4));
  return view.state.doc.lineAt(block.from).number;
}

/** Debounced hash refresh from the active editor's cursor or viewport top. */
function scheduleDeepLinkUpdate(useViewport = false, delay = 400) {
  clearTimeout(_deepLinkTimer);
  _deepLinkTimer = setTimeout(() => {
    const view = activeEditor();
    const listView = document.getElementById("project-list-view");
    if (!view || !S.currentFile || !S.projectName) return;
    if (listView && listView.style.display !== "none") return;
    writeDeepLink(S.currentFile, useViewport ? lineFromViewport(view) : lineFromCursor(view));
  }, delay);
}

/** Open a parsed deep link, falling back to the project list on failure. */
async function applyDeepLink(link, projectNames) {
  let names = projectNames;
  if (!names) {
    try {
      names = (await api("GET", "/api/projects")).map((p) => p.name);
    } catch {
      names = [];
    }
  }
  if (!names.includes(link.project)) {
    clearDeepLink();
    await showProjectList();
    const msg = t("deep_link_project_missing").replace("{name}", link.project);
    S._deepLinkNotice = msg;
    setStatus(msg, "warning");
    return false;
  }
  // The project list may be visible while S.projectName still holds the last
  // project (e.g. after a failed deep link); reopen so the editor shows.
  const listVisible =
    document.getElementById("project-list-view").style.display !== "none";
  if (S.projectName !== link.project || listVisible) await openProject(link.project);
  if (!(S.files || []).includes(link.file)) {
    clearDeepLink();
    await showProjectList();
    const msg = t("deep_link_file_missing").replace("{file}", link.file);
    S._deepLinkNotice = msg;
    setStatus(msg, "warning");
    return false;
  }
  await openFileAtLine(link.file, link.line || 1);
  return true;
}

async function handleHashChange() {
  if (S.mode !== "multi" || !S._ready) return;
  const link = parseDeepLink(location.hash);
  if (!link) return;
  await applyDeepLink(link);
}

async function copyDeepLink() {
  const view = activeEditor();
  if (view && S.currentFile) {
    writeDeepLink(S.currentFile, lineFromCursor(view));
  }
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    setStatus(t("link_copied"), "success");
    showToast(t("link_copied"), "success");
  } catch {
    setStatus(url, "warning");
  }
}

// ══════════════════════════════════════════
// Token authentication (401 on first /api/mode)
// ══════════════════════════════════════════
function showAuthPrompt() {
  const loading = document.getElementById("loading-overlay");
  if (loading) loading.classList.add("hidden");
  const prompt = document.getElementById("auth-prompt");
  if (!prompt) return;
  prompt.classList.add("open");
  const input = document.getElementById("auth-token");
  if (input) setTimeout(() => input.focus(), 0);
}

async function submitAuthToken(event) {
  event.preventDefault();
  const input = document.getElementById("auth-token");
  const errorEl = document.getElementById("auth-error");
  const submit = document.getElementById("auth-submit");
  if (!input || !input.value) return;
  const token = input.value;
  // Clear the field immediately; the secret lives only in this local.
  input.value = "";
  errorEl.hidden = true;
  submit.disabled = true;
  try {
    // The token goes straight to the server; it is never stored in JS state,
    // localStorage, or the URL.
    await api("POST", "/api/auth/session", { token });
    window.location.reload();
  } catch (err) {
    input.value = "";
    errorEl.textContent = err.status === 401 ? t("auth_invalid") : err.message;
    errorEl.hidden = false;
    input.focus();
  } finally {
    submit.disabled = false;
  }
}

function clearApiTokenInput() {
  const input = document.getElementById("api-token-input");
  input.value = "";
  input.type = "password";
  syncApiAuthSaveState();
}

function syncApiAuthSaveState() {
  const toggle = document.getElementById("api-auth-toggle");
  const input = document.getElementById("api-token-input");
  document.getElementById("btn-api-auth-save").disabled =
    toggle.disabled || (toggle.checked && !input.value.trim());
}

/** Load panel-managed auth state without reading back the token. */
async function loadApiInfo() {
  const stateEl = document.getElementById("api-auth-state");
  const toggle = document.getElementById("api-auth-toggle");
  const logout = document.getElementById("btn-api-logout");
  try {
    const state = await api("GET", "/api/auth/settings");
    const launchManaged = state.source === "launch";
    toggle.checked = state.enabled;
    toggle.disabled = launchManaged;
    document.getElementById("btn-api-auth-save").disabled = launchManaged;
    document.getElementById("btn-api-token-generate").disabled = launchManaged;
    document.getElementById("api-token-input").disabled = launchManaged;
    stateEl.textContent = launchManaged ? t("api_auth_launch_managed") : t("api_auth_panel_managed");
    stateEl.dataset.state = state.enabled ? "token" : "none";
    logout.hidden = !state.enabled;
    document.getElementById("api-token-row").hidden = launchManaged || !toggle.checked;
    document.getElementById("api-token-hint").hidden = launchManaged || !toggle.checked;
    syncApiAuthSaveState();
  } catch (err) {
    stateEl.textContent = err.status === 401 ? t("auth_token_required") : err.message;
    stateEl.dataset.state = "error";
    toggle.disabled = true;
    logout.hidden = true;
    syncApiAuthSaveState();
  }
}

function generateApiToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const token = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const input = document.getElementById("api-token-input");
  input.value = token;
  input.type = "text";
  input.focus();
  input.select();
  const hint = document.getElementById("api-token-hint");
  hint.textContent = t("api_token_generated");
  hint.hidden = false;
  syncApiAuthSaveState();
}

async function saveApiAuth() {
  const toggle = document.getElementById("api-auth-toggle");
  const input = document.getElementById("api-token-input");
  const save = document.getElementById("btn-api-auth-save");
  save.disabled = true;
  try {
    await api("PUT", "/api/auth/settings", {
      enabled: toggle.checked,
      token: toggle.checked ? input.value : "",
    });
    clearApiTokenInput();
    await loadApiInfo();
    setStatus(t("saved"), "success");
  } catch (err) {
    setStatus(`${t("api_auth_save_failed")}: ${err.message}`, "error");
  } finally {
    syncApiAuthSaveState();
  }
}

function setupApiAuthPanel() {
  document.getElementById("api-auth-toggle").addEventListener("change", (event) => {
    const enabled = event.target.checked;
    document.getElementById("api-token-row").hidden = !enabled;
    document.getElementById("api-token-hint").hidden = !enabled;
    if (enabled) document.getElementById("api-token-input").focus();
    else clearApiTokenInput();
    syncApiAuthSaveState();
  });
  document.getElementById("api-token-input").addEventListener("input", syncApiAuthSaveState);
  document.getElementById("btn-api-token-generate").onclick = generateApiToken;
  document.getElementById("btn-api-auth-save").onclick = saveApiAuth;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") clearApiTokenInput();
  });
}

// ══════════════════════════════════════════
// Quick Open / command palette (Ctrl+P)
// ══════════════════════════════════════════
const QO = {
  matches: [],     // files: [{path, indices, score}] or actions: [{label, run, ...}]
  active: 0,       // active row index
  maxResults: 50,
  mode: "files",   // "files" or "actions"
  projects: [],    // cached project list for the switch-project actions
  returnFocus: null,
};

/**
 * Score a path against a query using subsequence fuzzy match.
 *
 * Returns null when the query is not a subsequence of the path; otherwise
 * an object {indices, score}. Higher scores rank earlier.
 */
function quickOpenScore(query, path) {
  if (!query) return { indices: [], score: 0 };
  const q = query.toLowerCase();
  const p = path.toLowerCase();
  const indices = [];
  let qi = 0;
  let score = 0;
  let lastMatchPos = -2;
  let consecutive = 0;
  const basenameStart = path.lastIndexOf("/") + 1;
  for (let i = 0; i < p.length && qi < q.length; i++) {
    if (p[i] === q[qi]) {
      indices.push(i);
      let bonus = 1;
      const prevCh = i > 0 ? p[i - 1] : "/";
      if (prevCh === "/") bonus += 25;
      else if (prevCh === "_" || prevCh === "-" || prevCh === "." || prevCh === " ") bonus += 10;
      if (i >= basenameStart) bonus += 6;
      if (lastMatchPos === i - 1) {
        consecutive++;
        bonus += 15 * consecutive;
      } else {
        consecutive = 0;
      }
      score += bonus;
      lastMatchPos = i;
      qi++;
    }
  }
  if (qi < q.length) return null;
  // Shorter paths win on ties
  score -= path.length * 0.1;
  return { indices, score };
}

function quickOpenFilter(query) {
  const files = S.files || [];
  const trimmed = query.trim();
  if (!trimmed) {
    // Empty query: tabs first (recent), then all files alphabetically
    const tabSet = new Set(S.tabs || []);
    const head = (S.tabs || []).slice();
    const tail = files.filter((f) => !tabSet.has(f)).sort();
    return [...head, ...tail].slice(0, QO.maxResults).map((path) => ({
      path,
      indices: [],
      score: 0,
    }));
  }
  const scored = [];
  for (const path of files) {
    const r = quickOpenScore(trimmed, path);
    if (r) scored.push({ path, indices: r.indices, score: r.score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, QO.maxResults);
}

/** Build the command-palette action list for the current app state. */
function quickOpenActions() {
  const actions = [];
  const addButtonAction = (id) => {
    const el = document.getElementById(id);
    if (!el || el.hidden || el.style.display === "none") return;
    const label = el.dataset.i18n
      ? t(el.dataset.i18n)
      : el.getAttribute("aria-label") || el.title || el.textContent.trim();
    if (label) actions.push({ label, run: () => el.click() });
  };

  if (S.mode === "multi") {
    for (const p of QO.projects) {
      actions.push({
        label: t("action_switch_project").replace("{name}", p.name),
        hint: t("projects"),
        run: () => openProject(p.name),
      });
    }
    actions.push({ label: t("action_home"), run: () => goHome() });
  }

  ["btn-open-folder", "btn-new-project", "btn-view-grid", "btn-view-list"].forEach(addButtonAction);

  if (S.projectName) {
    actions.push({
      label: t("action_toggle_pdf"),
      run: () => {
        if (MOBILE_QUERY.matches) {
          setMobilePane(S.mobilePane === "pdf" ? "editor" : "pdf");
        } else {
          setLayout(S.layoutMode === "pdf" ? "split" : "pdf");
        }
      },
    });
    actions.push({ label: t("action_toggle_log"), run: () => toggleLog() });
    actions.push({ label: t("action_compile"), run: () => compile() });
    actions.push({ label: t("action_toggle_sidebar"), run: () => toggleSidebar() });
    actions.push({ label: t("action_copy_link"), run: () => copyDeepLink() });

    // Expose the same controls from the palette, including actions relocated
    // into overflow menus. IDs keep this list independent of visual placement.
    [
      "btn-save", "btn-clean", "btn-export-zip",
      "tab-files", "tab-git", "tab-search", "tab-outline",
      "btn-artifact-toggle", "btn-collapse-all", "btn-search-file",
      "btn-upload-file", "btn-new-folder", "btn-new-file",
      "git-tab-changes", "git-tab-history", "git-tab-versions",
      "git-branch-btn", "btn-git-refresh", "btn-git-create-branch",
      "btn-git-select-sources", "btn-git-commit-selected", "btn-git-push",
      "btn-git-ignore-artifacts", "btn-git-add-worktree",
      "btn-locate-file", "btn-close-file", "btn-diff-refresh", "btn-diff-close",
      "btn-pdf-prev", "btn-pdf-next", "btn-pdf-zoom-out", "btn-pdf-zoom-in",
      "btn-pdf-zoom-fit", "btn-pdf-zoom-comfort", "btn-pdf-refresh", "btn-pdf-search",
      "btn-wordcount", "btn-shortcuts",
    ].forEach(addButtonAction);
  }
  actions.push({
    label: t("action_settings"),
    run: () => document.getElementById("btn-settings").click(),
  });
  actions.push({
    label: t("action_api_docs"),
    run: () => window.open("/api/schema", "_blank", "noopener"),
  });
  return actions;
}

/** Fuzzy-filter the action list with the same scorer as files. */
function quickOpenFilterActions(query) {
  const actions = quickOpenActions();
  const q = query.trim();
  if (!q) return actions.map((a) => ({ ...a, indices: [], score: 0 }));
  const scored = [];
  for (const action of actions) {
    const r = quickOpenScore(q, action.label);
    if (r) scored.push({ ...action, indices: r.indices, score: r.score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, QO.maxResults);
}

function _qoHighlight(text, indices, offset = 0) {
  if (!indices.length) return escapeHtml(text);
  const set = new Set(indices.map((i) => i - offset));
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = escapeHtml(text[i]);
    out += set.has(i) ? `<span class="qo-match">${ch}</span>` : ch;
  }
  return out;
}

/** Keep the combobox's aria-activedescendant in sync with the active row. */
function updateQuickOpenAria() {
  const input = document.getElementById("quick-open-input");
  const overlay = document.getElementById("quick-open-overlay");
  if (!input || !overlay) return;
  const open = overlay.classList.contains("open");
  input.setAttribute("aria-expanded", open ? "true" : "false");
  if (open && QO.matches.length) {
    input.setAttribute("aria-activedescendant", `qo-opt-${QO.active}`);
  } else {
    input.removeAttribute("aria-activedescendant");
  }
}

function renderQuickOpenResults() {
  const container = document.getElementById("quick-open-results");
  if (!QO.matches.length) {
    let msg;
    if (QO.mode === "actions") msg = t("quick_open_no_actions");
    else if (!S.projectName) msg = t("quick_open_no_project");
    else msg = t("quick_open_no_results");
    container.innerHTML = `<div class="qo-empty">${msg}</div>`;
    updateQuickOpenAria();
    return;
  }
  if (QO.active >= QO.matches.length) QO.active = QO.matches.length - 1;
  if (QO.active < 0) QO.active = 0;
  const html = QO.matches.map((m, idx) => {
    const cls = `qo-row${idx === QO.active ? " active" : ""}`;
    const selected = idx === QO.active ? "true" : "false";
    if (QO.mode === "actions") {
      return `<div class="${cls}" role="option" id="qo-opt-${idx}" aria-selected="${selected}" data-idx="${idx}">
        <span class="qo-name">${_qoHighlight(m.label, m.indices)}</span>
        ${m.hint ? `<span class="qo-hint">${escapeHtml(m.hint)}</span>` : ""}
      </div>`;
    }
    const slash = m.path.lastIndexOf("/");
    const name = slash >= 0 ? m.path.slice(slash + 1) : m.path;
    const dir = slash >= 0 ? m.path.slice(0, slash + 1) : "";
    const nameHtml = _qoHighlight(name, m.indices, slash + 1);
    const dirHtml = dir ? _qoHighlight(dir, m.indices, 0) : "";
    return `<div class="${cls}" role="option" id="qo-opt-${idx}" aria-selected="${selected}" data-idx="${idx}" data-path="${escapeHtml(m.path)}">
      <span class="qo-name">${nameHtml}</span>
      <span class="qo-dir">${dirHtml}</span>
    </div>`;
  }).join("");
  container.innerHTML = html;
  const activeEl = container.querySelector(".qo-row.active");
  if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  updateQuickOpenAria();
}

function quickOpenUpdate(value) {
  QO.mode = value.startsWith(">") ? "actions" : "files";
  const query = QO.mode === "actions" ? value.slice(1) : value;
  QO.matches = QO.mode === "actions"
    ? quickOpenFilterActions(query)
    : quickOpenFilter(query);
  QO.active = 0;
  const input = document.getElementById("quick-open-input");
  if (input) {
    input.placeholder = QO.mode === "actions"
      ? t("quick_open_actions_placeholder")
      : t("quick_open_placeholder");
  }
  renderQuickOpenResults();
}

function openQuickOpen(prefix = "") {
  const overlay = document.getElementById("quick-open-overlay");
  const input = document.getElementById("quick-open-input");
  if (!overlay || !input) return;
  const active = document.activeElement;
  const menu = active?.closest(".overflow-menu");
  QO.returnFocus = menu
    ? document.getElementById(menu.id === "toolbar-more-menu" ? "btn-toolbar-more" : "btn-project-more")
    : active;
  closeOverflowMenus();
  // Show and focus synchronously: a fetch before this point would send the
  // first keystrokes into the editor.
  input.value = prefix;
  overlay.classList.add("open");
  quickOpenUpdate(prefix);
  input.focus();
  if (S.mode === "multi") {
    // Refresh the project list in the background; keep the typed query.
    api("GET", "/api/projects").then((projects) => {
      QO.projects = projects;
      if (overlay.classList.contains("open") && QO.mode === "actions") {
        quickOpenUpdate(input.value);
      }
    }).catch(() => { /* keep the cached list */ });
  }
}

function closeQuickOpen() {
  const overlay = document.getElementById("quick-open-overlay");
  if (!overlay || !overlay.classList.contains("open")) return;
  overlay.classList.remove("open");
  const input = document.getElementById("quick-open-input");
  input.blur();
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
  const returnFocus = QO.returnFocus;
  QO.returnFocus = null;
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
}

function quickOpenPick(idx) {
  const match = QO.matches[idx];
  if (!match) return;
  const mode = QO.mode;
  closeQuickOpen();
  if (mode === "actions") {
    match.run();
    return;
  }
  openFile(match.path);
}

function setupQuickOpen() {
  const overlay = document.getElementById("quick-open-overlay");
  const input = document.getElementById("quick-open-input");
  const results = document.getElementById("quick-open-results");

  input.addEventListener("input", () => quickOpenUpdate(input.value));

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      QO.active = Math.min(QO.active + 1, QO.matches.length - 1);
      renderQuickOpenResults();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      QO.active = Math.max(QO.active - 1, 0);
      renderQuickOpenResults();
    } else if (e.key === "Enter") {
      e.preventDefault();
      quickOpenPick(QO.active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeQuickOpen();
    }
  });

  results.addEventListener("click", (e) => {
    const row = e.target.closest(".qo-row");
    if (!row) return;
    quickOpenPick(parseInt(row.dataset.idx, 10));
  });

  results.addEventListener("mousemove", (e) => {
    const row = e.target.closest(".qo-row");
    if (!row) return;
    const idx = parseInt(row.dataset.idx, 10);
    if (idx !== QO.active) {
      QO.active = idx;
      renderQuickOpenResults();
    }
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeQuickOpen();
  });
}


// ══════════════════════════════════════════
// Keybinding Registry
// ══════════════════════════════════════════

const DEFAULT_KEYBINDINGS = {
  save:           { key: "s", mod: true, desc: "sc_save", group: "shortcut_editing" },
  find:           { key: "f", mod: true, desc: "sc_find", group: "shortcut_editing", context: "editor" },
  replace:        { key: "h", mod: true, desc: "sc_replace", group: "shortcut_editing" },
  compile:        { key: "Enter", mod: true, desc: "sc_compile", group: "shortcut_compile" },
  toggle_log:     { key: "`", mod: true, desc: "sc_toggle_log", group: "shortcut_compile" },
  quick_open:     { key: "p", mod: true, desc: "sc_quick_open", group: "shortcut_navigation" },
  toggle_sidebar: { key: "b", mod: true, desc: "sc_toggle_sidebar", group: "shortcut_navigation" },
  files_tab:      { key: "E", mod: true, shift: true, desc: "sc_files_tab", group: "shortcut_navigation" },
  git_tab:        { key: "G", mod: true, shift: true, desc: "sc_git_tab", group: "shortcut_navigation" },
  search_tab:     { key: "F", mod: true, shift: true, desc: "sc_search_tab", group: "shortcut_navigation" },
  outline_tab:    { key: "O", mod: true, shift: true, desc: "sc_outline_tab", group: "shortcut_navigation" },
  next_tab:       { key: "Tab", ctrl: true, desc: "sc_next_tab", group: "shortcut_navigation" },
  prev_tab:       { key: "Tab", ctrl: true, shift: true, desc: "sc_prev_tab", group: "shortcut_navigation" },
  close_tab:      { key: "w", mod: true, desc: "sc_close_tab", group: "shortcut_navigation" },
  commit:         { key: "C", mod: true, shift: true, alt: true, desc: "sc_commit", group: "shortcut_git" },
  push:           { key: "P", mod: true, shift: true, alt: true, desc: "sc_push", group: "shortcut_git" },
  forward_search: { key: "Enter", mod: true, shift: true, desc: "sc_forward_search", group: "shortcut_pdf" },
  pdf_search:     { key: "f", mod: true, desc: "sc_pdf_search", group: "shortcut_pdf", context: "pdf" },
  layout_editor:  { key: "1", mod: true, shift: true, desc: "sc_layout_editor", group: "shortcut_layout" },
  layout_split:   { key: "2", mod: true, shift: true, desc: "sc_layout_split", group: "shortcut_layout" },
  layout_pdf:     { key: "3", mod: true, shift: true, desc: "sc_layout_pdf", group: "shortcut_layout" },
  shortcuts:      { key: "/", mod: true, desc: "sc_shortcuts", group: "shortcut_general" },
};

let keybindings = {};

function loadKeybindings(overrides) {
  keybindings = {};
  for (const [id, def] of Object.entries(DEFAULT_KEYBINDINGS)) {
    if (overrides[id]) {
      const o = overrides[id];
      const pick = {};
      for (const k of ["key", "mod", "shift", "alt", "ctrl"]) {
        if (o[k] !== undefined) pick[k] = o[k];
      }
      keybindings[id] = { ...def, ...pick };
    } else {
      keybindings[id] = { ...def };
    }
  }
}

function keybindingLabel(id) {
  const b = keybindings[id] || DEFAULT_KEYBINDINGS[id];
  if (!b) return "";
  const parts = [];
  if (b.mod) parts.push(MOD);
  if (b.ctrl && !b.mod) parts.push("Ctrl");
  if (b.shift) parts.push("Shift");
  if (b.alt) parts.push("Alt");
  parts.push(b.key === " " ? "Space" : b.key);
  return parts.join("+");
}

function matchesKeybinding(e, id) {
  const b = keybindings[id];
  if (!b) return false;
  const mod = b.mod ? (e.ctrlKey || e.metaKey) : (b.ctrl ? e.ctrlKey : false);
  if ((b.mod || b.ctrl) && !mod) return false;
  if (!(b.mod || b.ctrl) && (e.ctrlKey || e.metaKey)) return false;
  if (!!b.shift !== e.shiftKey) return false;
  if (!!b.alt !== e.altKey) return false;
  return e.key === b.key || e.key.toLowerCase() === b.key.toLowerCase();
}

// Remember the last workspace region the user interacted with, so Ctrl/Cmd+F
// can pick the search that matches the active pane even when focus stays on
// <body> (for example after a PDF text drag or a canvas click).
let _lastSearchRegion = "editor";

function _searchRegionOf(el) {
  if (!el || typeof el.closest !== "function") return null;
  if (el.closest("#sidebar")) return "sidebar";
  if (el.closest("#pdf-pane")) return "pdf";
  if (el.closest("#editor-pane")) return "editor";
  return null;
}

function _trackSearchRegion(el) {
  const region = _searchRegionOf(el);
  if (region) _lastSearchRegion = region;
}

function getSearchRegion() {
  const active = _searchRegionOf(document.activeElement);
  if (active === "sidebar") return "sidebar";
  const editorPane = document.getElementById("editor-pane");
  const pdfPane = document.getElementById("pdf-pane");
  if (editorPane && editorPane.classList.contains("hidden")) return "pdf";
  if (pdfPane && pdfPane.classList.contains("collapsed")) return "editor";
  if (active) return active;
  if (_lastSearchRegion === "sidebar") {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar || sidebar.classList.contains("collapsed")) return "editor";
  }
  return _lastSearchRegion;
}

function openSidebarSearch() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar && sidebar.classList.contains("collapsed")) toggleSidebar();
  switchSidebarTab("search");
  const input = document.getElementById("project-search-input");
  if (input) {
    input.focus();
    input.select();
  }
}

function openContextSearch() {
  const region = getSearchRegion();
  if (region === "pdf") {
    openPdfSearch();
  } else if (region === "sidebar") {
    openSidebarSearch();
  } else if (S.editorView) {
    openSearchPanel(S.editorView);
    localizeCodeMirrorSearch();
  } else if (S.pdfDoc) {
    openPdfSearch();
  }
}

function setupKeybindings() {
  const settings = S._globalSettings || {};
  loadKeybindings(settings.keybindings || {});

  document.addEventListener("pointerdown", (e) => _trackSearchRegion(e.target), true);
  document.addEventListener("focusin", (e) => _trackSearchRegion(e.target), true);

  // Capture phase: intercept Find before CodeMirror's search keymap or the
  // browser's own find bar can handle it.
  document.addEventListener("keydown", (e) => {
    if (!matchesKeybinding(e, "find") && !matchesKeybinding(e, "pdf_search")) return;
    e.preventDefault();
    e.stopPropagation();
    openContextSearch();
  }, true);

  document.addEventListener("keydown", (e) => {
    if (matchesKeybinding(e, "save")) { e.preventDefault(); saveCurrentFile(); return; }
    if (matchesKeybinding(e, "forward_search")) { e.preventDefault(); syncTexForwardSearch(); return; }
    if (matchesKeybinding(e, "compile")) { e.preventDefault(); compile(); return; }
    if (matchesKeybinding(e, "files_tab")) { e.preventDefault(); switchSidebarTab("files"); return; }
    if (matchesKeybinding(e, "git_tab")) { e.preventDefault(); switchSidebarTab("git"); return; }
    if (matchesKeybinding(e, "search_tab")) { e.preventDefault(); switchSidebarTab("search"); return; }
    if (matchesKeybinding(e, "outline_tab")) { e.preventDefault(); switchSidebarTab("outline"); return; }
    if (matchesKeybinding(e, "commit")) { e.preventDefault(); doCommit(); return; }
    if (matchesKeybinding(e, "push")) { e.preventDefault(); doPush(); return; }
    if (matchesKeybinding(e, "shortcuts")) { e.preventDefault(); showShortcutsPopup(); return; }
    if (matchesKeybinding(e, "toggle_log")) { e.preventDefault(); toggleLog(); return; }
    if (matchesKeybinding(e, "toggle_sidebar")) { e.preventDefault(); toggleSidebar(); return; }
    if (matchesKeybinding(e, "replace")) {
      e.preventDefault();
      if (S.editorView) {
        openSearchPanel(S.editorView);
        localizeCodeMirrorSearch();
      }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "p") {
      e.preventDefault();
      openQuickOpen(">");
      return;
    }
    if (matchesKeybinding(e, "quick_open")) { e.preventDefault(); openQuickOpen(); return; }
    if (matchesKeybinding(e, "layout_editor")) { e.preventDefault(); setLayout("editor"); return; }
    if (matchesKeybinding(e, "layout_split")) { e.preventDefault(); setLayout("split"); return; }
    if (matchesKeybinding(e, "layout_pdf")) { e.preventDefault(); setLayout("pdf"); return; }
    if (matchesKeybinding(e, "close_tab")) {
      if (S.activeTab) { e.preventDefault(); closeTab(S.activeTab); }
      return;
    }
    const isPrev = matchesKeybinding(e, "prev_tab");
    if (isPrev || matchesKeybinding(e, "next_tab")) {
      e.preventDefault();
      cycleTabs(isPrev ? -1 : 1);
      return;
    }
    if (e.key === "Escape") { closePdfSearch(); closeModal(); closeContextMenu(); closeQuickOpen(); document.getElementById("settings-popup").classList.remove("open"); document.getElementById("shortcuts-popup").classList.remove("open"); document.getElementById("wordcount-popup").classList.remove("open"); if (document.getElementById("diff-pane").classList.contains("open")) closeDiffPane(); }
  });
}

// ══════════════════════════════════════════
// Wire up buttons
// ══════════════════════════════════════════
/** Save every dirty tab and report failure instead of losing edits. */
async function flushDirtyTabs() {
  if (!S.projectName) return;
  const projectName = S.projectName;
  const saves = [];
  for (const path of S.tabs) {
    if (!S.modified.has(path)) continue;
    const entry = S.editors.get(path);
    if (!entry?.view) continue;
    const content = entry.view.state.doc.toString();
    saves.push(
      api("PUT", `/api/projects/${enc(projectName)}/files/${enc(path)}`, { content })
        .then(() => {
          if (projectName === S.projectName) S.modified.delete(path);
        }),
    );
  }
  await Promise.all(saves);
}

/**
 * Return to the project list. In multi mode, flush every dirty tab first so
 * an edit made inside the autosave window is not lost.
 */
async function goHome() {
  if (S.mode === "multi") {
    try {
      await flushDirtyTabs();
    } catch (err) {
      setStatus(err.message, "error");
      return;
    }
    closeAllTabs();
    S.modified.clear();
    S.projectName = null;
    releasePdf();
    const projectTitle = document.getElementById("project-name");
    projectTitle.textContent = "\u2014";
    projectTitle.disabled = true;
    showProjectList();
  }
}

/** The mobile back button only makes sense in multi-project mode. */
function syncHomeButton() {
  const btn = document.getElementById("btn-home-mobile");
  if (btn) btn.hidden = S.mode !== "multi";
}

// Mobile back affordance: the wordmark is hidden at <=900px, so phones need
// an explicit way back to the project list. Same handler as the wordmark.
document.getElementById("btn-home-mobile").onclick = goHome;
document.getElementById("btn-home").onclick = goHome;
document.getElementById("project-name").onclick = () => {
  if (S.mode === "multi" && S.projectName) {
    showRenameProjectModal(S.projectName, { stayInProject: true });
  }
};
document.getElementById("btn-compile").onclick = compile;
document.getElementById("btn-clean").onclick = doClean;
document.getElementById("btn-export-zip").onclick = () => {
  if (!S.projectName) return;
  const a = document.createElement("a");
  a.href = `/api/projects/${enc(S.projectName)}/export`;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
document.getElementById("btn-save").onclick = saveCurrentFile;
document.getElementById("main-file-select").onchange = (e) => {
  S.mainFile = e.target.value;
  api("PUT", `/api/projects/${enc(S.projectName)}/config`, { main_file: S.mainFile });
};
document.getElementById("auto-compile-toggle").onchange = (e) => {
  S.autoCompile = e.target.checked;
  api("PUT", `/api/projects/${enc(S.projectName)}/config`, { auto_compile: S.autoCompile });
};
document.getElementById("btn-git-commit-selected").onclick = doCommit;
document.getElementById("btn-git-push").onclick = doPush;
const ignoreArtifactsBtn = document.getElementById("btn-git-ignore-artifacts");
if (ignoreArtifactsBtn) ignoreArtifactsBtn.onclick = ignoreArtifacts;
const selectSourcesBtn = document.getElementById("btn-git-select-sources");
if (selectSourcesBtn) selectSourcesBtn.onclick = selectGitSourcesOnly;
const artifactToggleBtn = document.getElementById("btn-artifact-toggle");
if (artifactToggleBtn) artifactToggleBtn.onclick = toggleArtifacts;
document.getElementById("btn-git-refresh").onclick = refreshGit;
document.getElementById("git-branch-btn").onclick = toggleBranchDropdown;
document.getElementById("btn-git-create-branch").onclick = createBranchDialog;
document.getElementById("btn-git-add-worktree").onclick = addWorktreeDialog;
document.querySelectorAll(".git-sub-tab").forEach(b => b.onclick = () => switchGitSubTab(b.dataset.gitTab));
document.getElementById("btn-diff-close").onclick = closeDiffPane;
document.getElementById("btn-diff-refresh").onclick = () => {
  if (S._diffFilePath) {
    const active = document.querySelector("#git-files .git-file.active");
    showGitDiff(S._diffFilePath, active);
  }
};
document.getElementById("tab-files").onclick = () => switchSidebarTab("files");
document.getElementById("tab-git").onclick = () => switchSidebarTab("git");
document.getElementById("tab-search").onclick = () => switchSidebarTab("search");
document.getElementById("tab-outline").onclick = () => switchSidebarTab("outline");
setupTabKeyboard(
  document.querySelector(".sidebar-tabs"),
  ".sidebar-tab",
  (tab) => switchSidebarTab(tab.dataset.tab, false),
);
setupTabKeyboard(
  document.querySelector(".git-sub-tabs"),
  ".git-sub-tab",
  (tab) => switchGitSubTab(tab.dataset.gitTab),
);

// Search input wiring
document.getElementById("project-search-input").addEventListener("input", (e) => {
  clearTimeout(_searchTimer);
  _searchTimer = setTimeout(() => projectSearch(e.target.value), 300);
});
document.getElementById("project-search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { clearTimeout(_searchTimer); projectSearch(e.target.value); }
  if (e.key === "Escape") { e.target.value = ""; document.getElementById("search-status").textContent = ""; document.getElementById("search-results").innerHTML = ""; }
});
document.getElementById("search-case-cb").addEventListener("change", () => {
  const q = document.getElementById("project-search-input").value;
  if (q) projectSearch(q);
});
document.getElementById("search-results").addEventListener("click", (e) => {
  const header = e.target.closest(".search-file-header[data-toggle]");
  if (header) {
    const body = header.nextElementSibling;
    const open = body.style.display === "none";
    body.style.display = open ? "" : "none";
    header.setAttribute("aria-expanded", open ? "true" : "false");
    return;
  }
  const match = e.target.closest(".search-match[data-file]");
  if (match) openFileAtLine(match.dataset.file, parseInt(match.dataset.line, 10));
});
document.getElementById("btn-log-toggle").onclick = toggleLog;
document.getElementById("btn-log-copy").addEventListener("click", (e) => { e.stopPropagation(); copyLog(); });
document.getElementById("btn-new-file").onclick = showNewFileModal;
document.getElementById("btn-new-folder").onclick = showNewFolderModal;
document.getElementById("btn-search-file").onclick = toggleFileSearch;
document.getElementById("btn-upload-file").onclick = () => triggerUpload("");
document.getElementById("btn-locate-file").onclick = locateInTree;
document.getElementById("btn-close-file").onclick = closeFile;
document.getElementById("btn-collapse-all").onclick = () => {
  expandedDirs.clear();
  saveExpandedDirs();
  renderFileTree();
};
document.getElementById("log-header").onclick = toggleLog;
// Layout switcher
document.querySelectorAll(".layout-btn").forEach(btn => {
  btn.addEventListener("click", () => setLayout(btn.dataset.layout));
});
document.getElementById("btn-sidebar-status-toggle").addEventListener("click", toggleSidebar);
document.getElementById("btn-pdf-refresh").onclick = async () => {
  if (S.projectName) {
    const base = (S.currentFile || "main.tex").replace(/\.tex$/, ".pdf");
    const opts = {};
    if (S.pdfDoc) {
      const loc = await captureViewPosition();
      if (loc) { opts.preserveZoom = true; opts.restoreLocation = loc; }
    }
    loadPDF(`/api/projects/${enc(S.projectName)}/output/${enc(base)}`, opts);
  }
};
document.getElementById("btn-pdf-zoom-in").onclick = () => { S.pdfZoom = Math.min(S.pdfZoom + 0.25, 5); updateZoomLabel(); renderPDF(); };
document.getElementById("btn-pdf-zoom-out").onclick = () => { S.pdfZoom = Math.max(S.pdfZoom - 0.25, 0.25); updateZoomLabel(); renderPDF(); };
document.getElementById("btn-pdf-zoom-fit").onclick = () => { S.pdfZoom = 1.0; updateZoomLabel(); renderPDF(); };
document.getElementById("btn-pdf-zoom-comfort").onclick = () => {
  const container = document.getElementById("pdf-container");
  const probe = document.getElementById("pdf-physical-probe");
  if (!container || !probe || !S.pdfDoc) return;
  // CSS absolute units include browser/OS display scaling. devicePixelRatio
  // describes raster density, not physical DPI, so it must not set reading width.
  const availableWidth = container.clientWidth - 40;
  const comfortWidth = Math.min(availableWidth, probe.getBoundingClientRect().width);
  if (availableWidth <= 0 || comfortWidth <= 0) return;
  S.pdfZoom = Math.max(0.25, Math.min(5, comfortWidth / availableWidth));
  updateZoomLabel();
  renderPDF();
};
// ── PDF page navigation ──
document.getElementById("btn-pdf-prev").onclick = () => {
  const input = document.getElementById("pdf-page-input");
  jumpToPdfPage(parseInt(input.value) - 1);
};
document.getElementById("btn-pdf-next").onclick = () => {
  const input = document.getElementById("pdf-page-input");
  jumpToPdfPage(parseInt(input.value) + 1);
};
document.getElementById("pdf-page-input").addEventListener("click", (e) => {
  e.target.select();
});
document.getElementById("pdf-page-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    jumpToPdfPage(parseInt(e.target.value) || 1);
    e.target.blur();
  }
});
document.getElementById("pdf-page-input").addEventListener("blur", (e) => {
  if (S.pdfDoc) {
    jumpToPdfPage(parseInt(e.target.value) || 1);
  }
});

// ── PDF search bar ──
document.getElementById("btn-pdf-search").onclick = openPdfSearch;
document.getElementById("btn-pdf-search-close").onclick = closePdfSearch;
document.getElementById("btn-pdf-search-prev").onclick = pdfSearchPrev;
document.getElementById("btn-pdf-search-next").onclick = pdfSearchNext;
{
  let pdfSearchTimer = null;
  document.getElementById("pdf-search-input").addEventListener("input", (e) => {
    clearTimeout(pdfSearchTimer);
    const query = e.target.value.trim();
    // Debounce search to avoid lag on fast typing
    pdfSearchTimer = setTimeout(() => executePdfSearch(query), 200);
  });
}
document.getElementById("pdf-search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (e.shiftKey) pdfSearchPrev();
    else pdfSearchNext();
  }
  if (e.key === "Escape") {
    e.preventDefault();
    closePdfSearch();
  }
});

// ── SyncTeX: Ctrl/Cmd cursor hint + status bar ──
{
  const pdfEl = document.getElementById("pdf-container");
  const statusLeft = document.getElementById("status-left");
  let savedStatus = "";
  let ctrlHeld = false;
  let hoveringPdf = false;

  function updateSynctexHint() {
    if (ctrlHeld && hoveringPdf) {
      pdfEl?.classList.add("synctex-ready");
      savedStatus = statusLeft.textContent;
      statusLeft.textContent = t("sc_synctex");
    } else {
      pdfEl?.classList.remove("synctex-ready");
      if (statusLeft.textContent === t("sc_synctex")) statusLeft.textContent = savedStatus;
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Control" || e.key === "Meta") { ctrlHeld = true; updateSynctexHint(); }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "Control" || e.key === "Meta") { ctrlHeld = false; updateSynctexHint(); }
  });
  pdfEl?.addEventListener("mouseenter", () => { hoveringPdf = true; updateSynctexHint(); });
  pdfEl?.addEventListener("mouseleave", () => { hoveringPdf = false; updateSynctexHint(); });
  window.addEventListener("blur", () => { ctrlHeld = false; hoveringPdf = false; updateSynctexHint(); });
}

// ── Auto-refresh on window focus ──
window.addEventListener("focus", () => {
  if (S.projectName) {
    refreshFiles();
    refreshGit();
  }
});

// ── Panel resize & collapse ──
(function initPanels() {
  const sidebar = document.getElementById("sidebar");
  const pdfPane = document.getElementById("pdf-pane");
  const resizeSidebar = document.getElementById("resize-sidebar");
  const resizePdf = document.getElementById("resize-pdf");

  // Restore saved widths, keeping enough room for the rail and panel header.
  const savedSidebarW = Number(localStorage.getItem("tinyleaf-sidebar-width"));
  if (Number.isFinite(savedSidebarW) && savedSidebarW > 0) {
    sidebar.style.width = Math.max(240, Math.min(560, savedSidebarW)) + "px";
  }

  const savedPdfW = localStorage.getItem("tinyleaf-pdf-width");
  if (savedPdfW) pdfPane.style.flex = "0 0 " + savedPdfW + "px";

  // Restore layout preset first, then honor individual sidebar toggle
  const savedLayout = localStorage.getItem("tinyleaf-layout") || "split";
  setLayout(savedLayout);
  if (localStorage.getItem("tinyleaf-sidebar-collapsed") === "1") {
    setSidebarCollapsed(true);
  }

  function setupResize(handle, target, applySizeFn, storageKey, min, max, invert) {
    handle.addEventListener("mousedown", function (e) {
      e.preventDefault();
      const startX = e.clientX;
      const startSize = target.getBoundingClientRect().width;
      handle.classList.add("active");
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      function onMove(e2) {
        const delta = invert ? (startX - e2.clientX) : (e2.clientX - startX);
        let newSize = Math.max(min, Math.min(max, startSize + delta));
        applySizeFn(newSize);
        if (target === sidebar) setSidebarCollapsed(false);
        else target.classList.remove("collapsed");
        localStorage.setItem(storageKey.replace("-width", "-collapsed"), "0");
        localStorage.setItem(storageKey, Math.round(newSize));
      }
      function onUp() {
        handle.classList.remove("active");
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      }
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    });
    // Double-click to toggle collapse
    handle.addEventListener("dblclick", () => {
      if (target === sidebar) {
        toggleSidebar();
        return;
      }
      target.classList.toggle("collapsed");
      const key = storageKey.replace("-width", "-collapsed");
      localStorage.setItem(key, target.classList.contains("collapsed") ? "1" : "0");
    });
  }

  setupResize(
    resizeSidebar, sidebar,
    (w) => { sidebar.style.width = w + "px"; },
    "tinyleaf-sidebar-width", 240, 560, false
  );

  setupResize(
    resizePdf, pdfPane,
    (w) => { pdfPane.style.flex = "0 0 " + w + "px"; },
    "tinyleaf-pdf-width", 200, window.innerWidth * 0.7, true
  );
})();

// Deep links, token prompt, and the API panel are wired before init() so the
// 401 path still has working controls.
const copyLinkBtn = document.getElementById("btn-copy-link");
if (copyLinkBtn) copyLinkBtn.onclick = copyDeepLink;
const authForm = document.getElementById("auth-form");
if (authForm) authForm.addEventListener("submit", submitAuthToken);
const logoutBtn = document.getElementById("btn-api-logout");
if (logoutBtn) {
  logoutBtn.onclick = async () => {
    try { await api("POST", "/api/auth/logout"); } catch { /* clear best effort */ }
    window.location.reload();
  };
}
window.addEventListener("hashchange", handleHashChange);

// ── Start ──
init();
