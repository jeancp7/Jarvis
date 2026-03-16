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
export function resolveWhatsAppAccount(_params?: unknown): { allowFrom?: unknown[]; [key: string]: unknown } { return {}; }
export async function sendMessageWhatsApp(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export const whatsappMessageActions: unknown[] = [];
export function collectWhatsAppStatusIssues(): unknown[] { return []; }
export function whatsappSetupWizard(): never { throw new Error("WhatsApp removed in Phase 1"); }
export const WhatsAppConfigSchema: unknown = null;
export type WebMediaResult = { buffer: Buffer; contentType?: string; kind: string | undefined; fileName?: string; };
export async function loadWebMedia(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function loadWebMediaRaw(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function getDefaultLocalRoots(): string[] { return []; }

// Phase 1: Additional WhatsApp stubs
export const DEFAULT_WEB_MEDIA_BYTES = 0;
export const HEARTBEAT_PROMPT = "";
export const HEARTBEAT_TOKEN = "";
export const WA_WEB_AUTH_DIR = "";
export async function monitorWebChannel(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function resolveHeartbeatRecipients(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function runWebHeartbeatOnce(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function extractMediaPlaceholder(): null { return null; }
export function extractText(): null { return null; }
export async function monitorWebInbox(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function loginWeb(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function optimizeImageToJpeg(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export async function createWaSocket(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function formatError(): string { return ""; }
export function getStatusCode(): number { return 0; }
export async function logoutWeb(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function logWebSelfId(): void { return; }
export function pickWebChannel(): null { return null; }
export async function waitForWaConnection(): Promise<never> { throw new Error("WhatsApp removed in Phase 1"); }
export function webAuthExists(): boolean { return false; }
export function hasAnyWhatsAppAuth(_cfg?: unknown): boolean { return false; }
