# dsh-finder-look · 访达风格界面增强

DeepSeek Harness（DSH）桌面端的 macOS 访达（Finder）风格界面增强插件。纯客户端样式 + 少量 DOM 增强，不改 DSH 源码，不改全局 token。

当前版本：**V1.0.1**

![图标与回显 8 色色板预览](docs/preview.png)

<sub>上图为图标与回显色板示意（非界面截图），实际观感以运行中的 DSH 为准。</sub>

## 功能

### 1. 访达配色与磨砂质感

- **内容区**：只在中心列 `_centerCol` 内局部覆盖 `--dsw-alias-bg-base` / `--dsw-specific-input-major`，底色 `#202128`。
- **左侧栏**：只在侧栏列 `_sidebarCol` 内改材质 token，磨砂质感来自 DSH 主窗口原生 macOS vibrancy（不伪造）。
  - 深色：`--dsw-specific-sidebar-fill: #1D2230`，`tint = color-mix(#1D2230 70%, transparent)`，实测观感约 `#1c2d3d`。
  - 浅色：`--dsw-specific-sidebar-fill: #ECECEE`，`tint = color-mix(#ECECEE 55%, transparent)`。
- 不改 `body` 全局 token，其它面板、弹层、菜单不受影响。

### 2. 访达蓝图标（`#0A84FF`）

只命中以下点名的元素，其它一律保持 DSH 原色：

- 侧栏面板图标（插件 / 技能 / 存储 / 清理 / 管理 / 回收站 / 更多）：`_panelGlyph`、`_panelIcon svg`
- 工作区标题栏工具（搜索 / 筛选 / 新建）：`_headerActions svg`、`_searchButton svg`、`_search svg`
- 新会话按钮：`_newSession svg`、`_newSessionRow svg`
- 工作区文件夹图标与展开/收起三角（含 hover）：`_projectRow svg`、`_folder svg`、`_arrow`、`_arrowOpen`
- 会话行左侧状态：`_spinner`（只改 `color`，保留原生两段弧缺口）、`_dot`（实心点）
- 输入卡右侧发送按钮：`[class*="_card"] button[class*="_primary"]`（悬停自动提亮）
- 内容区激活页签的文字与下划线：`_viewTabs [class*="_tabActive"]`

**明确不动**：侧栏折叠按钮、余额外链图标、周进度条、其它面板图标与按钮。

### 3. 侧栏品牌标识文字颜色

- 仅作用于侧栏顶部 logo 区（`_logoRow` 内的 `_brandIdentity`）：鲸鱼标、`deepseek` 字标与 `HARNESS` 字标**全部统一为同一个终端纯文本字的颜色** `#FFE4BC`（取自 macOS「终端」App 当前默认描述文件 `One Dark Two` 的「文本」颜色：NSColor calibrated RGB `0.9988147616 / 0.8960694671 / 0.7364359498`），是单色标识。
- 该区域通过独立变量 `--dsui-logo-text: #FFE4BC` 承接，只作用于 logo 品牌标识，不修改全局 token、不跟随 DSH 主题 token 变化，也不影响侧栏其它文字、图标或终端。
- 整个标识保持单色：去掉 `HARNESS` 原有的反白底色与反色字，所有字标都用同一个终端正文色。

### 4. 侧栏「展开 / 收纳」按钮

- 位置：`[class*="_panelList"]` 首位（「新会话」下方、面板列表上方）；样式与面板行同款——左图标右文字、垂直居中、蓝色图标、无层级缩进。
- 图标取 DSH 原生文件夹图标：
  - 展开态：打开的文件夹 + 「展开」
  - 收纳态：闭合的文件夹 + 「收纳」
- 点击切换：收纳时隐藏面板列表里除按钮外的子项；「工作区」及其下的会话列表作为整体上移，底部区域原位。再点恢复展开。
- 始终占列表第一行：DOM 上每轮重扫都会把它放回首位，CSS 里用 `order: -1 !important` 钉住视觉首位。`dsh-panel-control` 会把「非它管理」的列表子项每轮改写成 `style.order: 8500`（推到「更多」上面），行内普通优先级压不过 `!important`，所以必须由样式表这一侧钉住；只写行内 `order: -1` 会被覆盖、按钮掉到列表底部。
- 收纳范围是「按钮之后的全部入口」：之后新装插件注册的面板行会自动纳入，不需要改配置或重装插件。
- 状态记在 `localStorage` 的 `dsui-nav-collapsed`，刷新后保持。
- 由 500ms 定时器 + `MutationObserver` 维护，DSH 重渲染后按钮仍在。

### 5. 回显行分组着色

- 目标：聊天流 `[data-chat-flow]` 中每条 `[data-disclosure-row]`（思考 / 运行命令 / 读取图片 / 编辑 / 工具调用 等回显行）。
- 一行一组：图标、类型文字、`·` 分隔符、正文、子元素（文件路径、diff 计数等）全部同色；**展开后的内容**（思考全文、命令输出、代码块等）也继承该行颜色。
- **相邻两行不同色**：按文档顺序逐行取色，若与相邻行撞色就顺延到下一个色槽，相邻两行永远不会同色；已定色的行保持不变，增量渲染、滚动、刷新后都稳定。
- 8 个色槽（每行按内容哈希固定分配，滚动 / 刷新不变）：

