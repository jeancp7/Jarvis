// Phase 1 refactor: Telegram channel removed.
// This stub exports only the non-channel-specific types and utilities
// that are still needed by the core codebase.

export type {
  ChannelAccountSnapshot,
  ChannelGatewayContext,
  ChannelMessageActionAdapter,
} from "../channels/plugins/types.js";
export type { ChannelPlugin } from "../channels/plugins/types.plugin.js";
export type { OpenClawConfig } from "../config/config.js";
export type { PluginRuntime } from "../plugins/runtime/types.js";
export type { OpenClawPluginApi } from "../plugins/types.js";
export { emptyPluginConfigSchema } from "../plugins/config-schema.js";
export { DEFAULT_ACCOUNT_ID, normalizeAccountId } from "../routing/session-key.js";
export {
  applyAccountNameToChannelSection,
  migrateBaseNameToDefaultAccount,
} from "../channels/plugins/setup-helpers.js";
export { buildChannelConfigSchema } from "../channels/plugins/config-schema.js";
export {
  deleteAccountFromConfigSection,
  clearAccountEntryFields,
  setAccountEnabledInConfigSection,
} from "../channels/plugins/config-helpers.js";
export { formatPairingApproveHint } from "../channels/plugins/helpers.js";
export { PAIRING_APPROVED_MESSAGE } from "../channels/plugins/pairing-message.js";
export {
  projectCredentialSnapshotFields,
  resolveConfiguredFromCredentialStatuses,
} from "../channels/account-snapshot-fields.js";
export {
  resolveAllowlistProviderRuntimeGroupPolicy,
  resolveDefaultGroupPolicy,
} from "../config/runtime-group-policy.js";
export { buildTokenChannelStatusSummary } from "../plugin-sdk/status-helpers.js";

// Telegram-specific stubs (channel removed in Phase 1)
export type TelegramAccountConfig = Record<string, unknown>;
export type TelegramActionConfig = Record<string, unknown>;
export type InspectedTelegramAccount = Record<string, unknown>;
export type ResolvedTelegramAccount = Record<string, unknown>;
export type TelegramProbe = Record<string, unknown>;
export type TelegramButtonStyle = string;
export type TelegramInlineButtons = unknown[];
export type StickerMetadata = Record<string, unknown>;
export type ProviderInfo = Record<string, unknown>;

export function createTelegramActionGate(): never { throw new Error("Telegram removed in Phase 1"); }
export function listTelegramAccountIds(): string[] { return []; }
export function resolveDefaultTelegramAccountId(): null { return null; }
export function resolveTelegramPollActionGateState(): null { return null; }
export function resolveTelegramAccount(): null { return null; }
export function inspectTelegramAccount(): null { return null; }
export function listTelegramDirectoryGroupsFromConfig(): unknown[] { return []; }
export function listTelegramDirectoryPeersFromConfig(): unknown[] { return []; }
export function looksLikeTelegramTargetId(): boolean { return false; }
export function normalizeTelegramMessagingTarget(): null { return null; }
export function parseTelegramReplyToMessageId(): null { return null; }
export function parseTelegramThreadId(): null { return null; }
export function isNumericTelegramUserId(): boolean { return false; }
export function normalizeTelegramAllowFromEntry(): null { return null; }
export async function fetchTelegramChatId(): Promise<null> { return null; }
export function resolveTelegramInlineButtonsScope(): null { return null; }
export function resolveTelegramTargetChatType(): null { return null; }
export function resolveTelegramReactionLevel(): null { return null; }
export async function createForumTopicTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function deleteMessageTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function editForumTopicTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function editMessageTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function reactMessageTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function sendMessageTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function sendPollTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export async function sendStickerTelegram(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export function getCacheStats(): Record<string, unknown> { return {}; }
export async function searchStickers(): Promise<unknown[]> { return []; }
export function resolveTelegramToken(): null { return null; }
export const telegramMessageActions: unknown[] = [];
export function collectTelegramStatusIssues(): unknown[] { return []; }
export async function sendTelegramPayloadMessages(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export function buildBrowseProvidersButton(): null { return null; }
export function buildModelsKeyboard(): null { return null; }
export function buildProviderKeyboard(): null { return null; }
export function calculateTotalPages(): number { return 0; }
export function getModelsPageSize(): number { return 0; }
export function isTelegramExecApprovalApprover(): boolean { return false; }
export function isTelegramExecApprovalClientEnabled(): boolean { return false; }
export function resolveTelegramGroupRequireMention(): boolean { return false; }
export function resolveTelegramGroupToolPolicy(): null { return null; }
export function telegramSetupWizard(): never { throw new Error("Telegram removed in Phase 1"); }
export function telegramSetupAdapter(): never { throw new Error("Telegram removed in Phase 1"); }
export const TelegramConfigSchema: unknown = null;
