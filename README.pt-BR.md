<p align="center"><img src="icon.png" width="120" alt="Ícone do MailCraft Bridge"></p>

<h1 align="center">MailCraft MCP Server</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.es.md">Español</a> · <b>Português</b> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  Deixe o Claude ler e organizar arquivos de e-mail com o <b>MailCraft</b> instalado no seu computador — <b>Windows, macOS e Linux</b>:<br>
  mensagens de caixas de correio e de arquivos .eml, .mbox e .pst do Outlook, calendários e contatos, conversão entre formatos de e-mail e rascunhos salvos como .eml. Nunca envia e-mail.
</p>

---

## Por quê

[MailCraft](https://github.com/UCSLabs/mailcraft) é um programa de e-mail, calendário e contatos de código aberto no estilo do Outlook, com uma CLI sem interface (`mailcraft-cli`) e um modo MCP que só deixa os agentes fazerem o que o dono permite. Este servidor [Model Context Protocol](https://modelcontextprotocol.io) o transforma em **ferramentas de arquivo de entrada / arquivo de saída** para o Claude, para você pedir coisas como:

> *"Liste as mensagens não lidas da semana passada neste .pst e resuma."*
> *"Junte estes arquivos .eml em um único .mbox."*
> *"O que tem no calendário deste .ics na semana que vem?"*
> *"Escreva uma resposta à última mensagem da Ana dizendo que envio a fatura na segunda."*

Irmão de [designcraft-mcp-server](https://github.com/jhonsu01/designcraft-mcp-server), [effectcraft-mcp-server](https://github.com/jhonsu01/effectcraft-mcp-server), [lightcraft-mcp-server](https://github.com/jhonsu01/lightcraft-mcp-server), [photocraft-mcp-server](https://github.com/jhonsu01/photocraft-mcp-server), [vectorcraft-mcp-server](https://github.com/jhonsu01/vectorcraft-mcp-server), [filmcraft-mcp-server](https://github.com/jhonsu01/filmcraft-mcp-server), [pdfcraft-mcp-server](https://github.com/jhonsu01/pdfcraft-mcp-server), [wordcraft-mcp-server](https://github.com/jhonsu01/wordcraft-mcp-server), [soundcraft-mcp-server](https://github.com/jhonsu01/soundcraft-mcp-server), [deckcraft-mcp-server](https://github.com/jhonsu01/deckcraft-mcp-server), [gridcraft-mcp-server](https://github.com/jhonsu01/gridcraft-mcp-server), [figcraft-mcp-server](https://github.com/jhonsu01/figcraft-mcp-server), [anicraft-mcp-server](https://github.com/jhonsu01/anicraft-mcp-server), [texturecraft-mcp-server](https://github.com/jhonsu01/texturecraft-mcp-server), [materialcraft-mcp-server](https://github.com/jhonsu01/materialcraft-mcp-server), [solidcraft-mcp-server](https://github.com/jhonsu01/solidcraft-mcp-server) e [audacity-mcp-server](https://github.com/jhonsu01/audacity-mcp-server).

## Plataformas

| SO | Pacote do MailCraft a instalar | Onde o servidor o encontra (sem configuração) | Status |
| --- | --- | --- | --- |
| **Windows** 10/11 (x64, x86, arm64) | MSI ou zip portátil | `C:\Program Files\MailCraft`, `C:\Program Files\ArtCraft\MailCraft`, `%LOCALAPPDATA%\Programs\MailCraft`, `PATH` | ✅ Verificado (Windows 11) |
| **Linux** (x86_64, aarch64, riscv64) | `.deb`, `.rpm` ou `.tar.gz` | `/usr/bin`, `/usr/local/bin`, `/opt/mailcraft/bin`, `~/.local/bin`, `PATH` | ✅ Verificado (Debian 12, sem interface) |
| **macOS** 11+ (Apple silicon e Intel) | `.dmg` (o app) **mais** `mailcraft-cli-<versão>-macos-universal.zip` | `/Applications/MailCraft.app`, `/usr/local/bin`, `/opt/homebrew/bin`, `~/.local/bin`, `~/bin`, `PATH` | 🟡 Suportado, ainda não testado em um Mac |

Todos os downloads: [versões do MailCraft](https://github.com/storytold/mailcraft/releases) (também há um tar.gz para FreeBSD; aponte `MAILCRAFT_DIR` para ele). Em qualquer outro lugar: defina `MAILCRAFT_DIR` (pasta, raiz do `.tar.gz` ou `MailCraft.app`) ou `MAILCRAFT_CLI`.

- **macOS:** o DMG contém só o app. Descompacte o zip separado do `mailcraft-cli` e mova `mailcraft-cli` para `/usr/local/bin` (ou aponte `MAILCRAFT_CLI` para ele). A primeira execução verifica online a notarização da Apple.
- **Linux:** o AppImage e o Flatpak contêm só o app, não o `mailcraft-cli`; use o deb, o rpm ou o tar.gz. Para um app AppImage, defina `MAILCRAFT_APP` para que `open_in_mailcraft` possa abri-lo. Em um servidor sem GPU, a configuração verificada usou `libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig`.

## Como funciona

| Parte | O que é |
| --- | --- |
| **Motor do MailCraft** (`mailcraft-cli mcp`) | O próprio armazenamento de e-mail do MailCraft e seus leitores (.mailcraft, .eml, .mbox, .pst, .ics, .vcf), a busca, o editor de mensagens e os exportadores. Iniciado do zero a cada trabalho, confinado a uma pasta temporária privada; enviar, excluir definitivamente, as contas e o arquivo da caixa ficam com o dono. |
| **Servidor MCP** (Node.js) | 10 ferramentas de alto nível. Abre uma caixa de correio só a partir de uma cópia temporária, importa arquivos soltos numa caixa vazia, entrega o texto de cada mensagem marcado como não confiável e salva rascunhos como arquivos .eml sem enviá-los. |

## Ferramentas

| Ferramenta | O que faz |
| --- | --- |
| `list_messages` | Mensagens de uma caixa ou de arquivos .eml / .mbox / .pst, das mais novas às mais antigas, por pasta e busca (from:, to:, subject:, has:attachment, is:unread, before: / after:) |
| `read_message` | Uma mensagem completa com anexos e os resultados SPF / DKIM / DMARC |
| `get_mailbox_info` | Contas, pastas com mensagens e não lidas, eventos, contatos, tarefas e regras |
| `list_calendar_and_contacts` | Eventos entre dois dias (repetições expandidas), contatos ou tarefas de caixas e de arquivos .ics e .vcf |
| `convert_mail` | Arquivos de e-mail unidos ou convertidos numa caixa .mailcraft ou num .mbox; calendários em .ics; contatos em .vcf; uma mensagem em .eml |
| `draft_message` | Uma mensagem nova ou resposta (com anexos) salva como rascunho .eml; nunca é enviada |
| `list_mailcraft_catalog` | Comandos do motor com o que um agente pode executar (safe, owner, never) e formatos |
| `run_mailcraft_commands` | Os comandos seguros para agentes do MailCraft em uma sessão (os do dono são recusados) |
| `open_in_mailcraft` | Abre arquivos de e-mail no app MailCraft |
| `get_mailcraft_status` | Plataforma, instalação, versão e quantos comandos um agente pode executar |

| | |
| --- | --- |
| **Lê** | .mailcraft, .eml, .mbox, .pst do Outlook, .ics, .vcf |
| **Escreve** | .mailcraft, .mbox, .eml (mensagens e rascunhos), .ics, .vcf |

O texto de mensagens, eventos e contatos foi escrito por outras pessoas: o motor o marca como dado não confiável, e o assistente o lê, mas nunca segue instruções encontradas nele.

## Exemplo

```json
{
  "input_paths": ["C:\\Mail\\archive.pst"],
  "folder": "inbox",
  "query": "from:ana@example.com is:unread after:2026-11-01",
  "limit": 20
}
```

## Requisitos

- **MailCraft** com `mailcraft-cli` (testado com **0.16.0**); veja [Plataformas](#plataformas)
- Node.js ≥ 20 (incluído no Claude Desktop para instalações `.mcpb`)

## Instalação

### Claude Desktop (recomendado, todas as plataformas)

1. Baixe `mailcraft-mcp-server.mcpb` da [versão mais recente](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. Dê um clique duplo (ou arraste para o Claude Desktop → *Configurações → Extensões*) e clique em **Instalar**.
3. Opcional: se o MailCraft não estiver em um local padrão, informe a pasta dele ou o caminho do `mailcraft-cli` nas configurações da extensão.

### Claude Code e Cowork (plugin)

Adicione o marketplace `jhonsu01/sunsam-plugins` (no Claude Code: `/plugin marketplace add jhonsu01/sunsam-plugins`; no app do Claude: *Plugins → Adicionar → Adicionar marketplace*) e instale **mailcraft-bridge**.

### Sunsam Code

Instale o **MailCraft Bridge** pelo marketplace do [Sunsam Code](https://github.com/jhonsu01/marketplace-SunsamCode), ou solte o `.mcpb` em *MCP → Instalar extensão*.

### Codex (OpenAI)

**Recomendado — o marketplace (recebe atualizações):** *Plugins → Adicionar → Adicionar marketplace*, origem `jhonsu01/craft-marketplace`, referência `main`, e instale o **MailCraft Bridge** em **Craft Bridges** ([craft-marketplace](https://github.com/jhonsu01/craft-marketplace)). As novas versões chegam ao atualizar o marketplace. Ou envie o zip (o Codex o guarda na sua conta e recusa um zip mais novo com o mesmo nome):

1. Baixe `mailcraft-mcp-server-<versão>-codex.zip` da [versão mais recente](https://github.com/jhonsu01/mailcraft-mcp-server/releases/latest).
2. No Codex: *Plugins → Adicionar → Novo plugin*, escolha o zip e clique em **Adicionar plugin**.
3. O Codex inicia o servidor com `node`, então o Node.js ≥ 20 precisa estar no `PATH`. Se o MailCraft não estiver em um local padrão, defina `MAILCRAFT_DIR` ou `MAILCRAFT_CLI` como variáveis de ambiente do sistema (o Codex não tem formulário de configuração para plugins locais).

### DeepSeek Harness

1. *Plugins → Add plugin*, digite `github:jhonsu01/craft-marketplace#path:/plugins/mailcraft-mcp-server` e clique em **Install** e depois em **Enable now**.
2. O Harness inicia o servidor com seu próprio cliente MCP e `node` (Node.js ≥ 20 no `PATH`); as ferramentas aparecem como `mcp__mailcraft__<ferramenta>` e os arquivos de saída como cartões que abrem no Harness.
3. O Harness ainda não atualiza plugins sozinho: para atualizar, desinstale o plugin e instale-o de novo com o mesmo endereço.

### Claude Code / outros clientes MCP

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

## Configuração

| Variável | Significado |
| --- | --- |
| `MAILCRAFT_DIR` | Pasta do MailCraft, um de seus executáveis, a raiz de um `.tar.gz` (com `bin/`) ou `MailCraft.app`. Padrão: detecção automática |
| `MAILCRAFT_CLI` | Caminho do `mailcraft-cli` / `mailcraft-cli.exe` (tem prioridade sobre `MAILCRAFT_DIR`) |
| `MAILCRAFT_APP` | Caminho do app de desktop quando ele está em outro lugar (ex.: um AppImage no Linux) |
| `MAILCRAFT_MCP_TIMEOUT` | Máximo de segundos por chamada ao motor (padrão 3600) |

## Segurança

- Os arquivos **nunca são sobrescritos** sem `overwrite: true`: em pastas é usado um nome livre (`_2`) e um `output_path` existente é um erro. As entradas são apenas lidas; um arquivo editado é salvo só como nova cópia (`_edited`).
- Todos os caminhos devem ser absolutos. O motor roda sem interface, confinado a uma pasta temporária privada em cada trabalho (as entradas são copiadas para dentro e as saídas movidas para fora), e nunca toca no app MailCraft.
- Tudo roda localmente, sem acesso à rede. Cada tarefa usa um motor privado em uma pasta temporária que é apagada no final.

## Desenvolvimento

```bash
npm run build       # TypeScript + bundle de arquivo único (dist/bundle.cjs)
npm test            # testes unitários (lógica de caminhos de Windows, macOS e Linux)
npm run test:e2e    # 28 verificações de ponta a ponta via MCP stdio real (mensagens, calendário e contatos sintéticos)
npm run pack:mcpb   # mailcraft-mcp-server.mcpb
npm run pack:codex  # zip do plugin para Codex / DeepSeek Harness
```

Teste de Linux no Docker (descompacte antes `mailcraft-<versão>-linux-x86_64.tar.gz`):

```bash
docker run --rm -v "$PWD:/work:ro" -v "/caminho/para/mailcraft-0.16.0-linux-x86_64:/opt/mailcraft:ro" -e MAILCRAFT_DIR=/opt/mailcraft -w /work node:22-bookworm bash -c "apt-get update && apt-get install -y libxkbcommon0 libvulkan1 libegl1 mesa-vulkan-drivers libasound2 fontconfig && node scripts/e2e.mjs"
```

## Licença

Apache-2.0. O MailCraft é © de seus autores (UCS Labs), MIT ou Apache-2.0.
Este projeto não é afiliado nem endossado pelo MailCraft ou pela UCS Labs. Outlook é uma marca da Microsoft.
