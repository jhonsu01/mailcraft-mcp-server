import type { MailCraftSession } from '../engine.js';

/** Where the outputs of a save go (see targetFor in common.ts). */
export interface SaveBase {
  stemSource: string;
  name?: string;
  suffix: string;
  output_dir?: string;
  output_path?: string;
  overwrite?: boolean;
}

export type Image = { data: string; mimeType: string };

/** What the shared tools (catalog, commands, open, status) need to know about this app. */
export interface AppSpec {
  catalogTitle: string;
  catalogDescription: string;
  catalogKinds: [string, ...string[]];
  catalog(kind: string, filter: string): Promise<Record<string, unknown>>;
  runDescription: string;
  /** Formats a result can be saved as. */
  formats: [string, ...string[]];
  /** Extensions the app opens. */
  opens: string[];
  /** Engine tools a step can call by name (anything else is a command id). */
  engineTools: Set<string>;
  open(s: MailCraftSession, file: string): Promise<void>;
  start(s: MailCraftSession): Promise<void>;
  save(s: MailCraftSession, base: SaveBase, formats: string[]): Promise<unknown[]>;
  preview(s: MailCraftSession): Promise<Image | undefined>;
  statusDescription: string;
  status(s: MailCraftSession): Promise<Record<string, unknown>>;
  /** More `mcp` arguments for a session that opens this file (engines that take the document on the command line). */
  sessionArgs?(file?: string): string[];
}

/** Case-insensitive match of any of the parts. */
export function matcher(filter: string): (...parts: unknown[]) => boolean {
  const f = filter.toLowerCase();
  return (...parts) => !f || parts.some((p) => String(p ?? '').toLowerCase().includes(f));
}
