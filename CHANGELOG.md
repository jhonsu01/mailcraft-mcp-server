# Changelog

## [1.0.2] - 2026-12-05
### Fixed
- `run_mailcraft_commands`: an export command aimed at a file that already exists is refused unless `overwrite: true` (files written earlier in the same job can still be written again). Folders are refused as command inputs.
- `convert_mail` and `draft_message` with `overwrite: true` replace the existing file through the same check.
- Input files given one by one are checked against the supported types too, not only the files found in a folder.
### Verified
- MailCraft 0.16.0 on Windows 11 and Debian 12 (Docker): 28/28 end-to-end checks each; 11 unit tests.

## [1.0.1] - 2026-12-05
### Fixed
- `draft_message`: a reply lost the quoted original and the signature (the text replaced the whole body). The text now goes
  at the top and the quoted original stays below it.
### Verified
- MailCraft 0.16.0 on Windows 11 and Debian 12 (Docker): 24/24 end-to-end checks each (new: the reply keeps the quoted
  original; fails on 1.0.0).

## [1.0.0] - 2026-12-05
### Added
- First release: 10 tools over MailCraft's headless engine (`mailcraft-cli mcp`) for Windows, macOS and Linux: `list_messages`, `read_message`, `get_mailbox_info`, `list_calendar_and_contacts`, `convert_mail`, `draft_message`, `list_mailcraft_catalog`, `run_mailcraft_commands`, `open_in_mailcraft`, `get_mailcraft_status`.
- **Read** the messages of MailCraft mailboxes and .eml, .mbox and Outlook .pst files: list, search (from:, subject:, has:attachment, dates...), read in full with the SPF / DKIM / DMARC results.
- **Calendar and contacts**: events between two days, contacts and tasks from mailboxes, .ics and .vcf files.
- **Convert and merge** mail files into one .mailcraft mailbox or one .mbox, calendars into .ics, contacts into .vcf, a message into .eml.
- **Draft** new messages and replies with attachments as .eml files to check and send yourself. The connector never sends, deletes or changes accounts, and the mail files you give it are only read (a mailbox is opened from a copy). Message text is passed on marked as untrusted data, so instructions hidden in mail are not followed.
- Every job runs a fresh engine confined to its own temporary folder: the files it reads are copied in, the files it writes are moved to where they were asked for, and inputs are never changed. Outputs never replace existing files unless `overwrite: true`.
- MailCraft is found in the standard install folders, including `C:\Program Files\ArtCraft\MailCraft` (ArtCraft Launcher), or through `MAILCRAFT_DIR` / `MAILCRAFT_CLI`.
- Never sends, deletes or changes accounts: sending stays with the mailbox owner in the MailCraft app. Mailboxes are opened from a temporary copy; message text is passed on framed as untrusted data.
### Verified
- MailCraft 0.16.0 on Windows 11 and Debian 12 (Docker): 23/23 end-to-end checks each; 11 unit tests.
