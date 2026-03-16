// Phase 1 refactor: Signal channel removed. Stub file.
export type { ChannelMessageActionAdapter } from "../channels/plugins/types.js";
export type ResolvedSignalAccount = Record<string, unknown>;
export type SignalAccountConfig = Record<string, unknown>;
export * from "../plugin-sdk/channel-plugin-common.js";
export function listEnabledSignalAccounts(): unknown[] { return []; }
export function listSignalAccountIds(): string[] { return []; }
export function resolveDefaultSignalAccountId(): null { return null; }
export function resolveSignalAccount(): null { return null; }
export function resolveSignalReactionLevel(): null { return null; }
export async function removeReactionSignal(): Promise<never> { throw new Error("Signal removed in Phase 1"); }
export async function sendReactionSignal(): Promise<never> { throw new Error("Signal removed in Phase 1"); }
export async function sendMessageSignal(): Promise<never> { throw new Error("Signal removed in Phase 1"); }
export const SignalConfigSchema: unknown = null;
