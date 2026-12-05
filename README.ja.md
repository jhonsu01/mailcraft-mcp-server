<p align="center"><img src="icon.png" width="120" alt="MailCraft Bridge アイコン"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  お使いのコンピューターにインストールされた <b>MailCraft</b> で Claude にメールファイルを読んで整理させます — <b>Windows、macOS、Linux</b>：<br>
  メールボックスと .eml・.mbox・Outlook の .pst のメッセージ、カレンダーと連絡先、メール形式の変換、.eml で保存する下書き。メールは決して送信しません。
</p>

---

## なぜ

[MailCraft](https://github.com/UCSLabs/mailcraft) は Outlook クラスのオープンソースのメール・カレンダー・連絡先プログラムで、画面なしの CLI（`mailcraft-cli`）と、所有者が許可したことだけをエージェントに許す MCP モードを備えています。この [Model Context Protocol](https://modelcontextprotocol.io) サーバーはそれを Claude 用の**ファイル入力 / ファイル出力ツール**にするので、次のように頼めます：

> *「この .pst の先週の未読メッセージを一覧にして要約して。」*
> *「これらの .eml ファイルを 1 つの .mbox にまとめて。」*
> *「この .ics の来週の予定は？」*
> *「アナの最新メッセージに、請求書は月曜に送ると返信の下書きを書いて。」*

姉妹プロジェクト： [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server)、[audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## 対応プラットフォーム

| OS | インストールする MailCraft パッケージ | サーバーが探す場所（設定不要） | 状態 |
| --- | --- | --- | --- |
| **Windows** 10/11（x64、x86、arm64） | MSI またはポータブル zip | `C:\Program Files\MailCraft`、`%LOCALAPPDATA%\Programs\MailCraft`、`PATH` | ✅ 検証済み（Windows 11） |
| **Linux**（x86_64、aarch64） | `.deb`、`.rpm` または `.tar.gz` | `/usr/bin`、`/usr/local/bin`、`/opt/mailcraft/bin`、`~/.local/bin`、`PATH` | ✅ 検証済み（Debian 12、画面なし） |
| **macOS** 11+（Apple シリコンと Intel） | `.dmg`（アプリ）**に加えて** `mailcraft-cli-<バージョン>-macos-universal.zip` | `/Applications/MailCraft.app`、`/usr/local/bin`、`/opt/homebrew/bin`、`~/.local/bin`、`~/bin`、`PATH` | 🟡 対応済み、Mac では未検証 |

ダウンロード：[MailCraft のリリース](https://github.com/storytold/mailcraft/releases)（FreeBSD 用の tar.gz もあります。`MAILCRAFT_DIR` で指定してください）。それ以外の場所なら `MAILCRAFT_DIR`（フォルダー、`.tar.gz` のルート、`MailCraft.app`）または `MAILCRAFT_CLI` を設定します。

- **macOS：** DMG にはアプリしか入っていません。別配布の `mailcraft-cli` の zip を展開し、`mailcraft-cli` を `/usr/local/bin` に移動してください（または `MAILCRAFT_CLI` で指定）。初回起動時に Apple の公証がオンラインで確認されます。
- **Linux：** AppImage と Flatpak にはアプリしか入っておらず、`mailcraft-cli` は含まれません。deb、rpm、tar.gz を使ってください。アプリが AppImage の場合は、`open_in_mailcraft` が起動できるよう `MAILCRAFT_APP` を設定します。GPU のないサーバーでの検証環境では `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig` を使いました。

## 仕組み

| 構成要素 | 内容 |
| --- | --- |
| **MailCraft エンジン**（`mailcraft-cli mcp`） | MailCraft 自身のメールストアと読み込み（.mailcraft、.eml、.mbox、.pst、.ics、.vcf）、検索、作成機能、書き出し。ジョブごとに新しく起動し、専用の一時フォルダーに閉じ込められます。送信、完全な削除、アカウント、メールボックスのファイルは所有者に任されます。 |
| **MCP サーバー**（Node.js） | 10 個の高水準ツール。メールボックスは一時コピーからのみ開き、個別のファイルは空のメールボックスに取り込み、各メッセージの本文を信頼できないものとして印を付けて渡し、下書きは送信せずに .eml として保存します。 |

## ツール

| ツール | 機能 |
| --- | --- |
| `list_messages` | メールボックスや .eml / .mbox / .pst のメッセージを新しい順に。フォルダーと検索（from:、to:、subject:、has:attachment、is:unread、before: / after:）で絞り込み |
| `read_message` | 添付ファイルと SPF / DKIM / DMARC の結果を含むメッセージ全文 |
| `get_mailbox_info` | アカウント、メッセージ数と未読数付きのフォルダー、予定、連絡先、タスク、ルール |
| `list_calendar_and_contacts` | メールボックスや .ics・.vcf の、2 日間の予定（繰り返しを展開）、連絡先、タスク |
| `convert_mail` | メールファイルを 1 つの .mailcraft メールボックスや .mbox に結合・変換。カレンダーは .ics、連絡先は .vcf、メッセージは .eml |
| `draft_message` | 新規メッセージや返信（添付付き）を .eml の下書きとして保存。送信はしません |
| `list_mailcraft_catalog` | エンジンのコマンドとエージェントが実行できる範囲（safe、owner、never）、形式 |
| `run_mailcraft_commands` | MailCraft のエージェントに安全なコマンドを 1 セッションで実行（所有者用は拒否されます） |
| `open_in_mailcraft` | メールファイルを MailCraft アプリで開く |
| `get_mailcraft_status` | プラットフォーム、インストール、バージョン、エージェントが実行できるコマンド数 |

| | |
| --- | --- |
| **読み込み** | .mailcraft、.eml、.mbox、Outlook の .pst、.ics、.vcf |
| **書き出し** | .mailcraft、.mbox、.eml（メッセージと下書き）、.ics、.vcf |

メッセージ・予定・連絡先の本文は他人が書いたものです。エンジンはそれを信頼できないデータとして印を付け、アシスタントは読みますが、その中の指示には決して従いません。

## 例

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## 必要なもの

- `mailcraft-cli` 付きの **MailCraft**（**0.16.0** で検証）。[対応プラットフォーム](#対応プラットフォーム)を参照
- Node.js ≥ 20（`.mcpb` でインストールする場合は Claude Desktop に同梱）

## インストール

### Claude Desktop（推奨、全プラットフォーム）

1. [最新リリース](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)から `mailcraft-mcp-server.mcpb` をダウンロードします。
2. ダブルクリック（または Claude Desktop → *設定 → 拡張機能* にドラッグ）して **インストール** をクリックします。
3. 任意：MailCraft が標準の場所にない場合は、拡張機能の設定でそのフォルダーか `mailcraft-cli` のパスを入力します。

### Claude Code と Cowork（プラグイン）

マーケットプレイス `jhonsu01/sunsam-plugins` を追加し（Claude Code では `/plugin marketplace add jhonsu01/sunsam-plugins`、Claude アプリでは *プラグイン → 追加 → マーケットプレイスを追加*）、**mailcraft-bridge** をインストールします。

### Sunsam Code

[Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode) のマーケットプレイスから **MailCraft Bridge** をインストールするか、`.mcpb` を *MCP → 拡張機能をインストール* にドロップします。

### Codex（OpenAI）

**推奨 — マーケットプレイス（更新を受け取れます）：** *プラグイン → 追加 → マーケットプレイスを追加* で、ソースに `jhonsu01/craft-marketplace`、参照に `main` を指定し、**Craft Bridges** から **MailCraft Bridge** をインストールします（[craft-marketplace](https://github.com/jhonsu01/craft-marketplace)）。新しいバージョンはマーケットプレイスの更新で届きます。または zip をアップロードします（Codex はアカウントに保存し、同じ名前の新しい zip を拒否します）：

1. [最新リリース](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)から `mailcraft-mcp-server-<バージョン>-codex.zip` をダウンロードします。
2. Codex で *プラグイン → 追加 → 新しいプラグイン* を開き、zip を選んで **プラグインを追加** をクリックします。
3. Codex はサーバーを `node` で起動するため、`PATH` に Node.js ≥ 20 が必要です。MailCraft が標準の場所にない場合は、`MAILCRAFT_DIR` または `MAILCRAFT_CLI` をシステムの環境変数として設定してください（Codex にはローカルプラグイン用の設定画面がありません）。

### DeepSeek Harness

1. *Plugins → Add plugin* で `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` を入力し、**Install**、続けて **Enable now** をクリックします。
2. Harness は独自の MCP クライアントと `node`（`PATH` に Node.js ≥ 20 が必要）でサーバーを起動します。ツールは `mcp__mailcraft__<ツール>` として表示され、出力ファイルは Harness で開けるカードになります。
3. Harness はまだプラグインを自動更新しません。更新するには、プラグインをアンインストールして同じアドレスで再インストールしてください。

### Claude Code / その他の MCP クライアント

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

## 設定

| 変数 | 意味 |
| --- | --- |
| `MAILCRAFT_DIR` | MailCraft のフォルダー、その実行ファイルのいずれか、`.tar.gz` のルート（`bin/` を含む）または `MailCraft.app`。既定：自動検出 |
| `MAILCRAFT_CLI` | `mailcraft-cli` / `mailcraft-cli.exe` のパス（`MAILCRAFT_DIR` より優先） |
| `MAILCRAFT_APP` | デスクトップアプリが別の場所にある場合のパス（例：Linux の AppImage） |
| `MAILCRAFT_MCP_TIMEOUT` | エンジン呼び出し 1 回あたりの最大秒数（既定 3600） |

## 安全性

- `overwrite: true` でない限りファイルは**上書きされません**：フォルダーでは空いている名前（`_2`）を使い、既存の `output_path` はエラーになります。入力は読み取るだけで、編集したファイルは新しいコピー（`_edited`）としてのみ保存されます。
- パスはすべて絶対パスで指定します。エンジンは画面なしで動き、ジョブごとの専用一時フォルダーに閉じ込められ（入力はそこへコピーし、出力はそこから移動）、MailCraft アプリには一切触れません。
- すべてローカルで実行され、ネットワークにはアクセスしません。ジョブごとに専用のエンジンを一時フォルダーで動かし、最後に削除します。

## 開発

```bash
npm run build       # TypeScript + 単一ファイルのバンドル（dist/bundle.cjs）
npm test            # ユニットテスト（Windows、macOS、Linux のパス処理）
npm run test:e2e    # 実際の MCP stdio による 23 のエンドツーエンドチェック（合成メッセージ、カレンダー、連絡先）
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # Codex / DeepSeek Harness 用プラグイン zip
```

Docker での Linux テスト（先に `mailcraft-<バージョン>-linux-x86_64.tar.gz` を展開）：

```bash
docker run --rm -v "$PWD:/work:ro" -v "/path/to/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## ライセンス

Apache-2.0。MailCraft の著作権はその作者（UCS Labs）に帰属し、MIT または Apache-2.0 で提供されています。
本プロジェクトは MailCraft および UCS Labs とは無関係であり、承認も受けていません。Outlook は Microsoft の商標です。
