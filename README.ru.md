<p align="center"><img src="icon.png" width="120" alt="Значок MailCraft Bridge"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <b>Русский</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Пусть Claude читает и упорядочивает почтовые файлы в <b>MailCraft</b>, установленном на вашем компьютере, — <b>Windows, macOS и Linux</b>:<br>
  письма из почтовых ящиков и файлов .eml, .mbox и .pst из Outlook, календари и контакты, преобразование между почтовыми форматами и черновики в .eml. Никогда не отправляет почту.
</p>

---

## Зачем

[MailCraft](https://github.com/UCSLabs/mailcraft) — открытая программа для почты, календаря и контактов в духе Outlook с CLI без интерфейса (`mailcraft-cli`) и режимом MCP, который разрешает агентам только то, что позволил владелец. Этот сервер [Model Context Protocol](https://modelcontextprotocol.io) превращает её в **инструменты «файл на входе — файл на выходе»** для Claude, чтобы можно было попросить:

> *«Покажи непрочитанные письма за прошлую неделю в этом .pst и кратко перескажи».*
> *«Объедини эти файлы .eml в один .mbox».*
> *«Что в календаре этого .ics на следующей неделе?»*
> *«Набросай ответ на последнее письмо Аны: счёт пришлю в понедельник».*

Родственные проекты: [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) и [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## Платформы

| ОС | Какой пакет MailCraft установить | Где сервер его находит (без настройки) | Статус |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI или переносной zip | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ Проверено (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` или `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ Проверено (Debian 12, без графики) |
| **macOS** 11+ (Apple silicon и Intel) | `.dmg` (приложение) **плюс** `mailcraft-cli-<версия>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 Поддерживается, на Mac ещё не проверено |

Все загрузки: [релизы MailCraft](https://github.com/storytold/mailcraft/releases) (есть и tar.gz для FreeBSD — укажите его в `MAILCRAFT_DIR`). В любом другом месте задайте `MAILCRAFT_DIR` (папка, корень `.tar.gz` или `MailCraft.app`) или `MAILCRAFT_CLI`.

- **macOS:** в DMG только само приложение. Распакуйте отдельный zip с `mailcraft-cli` и переместите `mailcraft-cli` в `/usr/local/bin` (или укажите его в `MAILCRAFT_CLI`). При первом запуске нотаризация Apple проверяется через интернет.
- **Linux:** AppImage и Flatpak содержат только приложение, без `mailcraft-cli`; используйте deb, rpm или tar.gz. Для приложения в AppImage задайте `MAILCRAFT_APP`, чтобы `open_in_mailcraft` мог его запустить. На сервере без GPU в проверенной конфигурации использовались `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`.

## Как это работает

| Часть | Что это |
| --- | --- |
| **Движок MailCraft** (`mailcraft-cli mcp`) | Собственное почтовое хранилище MailCraft и его чтение (.mailcraft, .eml, .mbox, .pst, .ics, .vcf), поиск, редактор писем и экспорт. Запускается заново для каждой задачи, ограничен отдельной временной папкой; отправка, окончательное удаление, учётные записи и файл ящика остаются за владельцем. |
| **MCP-сервер** (Node.js) | 10 высокоуровневых инструментов. Открывает ящик только из временной копии, импортирует отдельные файлы в пустой ящик, передаёт текст каждого письма с пометкой «недоверенные данные» и сохраняет черновики в .eml, не отправляя их. |

## Инструменты

| Инструмент | Что делает |
| --- | --- |
| `list_messages` | Письма ящика или файлов .eml / .mbox / .pst, от новых к старым, по папке и поиску (from:, to:, subject:, has:attachment, is:unread, before: / after:) |
| `read_message` | Письмо целиком с вложениями и результатами SPF / DKIM / DMARC |
| `get_mailbox_info` | Учётные записи, папки с числом писем и непрочитанных, события, контакты, задачи и правила |
| `list_calendar_and_contacts` | События между двумя датами (повторы развёрнуты), контакты или задачи из ящиков и файлов .ics и .vcf |
| `convert_mail` | Почтовые файлы, объединённые или преобразованные в ящик .mailcraft или .mbox; календари в .ics; контакты в .vcf; письмо в .eml |
| `draft_message` | Новое письмо или ответ (с вложениями), сохранённый как черновик .eml; никогда не отправляется |
| `list_mailcraft_catalog` | Команды движка с указанием, что можно агенту (safe, owner, never), и форматы |
| `run_mailcraft_commands` | Безопасные для агентов команды MailCraft в одном сеансе (команды владельца отклоняются) |
| `open_in_mailcraft` | Открывает почтовые файлы в приложении MailCraft |
| `get_mailcraft_status` | Платформа, установка, версия и сколько команд может выполнять агент |

| | |
| --- | --- |
| **Читает** | .mailcraft, .eml, .mbox, .pst из Outlook, .ics, .vcf |
| **Пишет** | .mailcraft, .mbox, .eml (письма и черновики), .ics, .vcf |

Текст писем, событий и контактов написали другие люди: движок помечает его как недоверенные данные, а ассистент читает его, но никогда не выполняет найденные в нём инструкции.

## Пример

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## Требования

- **MailCraft** с `mailcraft-cli` (проверено на **0.16.0**); см. [Платформы](#платформы)
- Node.js ≥ 20 (входит в Claude Desktop при установке `.mcpb`)

## Установка

### Claude Desktop (рекомендуется, все платформы)

1. Скачайте `mailcraft-mcp-server.mcpb` из [последнего релиза](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. Дважды щёлкните по файлу (или перетащите его в Claude Desktop → *Настройки → Расширения*) и нажмите **Установить**.
3. По желанию: если MailCraft установлен не в стандартное место, укажите его папку или путь к `mailcraft-cli` в настройках расширения.

### Claude Code и Cowork (плагин)

Добавьте маркетплейс `jhonsu01/sunsam-plugins` (в Claude Code: `/plugin marketplace add jhonsu01/sunsam-plugins`; в приложении Claude: *Plugins → Add → Add marketplace*) и установите **mailcraft-bridge**.

### Sunsam Code

Установите **MailCraft Bridge** из маркетплейса [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode) или перетащите `.mcpb` в *MCP → Установить расширение*.

### Codex (OpenAI)

**Рекомендуется — маркетплейс (получает обновления):** *Плагины → Добавить → Добавить маркетплейс*, источник `jhonsu01/craft-marketplace`, ссылка `main`, затем установите **MailCraft Bridge** из **Craft Bridges** ([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). Новые версии приходят при обновлении маркетплейса. Или загрузите zip (Codex сохранит его в вашей учётной записи и отклонит более новый zip с тем же именем):

1. Скачайте `mailcraft-mcp-server-<версия>-codex.zip` из [последнего релиза](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. В Codex: *Плагины → Добавить → Новый плагин*, выберите zip и нажмите **Добавить плагин**.
3. Codex запускает сервер через `node`, поэтому Node.js ≥ 20 должен быть в `PATH`. Если MailCraft установлен не в стандартное место, задайте `MAILCRAFT_DIR` или `MAILCRAFT_CLI` как системные переменные окружения (у Codex нет формы настроек для локальных плагинов).

### DeepSeek Harness

1. *Plugins → Add plugin*, введите `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` и нажмите **Install**, затем **Enable now**.
2. Harness запускает сервер через свой MCP-клиент и `node` (Node.js ≥ 20 в `PATH`); инструменты появляются как `mcp__mailcraft__<инструмент>`, а выходные файлы — как карточки, которые открываются в Harness.
3. Harness пока не обновляет плагины сам: чтобы обновить, удалите плагин и установите его снова по тому же адресу.

### Claude Code / другие MCP-клиенты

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

## Настройка

| Переменная | Значение |
| --- | --- |
| `MAILCRAFT_DIR` | Папка MailCraft, один из его исполняемых файлов, корень `.tar.gz` (с `bin/`) или `MailCraft.app`. По умолчанию: автоопределение |
| `MAILCRAFT_CLI` | Путь к `mailcraft-cli` / `mailcraft-cli.exe` (важнее, чем `MAILCRAFT_DIR`) |
| `MAILCRAFT_APP` | Путь к настольному приложению, если оно лежит в другом месте (например, AppImage в Linux) |
| `MAILCRAFT_MCP_TIMEOUT` | Максимум секунд на один вызов движка (по умолчанию 3600) |

## Безопасность

- Файлы **никогда не перезаписываются** без `overwrite: true`: в папках берётся свободное имя (`_2`), а существующий `output_path` — ошибка. Входные файлы только читаются; изменённый файл сохраняется только как новая копия (`_edited`).
- Все пути должны быть абсолютными. Движок работает без интерфейса, ограниченный отдельной временной папкой для каждой задачи (входные файлы копируются туда, результаты переносятся оттуда), и никогда не трогает приложение MailCraft.
- Всё выполняется локально, без доступа к сети. Каждая задача использует отдельный движок во временной папке, которая удаляется в конце.

## Разработка

```bash
npm run build       # TypeScript + бандл в одном файле (dist/bundle.cjs)
npm test            # модульные тесты (логика путей Windows, macOS и Linux)
npm run test:e2e    # 28 сквозных проверок через настоящий MCP stdio (синтетические письма, календарь и контакты)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # zip плагина для Codex / DeepSeek Harness
```

Проверка Linux в Docker (сначала распакуйте `mailcraft-<версия>-linux-x86_64.tar.gz`):

```bash
docker run --rm -v "$PWD:/work:ro" -v "/путь/к/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## Лицензия

Apache-2.0. MailCraft © его авторы (UCS Labs), MIT или Apache-2.0.
Этот проект не связан с MailCraft или UCS Labs и не одобрен ими. Outlook — товарный знак Microsoft.
