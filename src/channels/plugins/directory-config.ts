import type { OpenClawConfig } from "../../config/types.js";
import { mapAllowFromEntries } from "../../plugin-sdk/channel-config-helpers.js";
import { inspectReadOnlyChannelAccount } from "../read-only-account-inspect.js";
import { applyDirectoryQueryAndLimit, toDirectoryEntries } from "./directory-config-helpers.js";
import { getChannelPlugin } from "./registry.js";
import type { ChannelDirectoryEntry } from "./types.js";

export type DirectoryConfigParams = {
  cfg: OpenClawConfig;
  accountId?: string | null;
  query?: string | null;
  limit?: number | null;
};

function addAllowFromAndDmsIds(
  ids: Set<string>,
  allowFrom: readonly unknown[] | undefined,
  dms: Record<string, unknown> | undefined,
) {
  for (const entry of allowFrom ?? []) {
    const raw = String(entry).trim();
    if (!raw || raw === "*") {
      continue;
    }
    ids.add(raw);
  }
  addTrimmedEntries(ids, Object.keys(dms ?? {}));
}

function addTrimmedId(ids: Set<string>, value: unknown) {
  const trimmed = String(value).trim();
  if (trimmed) {
    ids.add(trimmed);
  }
}

function addTrimmedEntries(ids: Set<string>, values: Iterable<unknown>) {
  for (const value of values) {
    addTrimmedId(ids, value);
  }
}

function normalizeTrimmedSet(
  ids: Set<string>,
  normalize: (raw: string) => string | null,
): string[] {
  return Array.from(ids)
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => normalize(raw))
    .filter((id): id is string => Boolean(id));
}

// Phase 1: Social channel directory functions (Slack, Discord, Telegram, WhatsApp) removed

// Phase 1: Social channel directory stubs (functions removed with social channels)
export function listDiscordDirectoryGroupsFromConfig(): unknown[] { return []; }
export function listDiscordDirectoryPeersFromConfig(): unknown[] { return []; }
export function listSlackDirectoryGroupsFromConfig(): unknown[] { return []; }
export function listSlackDirectoryPeersFromConfig(): unknown[] { return []; }
export function listTelegramDirectoryGroupsFromConfig(): unknown[] { return []; }
export function listTelegramDirectoryPeersFromConfig(): unknown[] { return []; }
export function listWhatsAppDirectoryGroupsFromConfig(): unknown[] { return []; }
export function listWhatsAppDirectoryPeersFromConfig(): unknown[] { return []; }
