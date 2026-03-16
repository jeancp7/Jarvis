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
export type InspectedTelegramAccount = { enabled?: boolean; tokenStatus?: string; [key: string]: unknown };
export type ResolvedTelegramAccount = { token: string; tokenSource: string; [key: string]: unknown };
export type TelegramProbe = Record<string, unknown>;
export type TelegramButtonStyle = string;
export type TelegramInlineButtons = unknown[];
export type StickerMetadata = Record<string, unknown>;
export type ProviderInfo = Record<string, unknown>;

export function createTelegramActionGate(): never { throw new Error("Telegram removed in Phase 1"); }
export function listTelegramAccountIds(_cfg?: unknown): string[] { return []; }
export function resolveDefaultTelegramAccountId(_cfg?: unknown): null { return null; }
export function resolveTelegramPollActionGateState(_params?: unknown): null { return null; }
export function resolveTelegramAccount(_params?: unknown): ResolvedTelegramAccount { return { token: "", tokenSource: "none" }; }
export function inspectTelegramAccount(_params?: unknown): InspectedTelegramAccount { return { enabled: false, tokenStatus: "not_configured" }; }
export function listTelegramDirectoryGroupsFromConfig(_cfg?: unknown): unknown[] { return []; }
export function listTelegramDirectoryPeersFromConfig(_cfg?: unknown): unknown[] { return []; }
export function looksLikeTelegramTargetId(_id?: unknown): boolean { return false; }
export function normalizeTelegramMessagingTarget(_target?: unknown): null { return null; }
export function parseTelegramReplyToMessageId(_params?: unknown): null { return null; }
export function parseTelegramThreadId(_params?: unknown): null { return null; }
export function isNumericTelegramUserId(_id?: unknown): boolean { return false; }
export function normalizeTelegramAllowFromEntry(_entry?: unknown): string | null { return null; }
export async function fetchTelegramChatId(_params?: unknown): Promise<null> { return null; }
export function resolveTelegramInlineButtonsScope(_params?: unknown): string { return "off"; }
export function resolveTelegramTargetChatType(_params?: unknown): null { return null; }
export function resolveTelegramReactionLevel(_params?: unknown): { agentReactionGuidance?: "minimal" | "extensive" } { return {}; }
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
export function resolveTelegramToken(_params?: unknown): null { return null; }
export const telegramMessageActions: unknown[] = [];
export function collectTelegramStatusIssues(_params?: unknown): unknown[] { return []; }
export async function sendTelegramPayloadMessages(): Promise<never> { throw new Error("Telegram removed in Phase 1"); }
export function buildBrowseProvidersButton(_params?: unknown): null { return null; }
export function buildModelsKeyboard(_params?: unknown): null { return null; }
export function buildProviderKeyboard(_params?: unknown): null { return null; }
export function calculateTotalPages(_total?: number, _pageSize?: number): number { return 0; }
export function getModelsPageSize(): number { return 0; }
export function isTelegramExecApprovalApprover(_params?: unknown): boolean { return false; }
export function isTelegramExecApprovalClientEnabled(_params?: unknown): boolean { return false; }
export function resolveTelegramGroupRequireMention(_params?: unknown): boolean { return false; }
export function resolveTelegramGroupToolPolicy(_params?: unknown): null { return null; }
export function telegramSetupWizard(): never { throw new Error("Telegram removed in Phase 1"); }
export function telegramSetupAdapter(): never { throw new Error("Telegram removed in Phase 1"); }
export const TelegramConfigSchema: unknown = null;

// collectTelegramAccountScopes and collectTelegramAllowFromLists stubs
export function collectTelegramAccountScopes(_cfg?: unknown): Array<{ prefix: string; account: unknown }> { return []; }
export function collectTelegramAllowFromLists(
  _prefix?: string,
  _account?: unknown,
): Array<{ pathLabel: string; holder: Record<string, unknown>; key: string }> { return []; }
