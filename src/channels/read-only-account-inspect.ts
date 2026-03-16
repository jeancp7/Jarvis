import type { OpenClawConfig } from "../config/config.js";
import type { ChannelId } from "./plugins/types.js";

// Phase 1 refactor: Discord, Slack, and Telegram inspect modules removed.
// This module now returns null for all channels.

export type ReadOnlyInspectedAccount = null;

export async function inspectReadOnlyChannelAccount(_params: {
  channelId: ChannelId;
  cfg: OpenClawConfig;
  accountId?: string | null;
}): Promise<ReadOnlyInspectedAccount | null> {
  // Social channel inspection removed in Phase 1
  return null;
}
