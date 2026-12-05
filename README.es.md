<p align="center"><img src="icon.png" width="120" alt="Icono de MailCraft Bridge"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <b>Español</b> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Deja que Claude lea y organice archivos de correo con el <b>MailCraft</b> instalado en tu equipo — <b>Windows, macOS y Linux</b>:<br>
  mensajes de buzones y de archivos .eml, .mbox y .pst de Outlook, calendarios y contactos, conversión entre formatos de correo y borradores guardados como .eml. Nunca envía correo.
</p>

---

## Por qué

[MailCraft](https://github.com/UCSLabs/mailcraft) es un programa de correo, calendario y contactos de código abierto al estilo de Outlook, con una CLI sin interfaz (`mailcraft-cli`) y un modo MCP que solo deja a los agentes hacer lo que el dueño permite. Este servidor [Model Context Protocol](https://modelcontextprotocol.io) lo convierte en **herramientas de archivo de entrada / archivo de salida** para Claude, para que puedas pedir cosas como:

> *"Lista los mensajes sin leer de la semana pasada en este .pst y resúmelos."*
> *"Une estos archivos .eml en un solo .mbox."*
> *"¿Qué hay en el calendario de este .ics la próxima semana?"*
> *"Redacta una respuesta al último mensaje de Ana diciendo que envío la factura el lunes."*

Hermano de [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) y [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## Plataformas

| SO | Paquete de MailCraft que instalar | Dónde lo encuentra el servidor (sin configurar nada) | Estado |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI o zip portable | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ Verificado (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` o `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ Verificado (Debian 12, sin interfaz) |
| **macOS** 11+ (Apple silicon e Intel) | `.dmg` (la app) **más** `mailcraft-cli-<versión>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 Soportado, aún sin probar en un Mac |

Todas las descargas: [versiones de MailCraft](https://github.com/storytold/mailcraft/releases) (también hay un tar.gz para FreeBSD; apunta `MAILCRAFT_DIR` a él). En cualquier otra ubicación: define `MAILCRAFT_DIR` (carpeta, raíz del `.tar.gz` o `MailCraft.app`) o `MAILCRAFT_CLI`.

- **macOS:** el DMG solo contiene la app. Descomprime el zip aparte de `mailcraft-cli` y mueve `mailcraft-cli` a `/usr/local/bin` (o apunta `MAILCRAFT_CLI` a él). La primera ejecución comprueba en línea la notarización de Apple.
- **Linux:** la AppImage y el Flatpak solo contienen la app, no `mailcraft-cli`; usa el deb, el rpm o el tar.gz. Para una app AppImage, define `MAILCRAFT_APP` para que `open_in_mailcraft` pueda abrirla. En un servidor sin GPU, la configuración verificada usó `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`.

## Cómo funciona

| Parte | Qué es |
| --- | --- |
| **Motor de MailCraft** (`mailcraft-cli mcp`) | El propio almacén de correo de MailCraft y sus lectores (.mailcraft, .eml, .mbox, .pst, .ics, .vcf), la búsqueda, el redactor y los exportadores. Se inicia nuevo en cada trabajo, confinado a una carpeta temporal privada; enviar, borrar definitivamente, las cuentas y el archivo del buzón quedan para el dueño. |
| **Servidor MCP** (Node.js) | 10 herramientas de alto nivel. Abre un buzón solo desde una copia temporal, importa archivos sueltos en un buzón vacío, entrega el texto de cada mensaje marcado como no fiable y guarda borradores como archivos .eml sin enviarlos. |

## Herramientas

| Herramienta | Qué hace |
| --- | --- |
| `list_messages` | Mensajes de un buzón o de archivos .eml / .mbox / .pst, del más nuevo al más antiguo, por carpeta y búsqueda (from:, to:, subject:, has:attachment, is:unread, before: / after:) |
| `read_message` | Un mensaje completo con sus adjuntos y los resultados SPF / DKIM / DMARC |
| `get_mailbox_info` | Cuentas, carpetas con mensajes y no leídos, eventos, contactos, tareas y reglas |
| `list_calendar_and_contacts` | Eventos entre dos días (con las repeticiones expandidas), contactos o tareas de buzones y de archivos .ics y .vcf |
| `convert_mail` | Archivos de correo unidos o convertidos en un buzón .mailcraft o un .mbox; calendarios a .ics; contactos a .vcf; un mensaje a .eml |
| `draft_message` | Un mensaje nuevo o una respuesta (con adjuntos) guardado como borrador .eml; nunca se envía |
| `list_mailcraft_catalog` | Comandos del motor con lo que un agente puede ejecutar (safe, owner, never) y formatos |
| `run_mailcraft_commands` | Los comandos seguros para agentes de MailCraft en una sesión (los del dueño se rechazan) |
| `open_in_mailcraft` | Abre archivos de correo en la app de MailCraft |
| `get_mailcraft_status` | Plataforma, instalación, versión y cuántos comandos puede ejecutar un agente |

| | |
| --- | --- |
| **Lee** | .mailcraft, .eml, .mbox, .pst de Outlook, .ics, .vcf |
| **Escribe** | .mailcraft, .mbox, .eml (mensajes y borradores), .ics, .vcf |

El texto de mensajes, eventos y contactos lo escribieron otras personas: el motor lo marca como datos no fiables, y el asistente lo lee pero nunca sigue instrucciones que encuentre en él.

## Ejemplo

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## Requisitos

- **MailCraft** con `mailcraft-cli` (probado con **0.16.0**); ver [Plataformas](#plataformas)
- Node.js ≥ 20 (incluido en Claude Desktop para instalaciones `.mcpb`)

## Instalación

### Claude Desktop (recomendado, todas las plataformas)

1. Descarga `mailcraft-mcp-server.mcpb` de la [última versión](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. Haz doble clic (o arrástralo a Claude Desktop → *Configuración → Extensiones*) y pulsa **Instalar**.
3. Opcional: si MailCraft no está en una ubicación estándar, indica su carpeta o la ruta de `mailcraft-cli` en la configuración de la extensión.

### Claude Code y Cowork (plugin)

Añade el marketplace `jhonsu01/sunsam-plugins` (en Claude Code: `/plugin marketplace add jhonsu01/sunsam-plugins`; en la app de Claude: *Plugins → Añadir → Añadir marketplace*) e instala **mailcraft-bridge**.

### Sunsam Code

Instala **MailCraft Bridge** desde el marketplace de [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode), o suelta el `.mcpb` en *MCP → Instalar extensión*.

### Codex (OpenAI)

**Recomendado — el marketplace (recibe actualizaciones):** *Complementos → Añadir → Añadir marketplace*, origen `jhonsu01/craft-marketplace`, referencia `main`, y luego instala **MailCraft Bridge** desde **Craft Bridges** ([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). Las versiones nuevas llegan al actualizar el marketplace. O sube el zip (Codex lo guarda en tu cuenta y rechaza un zip más nuevo con el mismo nombre):

1. Descarga `mailcraft-mcp-server-<versión>-codex.zip` de la [última versión](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. En Codex: *Complementos → Añadir → Nuevo complemento*, elige el zip y pulsa **Añadir complemento**.
3. Codex arranca el servidor con `node`, así que Node.js ≥ 20 debe estar en el `PATH`. Si MailCraft no está en una ubicación estándar, define `MAILCRAFT_DIR` o `MAILCRAFT_CLI` como variables de entorno del sistema (Codex no tiene formulario de configuración para complementos locales).

### DeepSeek Harness

1. *Plugins → Add plugin*, escribe `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` y pulsa **Install** y luego **Enable now**.
2. Harness arranca el servidor con su propio cliente MCP y `node` (Node.js ≥ 20 en el `PATH`); las herramientas aparecen como `mcp__mailcraft__<herramienta>` y los archivos de salida como tarjetas que se abren en Harness.
3. Harness aún no actualiza los plugins por sí solo: para actualizar, desinstala el plugin y vuelve a instalarlo con la misma dirección.

### Claude Code / otros clientes MCP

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

## Configuración

| Variable | Significado |
| --- | --- |
| `MAILCRAFT_DIR` | Carpeta de MailCraft, uno de sus ejecutables, la raíz de un `.tar.gz` (con `bin/`) o `MailCraft.app`. Por defecto: detección automática |
| `MAILCRAFT_CLI` | Ruta de `mailcraft-cli` / `mailcraft-cli.exe` (tiene prioridad sobre `MAILCRAFT_DIR`) |
| `MAILCRAFT_APP` | Ruta de la app de escritorio cuando está en otro sitio (p. ej. una AppImage de Linux) |
| `MAILCRAFT_MCP_TIMEOUT` | Segundos máximos por llamada al motor (por defecto 3600) |

## Seguridad

- Los archivos **nunca se sobrescriben** salvo con `overwrite: true`: en carpetas se usa un nombre libre (`_2`) y un `output_path` existente es un error. Las entradas solo se leen; un archivo editado solo se guarda como copia nueva (`_edited`).
- Todas las rutas deben ser absolutas. El motor se ejecuta sin interfaz, confinado a una carpeta temporal privada en cada trabajo (las entradas se copian dentro y las salidas se mueven fuera), y nunca toca la app de MailCraft.
- Todo se ejecuta en local, sin acceso a la red. Cada tarea usa un motor privado en una carpeta temporal que se borra al final.

## Desarrollo

```bash
npm run build       # TypeScript + bundle de un solo archivo (dist/bundle.cjs)
npm test            # pruebas unitarias (lógica de rutas de Windows, macOS y Linux)
npm run test:e2e    # 28 comprobaciones de extremo a extremo por MCP stdio real (mensajes, calendario y contactos sintéticos)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # zip del plugin para Codex / DeepSeek Harness
```

Prueba de Linux en Docker (descomprime antes `mailcraft-<versión>-linux-x86_64.tar.gz`):

```bash
docker run --rm -v "$PWD:/work:ro" -v "/ruta/a/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## Licencia

Apache-2.0. MailCraft es © de sus autores (UCS Labs), MIT o Apache-2.0.
Este proyecto no está afiliado ni respaldado por MailCraft ni UCS Labs. Outlook es una marca de Microsoft.
