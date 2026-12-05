<p align="center"><img src="icon.png" width="120" alt="Icône de MailCraft Bridge"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <b>Français</b> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Laissez Claude lire et organiser des fichiers de messagerie avec le <b>MailCraft</b> installé sur votre ordinateur — <b>Windows, macOS et Linux</b> :<br>
  messages de boîtes aux lettres et de fichiers .eml, .mbox et .pst d’Outlook, calendriers et contacts, conversion entre formats de messagerie et brouillons enregistrés en .eml. Il n’envoie jamais de courrier.
</p>

---

## Pourquoi

[MailCraft](https://github.com/UCSLabs/mailcraft) est un logiciel de messagerie, calendrier et contacts open source dans l'esprit d'Outlook, avec une CLI sans interface (`mailcraft-cli`) et un mode MCP qui ne laisse les agents faire que ce que le propriétaire autorise. Ce serveur [Model Context Protocol](https://modelcontextprotocol.io) le transforme en **outils fichier en entrée / fichier en sortie** pour Claude, pour demander par exemple :

> *« Liste les messages non lus de la semaine dernière dans ce .pst et résume-les. »*
> *« Fusionne ces fichiers .eml en un seul .mbox. »*
> *« Qu'y a-t-il dans le calendrier de ce .ics la semaine prochaine ? »*
> *« Rédige une réponse au dernier message d'Ana pour dire que j'envoie la facture lundi. »*

Frère de [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) et [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## Plateformes

| OS | Paquet MailCraft à installer | Où le serveur le trouve (sans configuration) | État |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI ou zip portable | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ Vérifié (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` ou `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ Vérifié (Debian 12, sans interface) |
| **macOS** 11+ (Apple silicon et Intel) | `.dmg` (l'application) **plus** `mailcraft-cli-<version>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 Pris en charge, pas encore testé sur un Mac |

Tous les téléchargements : [versions de MailCraft](https://github.com/storytold/mailcraft/releases) (il existe aussi un tar.gz pour FreeBSD ; pointez `MAILCRAFT_DIR` dessus). Ailleurs : définissez `MAILCRAFT_DIR` (dossier, racine du `.tar.gz` ou `MailCraft.app`) ou `MAILCRAFT_CLI`.

- **macOS :** le DMG ne contient que l'application. Décompressez le zip séparé de `mailcraft-cli` et déplacez `mailcraft-cli` vers `/usr/local/bin` (ou pointez `MAILCRAFT_CLI` dessus). Le premier lancement vérifie en ligne la notarisation d'Apple.
- **Linux :** l'AppImage et le Flatpak ne contiennent que l'application, pas `mailcraft-cli` ; utilisez le deb, le rpm ou le tar.gz. Pour une application AppImage, définissez `MAILCRAFT_APP` pour que `open_in_mailcraft` puisse la lancer. Sur un serveur sans GPU, la configuration vérifiée utilisait `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`.

## Fonctionnement

| Élément | Ce que c'est |
| --- | --- |
| **Moteur MailCraft** (`mailcraft-cli mcp`) | Le stockage de messagerie de MailCraft lui-même et ses lecteurs (.mailcraft, .eml, .mbox, .pst, .ics, .vcf), la recherche, l’éditeur de messages et les exports. Lancé à neuf pour chaque tâche, confiné à un dossier temporaire privé ; l’envoi, la suppression définitive, les comptes et le fichier de la boîte restent au propriétaire. |
| **Serveur MCP** (Node.js) | 10 outils de haut niveau. N'ouvre une boîte que depuis une copie temporaire, importe les fichiers isolés dans une boîte vide, transmet le texte de chaque message marqué comme non fiable et enregistre les brouillons en .eml sans les envoyer. |

## Outils

| Outil | Ce qu'il fait |
| --- | --- |
| `list_messages` | Messages d'une boîte ou de fichiers .eml / .mbox / .pst, du plus récent au plus ancien, par dossier et recherche (from:, to:, subject:, has:attachment, is:unread, before: / after:) |
| `read_message` | Un message complet avec ses pièces jointes et les résultats SPF / DKIM / DMARC |
| `get_mailbox_info` | Comptes, dossiers avec messages et non lus, événements, contacts, tâches et règles |
| `list_calendar_and_contacts` | Événements entre deux jours (répétitions développées), contacts ou tâches de boîtes et de fichiers .ics et .vcf |
| `convert_mail` | Fichiers de messagerie fusionnés ou convertis en une boîte .mailcraft ou un .mbox ; calendriers en .ics ; contacts en .vcf ; un message en .eml |
| `draft_message` | Un nouveau message ou une réponse (avec pièces jointes) enregistré en brouillon .eml ; jamais envoyé |
| `list_mailcraft_catalog` | Commandes du moteur avec ce qu’un agent peut exécuter (safe, owner, never) et formats |
| `run_mailcraft_commands` | Les commandes de MailCraft sûres pour les agents dans une session (celles du propriétaire sont refusées) |
| `open_in_mailcraft` | Ouvre des fichiers de messagerie dans l'app MailCraft |
| `get_mailcraft_status` | Plateforme, installation, version et nombre de commandes permises à un agent |

| | |
| --- | --- |
| **Lit** | .mailcraft, .eml, .mbox, .pst d’Outlook, .ics, .vcf |
| **Écrit** | .mailcraft, .mbox, .eml (messages et brouillons), .ics, .vcf |

Le texte des messages, événements et contacts a été écrit par d'autres personnes : le moteur le marque comme donnée non fiable, et l'assistant le lit sans jamais suivre les instructions qu'il contient.

## Exemple

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## Prérequis

- **MailCraft** avec `mailcraft-cli` (testé avec **0.16.0**) ; voir [Plateformes](#plateformes)
- Node.js ≥ 20 (fourni avec Claude Desktop pour les installations `.mcpb`)

## Installation

### Claude Desktop (recommandé, toutes plateformes)

1. Téléchargez `mailcraft-mcp-server.mcpb` depuis la [dernière version](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. Double-cliquez dessus (ou glissez-le dans Claude Desktop → *Paramètres → Extensions*) et cliquez sur **Installer**.
3. Facultatif : si MailCraft n'est pas à un emplacement standard, indiquez son dossier ou le chemin de `mailcraft-cli` dans les paramètres de l'extension.

### Claude Code et Cowork (plugin)

Ajoutez la marketplace `jhonsu01/sunsam-plugins` (dans Claude Code : `/plugin marketplace add jhonsu01/sunsam-plugins` ; dans l'app Claude : *Plugins → Ajouter → Ajouter une marketplace*) et installez **mailcraft-bridge**.

### Sunsam Code

Installez **MailCraft Bridge** depuis la marketplace de [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode), ou déposez le `.mcpb` dans *MCP → Installer une extension*.

### Codex (OpenAI)

**Recommandé — le marketplace (reçoit les mises à jour) :** *Plugins → Ajouter → Ajouter un marketplace*, source `jhonsu01/craft-marketplace`, référence `main`, puis installez **MailCraft Bridge** depuis **Craft Bridges** ([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). Les nouvelles versions arrivent en actualisant le marketplace. Ou envoyez le zip (Codex le garde dans votre compte et refuse un zip plus récent portant le même nom) :

1. Téléchargez `mailcraft-mcp-server-<version>-codex.zip` depuis la [dernière version](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. Dans Codex : *Plugins → Ajouter → Nouveau plugin*, choisissez le zip et cliquez sur **Ajouter le plugin**.
3. Codex lance le serveur avec `node` : Node.js ≥ 20 doit donc être dans le `PATH`. Si MailCraft n'est pas à un emplacement standard, définissez `MAILCRAFT_DIR` ou `MAILCRAFT_CLI` comme variables d'environnement système (Codex n'a pas de formulaire de paramètres pour les plugins locaux).

### DeepSeek Harness

1. *Plugins → Add plugin*, saisissez `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` puis cliquez sur **Install**, puis sur **Enable now**.
2. Harness lance le serveur avec son propre client MCP et `node` (Node.js ≥ 20 dans le `PATH`) ; les outils apparaissent sous la forme `mcp__mailcraft__<outil>` et les fichiers produits comme des cartes qui s'ouvrent dans Harness.
3. Harness ne met pas encore les plugins à jour tout seul : pour mettre à jour, désinstallez le plugin puis réinstallez-le avec la même adresse.

### Claude Code / autres clients MCP

```bash
git clone https://github.com/jhonsu01/mailcraft-mcp-server.git
cd mailcraft-mcp-server
npm install
npm run build
```

Windows :

```bash
claude mcp add mailcraft -- node "%CD%\dist\bundle.cjs"
```

macOS / Linux :

```bash
claude mcp add mailcraft -- node "$PWD/dist/bundle.cjs"
```

## Configuration

| Variable | Signification |
| --- | --- |
| `MAILCRAFT_DIR` | Dossier de MailCraft, l'un de ses exécutables, la racine d'un `.tar.gz` (avec `bin/`) ou `MailCraft.app`. Par défaut : détection automatique |
| `MAILCRAFT_CLI` | Chemin de `mailcraft-cli` / `mailcraft-cli.exe` (prioritaire sur `MAILCRAFT_DIR`) |
| `MAILCRAFT_APP` | Chemin de l'application de bureau si elle est ailleurs (par ex. une AppImage Linux) |
| `MAILCRAFT_MCP_TIMEOUT` | Nombre maximal de secondes par appel au moteur (3600 par défaut) |

## Sécurité

- Les fichiers ne sont **jamais écrasés** sans `overwrite: true` : dans un dossier, un nom libre (`_2`) est utilisé et un `output_path` existant est une erreur. Les entrées sont seulement lues ; un fichier modifié est enregistré uniquement comme nouvelle copie (`_edited`).
- Tous les chemins doivent être absolus. Le moteur tourne sans interface, confiné à un dossier temporaire privé pour chaque tâche (les entrées y sont copiées, les sorties en sont déplacées), et ne touche jamais l'app MailCraft.
- Tout s'exécute en local, sans accès réseau. Chaque tâche utilise un moteur privé dans un dossier temporaire supprimé à la fin.

## Développement

```bash
npm run build       # TypeScript + bundle en un seul fichier (dist/bundle.cjs)
npm test            # tests unitaires (logique des chemins Windows, macOS et Linux)
npm run test:e2e    # 23 vérifications de bout en bout via un vrai MCP stdio (messages, calendrier et contacts synthétiques)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # zip du plugin Codex / DeepSeek Harness
```

Test Linux dans Docker (décompressez d'abord `mailcraft-<version>-linux-x86_64.tar.gz`) :

```bash
docker run --rm -v "$PWD:/work:ro" -v "/chemin/vers/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## Licence

Apache-2.0. MailCraft est © ses auteurs (UCS Labs), MIT ou Apache-2.0.
Ce projet n'est ni affilié ni approuvé par MailCraft ou UCS Labs. Outlook est une marque de Microsoft.
