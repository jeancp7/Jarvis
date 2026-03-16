// Phase 1 refactor: Discord channel removed. Stub file.
export type { ChannelMessageActionAdapter } from "../channels/plugins/types.js";
export type { OpenClawConfig } from "../config/config.js";
export type DiscordAccountConfig = Record<string, unknown>;
export type DiscordActionConfig = Record<string, unknown>;
export type InspectedDiscordAccount = Record<string, unknown>;
export type ResolvedDiscordAccount = Record<string, unknown>;
export type DiscordSendComponents = unknown[];
export type DiscordSendEmbeds = unknown[];
export * from "../plugin-sdk/channel-plugin-common.js";
export function createDiscordActionGate(): never { throw new Error("Discord removed in Phase 1"); }
export function listDiscordAccountIds(): string[] { return []; }
export function resolveDefaultDiscordAccountId(): null { return null; }
export function resolveDiscordAccount(): null { return null; }
export function inspectDiscordAccount(): null { return null; }
export function listDiscordDirectoryGroupsFromConfig(): unknown[] { return []; }
export async function sendMessageDiscord(): Promise<never> { throw new Error("Discord removed in Phase 1"); }
export const discordMessageActions: unknown[] = [];
export function collectDiscordStatusIssues(): unknown[] { return []; }
export function discordSetupWizard(): never { throw new Error("Discord removed in Phase 1"); }
export function discordSetupAdapter(): never { throw new Error("Discord removed in Phase 1"); }
export const DiscordConfigSchema: unknown = null;
