<p align="center"><img src="icon.png" width="120" alt="MailCraft Bridge 아이콘"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <b>한국어</b>
</p>

<p align="center">
  컴퓨터에 설치된 <b>MailCraft</b>로 Claude가 메일 파일을 읽고 정리하게 하세요 — <b>Windows, macOS, Linux</b>:<br>
  메일함과 .eml, .mbox, Outlook .pst 파일의 메시지, 일정과 연락처, 메일 형식 간 변환, .eml로 저장하는 임시 보관 메시지. 메일은 절대 보내지 않습니다.
</p>

---

## 왜 필요한가

[MailCraft](https://github.com/UCSLabs/mailcraft)는 Outlook급 오픈 소스 메일·일정·연락처 프로그램으로, 화면 없는 CLI(`mailcraft-cli`)와 소유자가 허락한 것만 에이전트가 하게 하는 MCP 모드를 갖추고 있습니다. 이 [Model Context Protocol](https://modelcontextprotocol.io) 서버는 이를 Claude용 **파일 입력 / 파일 출력 도구**로 바꿔 다음과 같이 요청할 수 있게 합니다:

> *"이 .pst에서 지난주 읽지 않은 메시지를 나열하고 요약해 줘."*
> *"이 .eml 파일들을 하나의 .mbox로 합쳐 줘."*
> *"이 .ics에 다음 주 일정이 뭐가 있어?"*
> *"아나의 최근 메시지에 월요일에 청구서를 보내겠다고 답장 초안을 써 줘."*

형제 프로젝트: [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server), [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## 플랫폼

| OS | 설치할 MailCraft 패키지 | 서버가 찾는 위치(설정 불필요) | 상태 |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI 또는 포터블 zip | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ 검증됨 (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` 또는 `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ 검증됨 (Debian 12, 화면 없음) |
| **macOS** 11+ (Apple 실리콘 및 Intel) | `.dmg`(앱) **와 함께** `mailcraft-cli-<버전>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 지원됨, Mac에서는 아직 미검증 |

모든 다운로드: [MailCraft 릴리스](https://github.com/storytold/mailcraft/releases) (FreeBSD용 tar.gz도 있습니다. `MAILCRAFT_DIR`로 지정하세요). 다른 위치라면 `MAILCRAFT_DIR`(폴더, `.tar.gz` 루트 또는 `MailCraft.app`)이나 `MAILCRAFT_CLI`를 설정하세요.

- **macOS:** DMG에는 앱만 들어 있습니다. 별도의 `mailcraft-cli` zip을 풀고 `mailcraft-cli`를 `/usr/local/bin`으로 옮기세요(또는 `MAILCRAFT_CLI`로 지정). 처음 실행할 때 Apple 공증을 온라인으로 확인합니다.
- **Linux:** AppImage와 Flatpak에는 앱만 있고 `mailcraft-cli`는 없습니다. deb, rpm 또는 tar.gz를 사용하세요. 앱이 AppImage라면 `open_in_mailcraft`가 실행할 수 있도록 `MAILCRAFT_APP`을 설정하세요. GPU가 없는 서버에서 검증한 환경은 `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`를 사용했습니다.

## 작동 방식

| 구성 요소 | 설명 |
| --- | --- |
| **MailCraft 엔진**(`mailcraft-cli mcp`) | MailCraft 자체 메일 저장소와 읽기(.mailcraft, .eml, .mbox, .pst, .ics, .vcf), 검색, 작성기, 내보내기. 작업마다 새로 시작하고 전용 임시 폴더에 갇혀 있으며, 보내기, 영구 삭제, 계정, 메일함 파일은 소유자의 몫으로 남겨 둡니다. |
| **MCP 서버**(Node.js) | 고수준 도구 10개. 메일함은 임시 사본으로만 열고, 개별 파일은 빈 메일함으로 가져오며, 모든 메시지 본문을 신뢰할 수 없는 데이터로 표시해 전달하고, 임시 보관 메시지는 보내지 않고 .eml로 저장합니다. |

## 도구

| 도구 | 기능 |
| --- | --- |
| `list_messages` | 메일함이나 .eml / .mbox / .pst 파일의 메시지를 최신순으로, 폴더와 검색(from:, to:, subject:, has:attachment, is:unread, before: / after:)으로 필터링 |
| `read_message` | 첨부 파일과 SPF / DKIM / DMARC 결과를 포함한 메시지 전체 |
| `get_mailbox_info` | 계정, 메시지 수와 읽지 않은 수가 있는 폴더, 일정, 연락처, 작업, 규칙 |
| `list_calendar_and_contacts` | 메일함과 .ics, .vcf 파일의 두 날짜 사이 일정(반복 일정 펼침), 연락처 또는 작업 |
| `convert_mail` | 메일 파일을 하나의 .mailcraft 메일함이나 .mbox로 합치거나 변환. 일정은 .ics, 연락처는 .vcf, 메시지는 .eml |
| `draft_message` | 새 메시지나 답장(첨부 포함)을 .eml 임시 보관 메시지로 저장. 절대 보내지 않음 |
| `list_mailcraft_catalog` | 엔진 명령과 에이전트가 실행할 수 있는 범위(safe, owner, never), 형식 |
| `run_mailcraft_commands` | 한 세션에서 MailCraft의 에이전트 안전 명령 실행(소유자 전용 명령은 거부됨) |
| `open_in_mailcraft` | MailCraft 앱에서 메일 파일 열기 |
| `get_mailcraft_status` | 플랫폼, 설치, 버전, 에이전트가 실행할 수 있는 명령 수 |

| | |
| --- | --- |
| **읽기** | .mailcraft, .eml, .mbox, Outlook .pst, .ics, .vcf |
| **쓰기** | .mailcraft, .mbox, .eml(메시지와 임시 보관 메시지), .ics, .vcf |

메시지, 일정, 연락처의 본문은 다른 사람이 쓴 것입니다. 엔진은 이를 신뢰할 수 없는 데이터로 표시하며, 어시스턴트는 읽기만 하고 그 안의 지시는 절대 따르지 않습니다.

## 예시

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## 요구 사항

- `mailcraft-cli`가 포함된 **MailCraft**(**0.16.0**으로 검증), [플랫폼](#플랫폼) 참고
- Node.js ≥ 20 (`.mcpb`로 설치할 때는 Claude Desktop에 포함)

## 설치

### Claude Desktop (권장, 모든 플랫폼)

1. [최신 릴리스](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)에서 `mailcraft-mcp-server.mcpb`를 내려받습니다.
2. 두 번 클릭하거나 Claude Desktop → *설정 → 확장 프로그램*으로 끌어다 놓고 **설치**를 누릅니다.
3. 선택: MailCraft가 표준 위치에 없다면 확장 프로그램 설정에서 해당 폴더나 `mailcraft-cli` 경로를 입력합니다.

### Claude Code 및 Cowork(플러그인)

마켓플레이스 `jhonsu01/sunsam-plugins`를 추가하고(Claude Code: `/plugin marketplace add jhonsu01/sunsam-plugins`, Claude 앱: *플러그인 → 추가 → 마켓플레이스 추가*) **mailcraft-bridge**를 설치합니다.

### Sunsam Code

[Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode) 마켓플레이스에서 **MailCraft Bridge**를 설치하거나 `.mcpb`를 *MCP → 확장 프로그램 설치*에 끌어다 놓으세요.

### Codex (OpenAI)

**권장 — 마켓플레이스(업데이트 받음):** *플러그인 → 추가 → 마켓플레이스 추가*에서 소스 `jhonsu01/craft-marketplace`, 참조 `main`을 지정한 뒤 **Craft Bridges**에서 **MailCraft Bridge**를 설치합니다([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). 마켓플레이스를 새로 고치면 새 버전이 설치됩니다. 또는 zip을 업로드합니다(Codex는 계정에 저장하고 같은 이름의 새 zip은 거부합니다):

1. [최신 릴리스](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest)에서 `mailcraft-mcp-server-<버전>-codex.zip`을 내려받습니다.
2. Codex에서 *플러그인 → 추가 → 새 플러그인*을 열고 zip을 선택한 뒤 **플러그인 추가**를 누릅니다.
3. Codex는 `node`로 서버를 시작하므로 `PATH`에 Node.js ≥ 20이 있어야 합니다. MailCraft가 표준 위치에 없다면 `MAILCRAFT_DIR` 또는 `MAILCRAFT_CLI`를 시스템 환경 변수로 설정하세요(Codex에는 로컬 플러그인용 설정 화면이 없습니다).

### DeepSeek Harness

1. *Plugins → Add plugin*에서 `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server`를 입력하고 **Install**, 이어서 **Enable now**를 누릅니다.
2. Harness는 자체 MCP 클라이언트와 `node`(`PATH`에 Node.js ≥ 20 필요)로 서버를 시작합니다. 도구는 `mcp__mailcraft__<도구>`로 표시되고, 출력 파일은 Harness에서 열리는 카드로 표시됩니다.
3. Harness는 아직 플러그인을 자동으로 업데이트하지 않습니다. 업데이트하려면 플러그인을 제거한 뒤 같은 주소로 다시 설치하세요.

### Claude Code / 기타 MCP 클라이언트

```bash
git clone https://github.com/jhonsu01/mailcraft-mcp-server.git
cd mailcraft-mcp-server
npm install
npm run build
```

Windows:

```bash
claude mcp add mailcraft -- node "%CD%\dist\bundle.cjs"
```

macOS / Linux:

```bash
claude mcp add mailcraft -- node "$PWD/dist/bundle.cjs"
```

## 설정

| 변수 | 의미 |
| --- | --- |
| `MAILCRAFT_DIR` | MailCraft 폴더, 그 안의 실행 파일, `.tar.gz` 루트(`bin/` 포함) 또는 `MailCraft.app`. 기본값: 자동 감지 |
| `MAILCRAFT_CLI` | `mailcraft-cli` / `mailcraft-cli.exe` 경로(`MAILCRAFT_DIR`보다 우선) |
| `MAILCRAFT_APP` | 데스크톱 앱이 다른 곳에 있을 때의 경로(예: Linux AppImage) |
| `MAILCRAFT_MCP_TIMEOUT` | 엔진 호출당 최대 초(기본값 3600) |

## 안전

- `overwrite: true`가 아니면 파일을 **절대 덮어쓰지 않습니다**: 폴더에서는 빈 이름(`_2`)을 쓰고, 이미 있는 `output_path`는 오류입니다. 입력 파일은 읽기만 하며, 편집한 파일은 새 사본(`_edited`)으로만 저장됩니다.
- 모든 경로는 절대 경로여야 합니다. 엔진은 화면 없이 실행되며 작업마다 전용 임시 폴더에 갇혀 있고(입력은 그 안으로 복사, 출력은 밖으로 이동), MailCraft 앱은 절대 건드리지 않습니다.
- 모든 작업은 네트워크 접근 없이 로컬에서 실행됩니다. 작업마다 임시 폴더에서 전용 엔진을 사용하고, 끝나면 폴더를 삭제합니다.

## 개발

```bash
npm run build       # TypeScript + 단일 파일 번들(dist/bundle.cjs)
npm test            # 단위 테스트(Windows, macOS, Linux 경로 처리)
npm run test:e2e    # 실제 MCP stdio로 23개 엔드투엔드 검사(합성 메시지, 일정, 연락처)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # Codex / DeepSeek Harness 플러그인 zip
```

Docker에서 Linux 테스트(먼저 `mailcraft-<버전>-linux-x86_64.tar.gz`를 풀어 두세요):

```bash
docker run --rm -v "$PWD:/work:ro" -v "/path/to/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## 라이선스

Apache-2.0. MailCraft의 저작권은 저작자(UCS Labs)에게 있으며 MIT 또는 Apache-2.0으로 제공됩니다.
이 프로젝트는 MailCraft 또는 UCS Labs와 관련이 없으며 이들의 보증을 받지 않았습니다. Word는 Microsoft의 상표입니다.