| 槽位 | 色值 | 名称 |
|---|---|---|
| 0 | `#d47e83` | 红 |
| 1 | `#a1c281` | 绿 |
| 2 | `#e4c88e` | 黄 |
| 3 | `#82b7ef` | 蓝 |
| 4 | `#bf8ed5` | 紫 |
| 5 | `#78b8c4` | 青 |
| 6 | `#e6e6e6` | 灰 |
| 7 | `var(--dsw-alias-label-tertiary)` | 原始色（深色 `#ADB2B8` / 浅色 `#81858C`） |

- 分配算法：对行文本（`textContent` 去首尾空白后取前 300 字符）做 FNV-1a 32 位哈希后 `% 8` 得到基础色槽；若与上一行或下一行已定的色槽相同，就 `+1` 顺延直到不同。结果写入 `data-dsui-echo`，同时给所在 `[data-open]` 容器打上同一标记，CSS 据此统一整组颜色。纯确定性计算，不用随机数。

## 色值依据

- **系统强调蓝**：AppKit `controlAccentColor` 浅色为 `#007AFF`，深色界面显示值为 `#0A84FF`；插件统一取 `#0A84FF`。
- **访达参考值**（sRGB 取样）：内容区 `#202128`、侧边栏中部 `#212838`、侧边栏顶部 `#233043`、工具栏 `#202226`。
- **材质来源**：DSH 桌面主窗口使用 `vibrancy: 'sidebar'` + `visualEffectState: 'active'` + 透明底，侧栏列只叠半透明 tint；磨砂由系统原生 vibrancy 提供。
- **现状对照**（深色）：

| 区域 | 访达参考 | DSH + 本插件 |
|---|---|---|
| 内容区 | `#202128` | `#202128`（一致） |
| 侧边栏中部 | `#212838` | 约 `#1c2d3d`（70% tint，随壁纸轻微浮动） |
| 侧边栏顶部 | `#233043` | 约 `#282e43` |

- **回显 8 色**：前 7 个粉彩为给定的实测色值；第 8 槽取 DSH 原生 `--dsw-alias-label-tertiary`，随深浅主题自动切换。

## 兼容性与边界

- **平台**：仅 macOS（`html[data-platform='darwin']`）。
- **基线**：DSH `0.3.0-rc.4` 验收（`engines.dsh`: `>=0.3.0-rc.1 <0.4.0`）。
- **依赖**：只依赖 DSH 客户端 CSS Module 的类名后缀与 `data-*` 属性（`data-chat-flow`、`data-disclosure-row`、`data-open`、`data-platform`、`data-ds-dark-theme`），不调用私有 API。
- **边界**：
  - 侧栏不是固定纯色：原生 vibrancy 透出壁纸，实际观感会随壁纸 / 窗口位置轻微浮动。
  - DSH 大版本升级若改类名后缀，选择器可能需要同步更新。
  - 回显行按内容定色：内容相同的行会同色；正文前 300 字符变化时可能换色。
  - 浅色主题只适配了侧栏（`#ECECEE` / 55%）；内容区背景固定 `#202128`，未针对浅色另做适配。
- **隐私**：无网络请求、无数据收集；只用 `localStorage` 保存折叠状态。

## 安装

- 使用打包产物 `dsh-finder-look-1.0.1.tgz` 安装：
  - 方式 A（推荐）：DSH 插件管理器 `plugin_manager` → `install_bundle`，`target` 传 tgz 的绝对路径；
  - 方式 B：在 profile 目录执行 `pnpm add <tgz 的绝对路径>`。
- 安装 / 更新后如未立即生效，刷新 DSH 窗口（页面重载）即可。

## 卸载

- 插件管理器移除 `dsh-finder-look`（`plugin_manager` → `remove_bundle`，target `dsh-finder-look`），或卸载对应 npm 包后刷新窗口。
- 卸载时插件会自行清理：注入的 `<style>`、展开/收纳按钮、`data-dsui-echo` / `data-dsui-nav-collapsed` 属性、定时器与观察器。

## 目录结构

```
dsh-finder-look/
├── package.json        # 包清单（dsh.bundle / dsh.client 声明）
├── cordis.patch.yml    # 插件装配 patch
├── icon.svg            # 插件图标
├── README.md           # 本文件
├── docs/
│   ├── preview.png     # 图标与回显色板示意
│   └── DETAIL.zh.md    # 插件管理器详情页文档（中文）
├── locale/
│   ├── zh.json         # 详情页标题/描述，meta.detail -> docs/DETAIL.zh.md
│   └── en.json         # 兼容英文界面入口，内容同样为中文并指向中文详情文档
└── lib/
    ├── index.js        # Host 半部（空实现）
    └── client.js       # 全部样式与客户端增强逻辑
```
