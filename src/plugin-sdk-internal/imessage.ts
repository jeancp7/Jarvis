// Phase 1 refactor: iMessage channel removed. Stub file.
export type ResolvedIMessageAccount = Record<string, unknown>;
export type IMessageAccountConfig = Record<string, unknown>;
export * from "../plugin-sdk/channel-plugin-common.js";
export function listIMessageAccountIds(): string[] { return []; }
export function resolveDefaultIMessageAccountId(): null { return null; }
export function resolveIMessageAccount(): null { return null; }
export function formatTrimmedAllowFromEntries(): string[] { return []; }
export function resolveIMessageConfigAllowFrom(): null { return null; }
export function resolveIMessageConfigDefaultTo(): null { return null; }
export function looksLikeIMessageTargetId(): boolean { return false; }
export async function sendMessageIMessage(): Promise<never> { throw new Error("iMessage removed in Phase 1"); }
export const IMessageConfigSchema: unknown = null;
