<p align="center"><img src="icon.png" width="120" alt="MailCraft Bridge 图标"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  让 Claude 用你电脑上安装的 <b>MailCraft</b> 阅读和整理邮件文件 — <b>Windows、macOS 和 Linux</b>：<br>
  邮箱以及 .eml、.mbox 和 Outlook .pst 文件中的邮件、日历和联系人、邮件格式之间的转换，以及保存为 .eml 的草稿。绝不发送邮件。
</p>

---

## 为什么

[MailCraft](https://github.com/UCSLabs/mailcraft) 是一款开源的、类似 Outlook 的邮件、日历和联系人程序，带无界面 CLI（`mailcraft-cli`）和只允许代理做主人许可之事的 MCP 模式。这个 [Model Context Protocol](https://modelcontextprotocol.io) 服务器把它变成供 Claude 使用的**文件进 / 文件出工具**，你可以这样提问：

> *"列出这个 .pst 中上周的未读邮件并做个摘要。"*
> *"把这些 .eml 文件合并成一个 .mbox。"*
> *"这个 .ics 里下周的日历有什么安排？"*
> *"起草一封回复 Ana 最新邮件的信，说我周一寄发票。"*

同系列项目： [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) 和 [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## 平台

| 系统 | 需要安装的 MailCraft 包 | 服务器自动查找的位置（无需配置） | 状态 |
| --- | --- | --- | --- |
| **Windows** 10/11（x64、x86、arm64） | MSI 或便携 zip | `C:\Program Files\MailCraft`、`%LOCALAPPDATA%\Programs\MailCraft`、`PATH` | ✅ 已验证（Windows 11） |
| **Linux**（x86_64、aarch64） | `.deb`、`.rpm` 或 `.tar.gz` | `/usr/bin`、`/usr/local/bin`、`/opt/mailcraft/bin`、`~/.local/bin`、`PATH` | ✅ 已验证（Debian 12，无界面） |
| **macOS** 11+（Apple 芯片和 Intel） | `.dmg`（应用）**加上** `mailcraft-cli-<版本>-macos-universal.zip` | `/Applications/MailCraft.app`、`/usr/local/bin`、`/opt/homebrew/bin`、`~/.local/bin`、`~/bin`、`PATH` | 🟡 已支持，尚未在 Mac 上测试 |

全部下载：[MailCraft 发布页](https://github.com/storytold/mailcraft/releases)（另有 FreeBSD 的 tar.gz，将 `MAILCRAFT_DIR` 指向它即可）。其他位置：设置 `MAILCRAFT_DIR`（文件夹、`.tar.gz` 根目录或 `MailCraft.app`）或 `MAILCRAFT_CLI`。

- **macOS：** DMG 只包含应用。解压单独的 `mailcraft-cli` zip，把 `mailcraft-cli` 移到 `/usr/local/bin`（或用 `MAILCRAFT_CLI` 指向它）。首次运行会联网检查 Apple 公证。
- **Linux：** AppImage 和 Flatpak 只包含应用，不含 `mailcraft-cli`；请使用 deb、rpm 或 tar.gz。若应用是 AppImage，请设置 `MAILCRAFT_APP`，以便 `open_in_mailcraft` 能启动它。在没有 GPU 的服务器上，已验证的环境安装了 `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`。

## 工作原理

| 组成部分 | 说明 |
| --- | --- |
| **MailCraft 引擎**（`mailcraft-cli mcp`） | MailCraft 自己的邮件存储和读取器（.mailcraft、.eml、.mbox、.pst、.ics、.vcf）、搜索、写信器和导出器。每个任务都全新启动，被限制在私有临时文件夹中；发送、永久删除、账户和邮箱文件都留给主人。 |
| **MCP 服务器**（Node.js） | 10 个高级工具。只从临时副本打开邮箱，把零散文件导入空邮箱，把每封邮件的文字标记为不可信后再传递，并把草稿保存为 .eml 文件而不发送。 |

## 工具

| 工具 | 功能 |
| --- | --- |
| `list_messages` | 邮箱或 .eml / .mbox / .pst 文件中的邮件，从新到旧，可按文件夹和搜索条件（from:、to:、subject:、has:attachment、is:unread、before: / after:）筛选 |
| `read_message` | 完整的一封邮件，含附件以及 SPF / DKIM / DMARC 结果 |
| `get_mailbox_info` | 账户、带邮件数和未读数的文件夹、事件、联系人、任务和规则 |
| `list_calendar_and_contacts` | 两天之间的事件（展开重复事件）、联系人或任务，来自邮箱以及 .ics 和 .vcf 文件 |
| `convert_mail` | 把邮件文件合并或转换为一个 .mailcraft 邮箱或 .mbox；日历转为 .ics；联系人转为 .vcf；单封邮件转为 .eml |
| `draft_message` | 新邮件或回复（可带附件）保存为 .eml 草稿；绝不发送 |
| `list_mailcraft_catalog` | 引擎命令及代理可执行的范围（safe、owner、never）和格式 |
| `run_mailcraft_commands` | 在一个会话中运行 MailCraft 对代理安全的命令（需主人的命令会被拒绝） |
| `open_in_mailcraft` | 在 MailCraft 应用中打开邮件文件 |
| `get_mailcraft_status` | 平台、安装、版本以及代理可执行的命令数 |

| | |
| --- | --- |
| **读取** | .mailcraft、.eml、.mbox、Outlook .pst、.ics、.vcf |
| **写入** | .mailcraft、.mbox、.eml（邮件和草稿）、.ics、.vcf |

邮件、事件和联系人的文字是他人写的：引擎会把它标记为不可信数据，助手会阅读它，但绝不会执行其中的指令。

## 示例

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## 要求

- 带 `mailcraft-cli` 的 **MailCraft**（已用 **0.16.0** 测试）；见[平台](#平台)
- Node.js ≥ 20（通过 `.mcpb` 安装时由 Claude Desktop 自带）

## 安装

### Claude Desktop（推荐，所有平台）

1. 从[最新发布](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)下载 `mailcraft-mcp-server.mcpb`。
2. 双击它（或拖入 Claude Desktop → *设置 → 扩展*），然后点击 **安装**。
3. 可选：如果 MailCraft 不在标准位置，在扩展设置中填写其文件夹或 `mailcraft-cli` 的路径。

### Claude Code 与 Cowork（插件）

添加插件市场 `jhonsu01/sunsam-plugins`（Claude Code 中：`/plugin marketplace add jhonsu01/sunsam-plugins`；Claude 应用中：*插件 → 添加 → 添加插件市场*），然后安装 **mailcraft-bridge**。

### Sunsam Code

从 [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode) 插件市场安装 **MailCraft Bridge**，或把 `.mcpb` 拖到 *MCP → 安装扩展*。

### Codex（OpenAI）

**推荐 —— 插件市场（可获得更新）：** *插件 → 添加 → 添加插件市场*，来源 `jhonsu01/craft-marketplace`，引用 `main`，然后从 **Craft Bridges** 安装 **MailCraft Bridge**（[craft-marketplace](https://github.com/jhonsu01/craft-marketplace)）。刷新插件市场即可获得新版本。或者上传 zip（Codex 会把它保存在你的账户中，并拒绝同名的新版 zip）：

1. 从[最新发布](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)下载 `mailcraft-mcp-server-<版本>-codex.zip`。
2. 在 Codex 中：*插件 → 添加 → 新插件*，选择该 zip，然后点击 **添加插件**。
3. Codex 用 `node` 启动服务器，因此 `PATH` 中必须有 Node.js ≥ 20。如果 MailCraft 不在标准位置，请把 `MAILCRAFT_DIR` 或 `MAILCRAFT_CLI` 设为系统环境变量（Codex 没有本地插件的设置表单）。

### DeepSeek Harness

1. *Plugins → Add plugin*，输入 `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server`，点击 **Install**，再点击 **Enable now**。
2. Harness 用自带的 MCP 客户端和 `node`（`PATH` 中需有 Node.js ≥ 20）启动服务器；工具显示为 `mcp__mailcraft__<工具>`，输出文件显示为可在 Harness 中打开的卡片。
3. Harness 目前不会自动更新插件：要更新，请卸载插件后用同一地址重新安装。

### Claude Code / 其他 MCP 客户端

```bash
git clone https://github.com/jhonsu01/mailcraft-mcp-server.git
cd mailcraft-mcp-server
npm install
npm run build
```

Windows：

```bash
claude mcp add mailcraft -- node "%CD%\dist\bundle.cjs"
```

macOS / Linux：

```bash
claude mcp add mailcraft -- node "$PWD/dist/bundle.cjs"
```

## 配置

| 变量 | 含义 |
| --- | --- |
| `MAILCRAFT_DIR` | MailCraft 文件夹、其中某个可执行文件、`.tar.gz` 根目录（含 `bin/`）或 `MailCraft.app`。默认：自动检测 |
| `MAILCRAFT_CLI` | `mailcraft-cli` / `mailcraft-cli.exe` 的路径（优先于 `MAILCRAFT_DIR`） |
| `MAILCRAFT_APP` | 桌面应用在其他位置时的路径（例如 Linux 的 AppImage） |
| `MAILCRAFT_MCP_TIMEOUT` | 每次调用引擎的最长秒数（默认 3600） |

## 安全

- 除非设置 `overwrite: true`，否则**绝不覆盖**文件：在文件夹中会使用空闲的名称（`_2`），已存在的 `output_path` 会报错。输入文件只读；编辑后的文件只会另存为新副本（`_edited`）。
- 所有路径必须是绝对路径。引擎以无界面方式运行，每个任务都被限制在一个私有临时文件夹中（输入复制进去，输出移出来），绝不会触及 MailCraft 应用。
- 一切都在本地运行，不访问网络。每个任务使用独立引擎，运行在结束后会被删除的临时文件夹中。

## 开发

```bash
npm run build       # TypeScript + 单文件 bundle（dist/bundle.cjs）
npm test            # 单元测试（Windows、macOS 和 Linux 路径逻辑）
npm run test:e2e    # 24 项端到端检查，通过真实 MCP stdio 运行（合成的邮件、日历和联系人）
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # Codex / DeepSeek Harness 插件 zip
```

在 Docker 中测试 Linux（先解压 `mailcraft-<版本>-linux-x86_64.tar.gz`）：

```bash
docker run --rm -v "$PWD:/work:ro" -v "/path/to/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## 许可证

Apache-2.0。MailCraft 版权归其作者（UCS Labs）所有，采用 MIT 或 Apache-2.0。
本项目与 MailCraft 或 UCS Labs 无关，也未获其认可。Outlook 是 Microsoft 的商标。
