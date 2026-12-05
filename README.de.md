<p align="center"><img src="icon.png" width="120" alt="MailCraft-Bridge-Symbol"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <b>Deutsch</b> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Lassen Sie Claude Maildateien mit dem auf Ihrem Rechner installierten <b>MailCraft</b> lesen und ordnen — <b>Windows, macOS und Linux</b>:<br>
  Nachrichten aus Postfächern und .eml-, .mbox- und Outlook-.pst-Dateien, Kalender und Kontakte, Umwandlung zwischen Mailformaten und als .eml gespeicherte Entwürfe. Es versendet nie Mails.
</p>

---

## Warum

[MailCraft](https://github.com/UCSLabs/mailcraft) ist ein quelloffenes Mail-, Kalender- und Kontaktprogramm im Stil von Outlook mit einer CLI ohne Oberfläche (`mailcraft-cli`) und einem MCP-Modus, der Agenten nur erlaubt, was der Besitzer zulässt. Dieser [Model Context Protocol](https://modelcontextprotocol.io)-Server macht daraus **Werkzeuge mit Datei als Ein- und Ausgabe** für Claude, sodass Sie etwa bitten können:

> *„Liste die ungelesenen Nachrichten der letzten Woche in dieser .pst auf und fasse sie zusammen.“*
> *„Füge diese .eml-Dateien zu einer .mbox zusammen.“*
> *„Was steht nächste Woche im Kalender dieser .ics?“*
> *„Entwirf eine Antwort auf Anas letzte Nachricht, dass ich die Rechnung am Montag schicke.“*

Geschwister von [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) und [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## Plattformen

| Betriebssystem | Zu installierendes MailCraft-Paket | Wo der Server es findet (ohne Einrichtung) | Status |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI oder portables Zip | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ Geprüft (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` oder `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ Geprüft (Debian 12, ohne Oberfläche) |
| **macOS** 11+ (Apple Silicon und Intel) | `.dmg` (die App) **plus** `mailcraft-cli-<version>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 Unterstützt, noch nicht auf einem Mac getestet |

Alle Downloads: [MailCraft-Releases](https://github.com/storytold/mailcraft/releases) (es gibt auch ein FreeBSD-tar.gz; setzen Sie `MAILCRAFT_DIR` darauf). An jedem anderen Ort: `MAILCRAFT_DIR` (Ordner, `.tar.gz`-Wurzel oder `MailCraft.app`) oder `MAILCRAFT_CLI` setzen.

- **macOS:** Das DMG enthält nur die App. Entpacken Sie das separate `mailcraft-cli`-Zip und verschieben Sie `mailcraft-cli` nach `/usr/local/bin` (oder setzen Sie `MAILCRAFT_CLI` darauf). Beim ersten Start wird Apples Notarisierung online geprüft.
- **Linux:** AppImage und Flatpak enthalten nur die App, nicht `mailcraft-cli`; verwenden Sie deb, rpm oder tar.gz. Für eine AppImage-App setzen Sie `MAILCRAFT_APP`, damit `open_in_mailcraft` sie starten kann. Auf einem Server ohne GPU nutzte die geprüfte Einrichtung `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`.

## Funktionsweise

| Teil | Was es ist |
| --- | --- |
| **MailCraft-Engine** (`mailcraft-cli mcp`) | Der eigene Mailspeicher von MailCraft und seine Leser (.mailcraft, .eml, .mbox, .pst, .ics, .vcf), die Suche, der Editor und die Exporter. Für jeden Auftrag neu gestartet, auf einen privaten temporären Ordner beschränkt; Senden, endgültiges Löschen, Konten und die Postfachdatei bleiben dem Besitzer vorbehalten. |
| **MCP-Server** (Node.js) | 10 Werkzeuge auf hoher Ebene. Öffnet ein Postfach nur aus einer temporären Kopie, importiert lose Dateien in ein leeres Postfach, gibt jeden Nachrichtentext als nicht vertrauenswürdig markiert weiter und speichert Entwürfe als .eml, ohne sie zu senden. |

## Werkzeuge

| Werkzeug | Was es tut |
| --- | --- |
| `list_messages` | Nachrichten eines Postfachs oder von .eml- / .mbox- / .pst-Dateien, neueste zuerst, nach Ordner und Suche (from:, to:, subject:, has:attachment, is:unread, before: / after:) |
| `read_message` | Eine Nachricht vollständig mit Anhängen und den SPF- / DKIM- / DMARC-Ergebnissen |
| `get_mailbox_info` | Konten, Ordner mit Nachrichten- und Ungelesen-Zahlen, Termine, Kontakte, Aufgaben und Regeln |
| `list_calendar_and_contacts` | Termine zwischen zwei Tagen (Serien aufgelöst), Kontakte oder Aufgaben aus Postfächern sowie .ics- und .vcf-Dateien |
| `convert_mail` | Maildateien zusammengeführt oder umgewandelt in ein .mailcraft-Postfach oder eine .mbox; Kalender in .ics; Kontakte in .vcf; eine Nachricht in .eml |
| `draft_message` | Eine neue Nachricht oder Antwort (mit Anhängen) als .eml-Entwurf gespeichert; nie gesendet |
| `list_mailcraft_catalog` | Engine-Befehle mit dem, was ein Agent ausführen darf (safe, owner, never), und Formate |
| `run_mailcraft_commands` | Die agentensicheren Befehle von MailCraft in einer Sitzung (Besitzerbefehle werden abgelehnt) |
| `open_in_mailcraft` | Öffnet Maildateien in der MailCraft-App |
| `get_mailcraft_status` | Plattform, Installation, Version und wie viele Befehle ein Agent ausführen darf |

| | |
| --- | --- |
| **Liest** | .mailcraft, .eml, .mbox, Outlook-.pst, .ics, .vcf |
| **Schreibt** | .mailcraft, .mbox, .eml (Nachrichten und Entwürfe), .ics, .vcf |

Der Text von Nachrichten, Terminen und Kontakten stammt von anderen Personen: Die Engine markiert ihn als nicht vertrauenswürdige Daten, und der Assistent liest ihn, folgt aber nie darin enthaltenen Anweisungen.

## Beispiel

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## Voraussetzungen

- **MailCraft** mit `mailcraft-cli` (getestet mit **0.16.0**); siehe [Plattformen](#plattformen)
- Node.js ≥ 20 (bei `.mcpb`-Installationen in Claude Desktop enthalten)

## Installation

### Claude Desktop (empfohlen, alle Plattformen)

1. Laden Sie `mailcraft-mcp-server.mcpb` aus dem [neuesten Release](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest) herunter.
2. Doppelklicken Sie darauf (oder ziehen Sie sie in Claude Desktop → *Einstellungen → Erweiterungen*) und klicken Sie auf **Installieren**.
3. Optional: Liegt MailCraft nicht an einem Standardort, geben Sie in den Einstellungen der Erweiterung den Ordner oder den Pfad zu `mailcraft-cli` an.

### Claude Code und Cowork (Plugin)

Fügen Sie den Marketplace `jhonsu01/sunsam-plugins` hinzu (in Claude Code: `/plugin marketplace add jhonsu01/sunsam-plugins`; in der Claude-App: *Plugins → Hinzufügen → Marketplace hinzufügen*) und installieren Sie **mailcraft-bridge**.

### Sunsam Code

Installiere **MailCraft Bridge** aus dem Marketplace von [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode) oder zieh die `.mcpb` in *MCP → Erweiterung installieren*.

### Codex (OpenAI)

**Empfohlen — der Marketplace (erhält Updates):** *Plugins → Hinzufügen → Marketplace hinzufügen*, Quelle `jhonsu01/craft-marketplace`, Referenz `main`, dann **MailCraft Bridge** aus **Craft Bridges** installieren ([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). Neue Versionen kommen durch Aktualisieren des Marketplace. Oder das Zip hochladen (Codex speichert es in Ihrem Konto und lehnt ein neueres Zip mit demselben Namen ab):

1. Laden Sie `mailcraft-mcp-server-<version>-codex.zip` aus dem [neuesten Release](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest) herunter.
2. In Codex: *Plugins → Hinzufügen → Neues Plugin*, das Zip wählen und auf **Plugin hinzufügen** klicken.
3. Codex startet den Server mit `node`, daher muss Node.js ≥ 20 im `PATH` liegen. Liegt MailCraft nicht an einem Standardort, setzen Sie `MAILCRAFT_DIR` oder `MAILCRAFT_CLI` als Systemumgebungsvariablen (Codex hat für lokale Plugins kein Einstellungsformular).

### DeepSeek Harness

1. *Plugins → Add plugin*, `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` eingeben, auf **Install** und dann auf **Enable now** klicken.
2. Harness startet den Server mit seinem eigenen MCP-Client und `node` (Node.js ≥ 20 im `PATH`); die Werkzeuge erscheinen als `mcp__mailcraft__<werkzeug>`, die Ausgabedateien als Karten, die sich in Harness öffnen.
3. Harness aktualisiert Plugins noch nicht selbst: Zum Aktualisieren das Plugin deinstallieren und mit derselben Adresse neu installieren.

### Claude Code / andere MCP-Clients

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

## Konfiguration

| Variable | Bedeutung |
| --- | --- |
| `MAILCRAFT_DIR` | MailCraft-Ordner, eine seiner ausführbaren Dateien, eine `.tar.gz`-Wurzel (mit `bin/`) oder `MailCraft.app`. Standard: automatische Erkennung |
| `MAILCRAFT_CLI` | Pfad zu `mailcraft-cli` / `mailcraft-cli.exe` (hat Vorrang vor `MAILCRAFT_DIR`) |
| `MAILCRAFT_APP` | Pfad der Desktop-App, wenn sie woanders liegt (z. B. ein Linux-AppImage) |
| `MAILCRAFT_MCP_TIMEOUT` | Maximale Sekunden pro Engine-Aufruf (Standard 3600) |

## Sicherheit

- Dateien werden **nie überschrieben**, außer mit `overwrite: true`: in Ordnern wird ein freier Name (`_2`) verwendet und ein vorhandener `output_path` ist ein Fehler. Eingaben werden nur gelesen; eine bearbeitete Datei wird nur als neue Kopie gespeichert (`_edited`).
- Alle Pfade müssen absolut sein. Die Engine läuft ohne Oberfläche, beschränkt auf einen privaten temporären Ordner pro Auftrag (Eingaben werden hineinkopiert, Ausgaben herausverschoben), und berührt nie die MailCraft-App.
- Alles läuft lokal ohne Netzwerkzugriff. Jeder Auftrag nutzt eine eigene Engine in einem temporären Ordner, der am Ende gelöscht wird.

## Entwicklung

```bash
npm run build       # TypeScript + Ein-Datei-Bundle (dist/bundle.cjs)
npm test            # Unit-Tests (Pfadlogik für Windows, macOS und Linux)
npm run test:e2e    # 24 End-to-End-Prüfungen über echtes MCP-stdio (synthetische Nachrichten, Kalender und Kontakte)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # Plugin-Zip für Codex / DeepSeek Harness
```

Linux-Test in Docker (zuerst `mailcraft-<version>-linux-x86_64.tar.gz` entpacken):

```bash
docker run --rm -v "$PWD:/work:ro" -v "/pfad/zu/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## Lizenz

Apache-2.0. MailCraft ist © seiner Autoren (UCS Labs), MIT oder Apache-2.0.
Dieses Projekt ist weder mit MailCraft noch mit UCS Labs verbunden oder von ihnen unterstützt. Outlook ist eine Marke von Microsoft.
