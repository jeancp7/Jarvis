// Phase 1 refactor: WhatsApp channel removed. Stub file.
export type { ChannelMessageActionName } from "../channels/plugins/types.js";
export type { ChannelPlugin } from "../channels/plugins/types.plugin.js";
export type { OpenClawConfig } from "../config/config.js";
export type { DmPolicy, GroupPolicy } from "../config/types.js";
export type WhatsAppAccountConfig = Record<string, unknown>;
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
export function listWhatsAppAccountIds(): string[] { return []; }
export function resolveDefaultWhatsAppAccountId(): null { return null; }
export function resolveWhatsAppAccount(): null { return null; }
export async function sendMessageWhatsApp(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export const whatsappMessageActions: unknown[] = [];
export function collectWhatsAppStatusIssues(): unknown[] { return []; }
export function whatsappSetupWizard(): never { throw new Error("WhatsApp removed in Phase 1"); }
export const WhatsAppConfigSchema: unknown = null;
export type WebMediaResult = { buffer: Buffer; contentType?: string; kind: string | undefined; fileName?: string; };
export async function loadWebMedia(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function loadWebMediaRaw(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function getDefaultLocalRoots(): string[] { return []; }
