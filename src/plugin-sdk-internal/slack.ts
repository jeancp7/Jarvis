// Phase 1 refactor: Slack channel removed. Stub file.
export type { OpenClawConfig } from "../config/config.js";
export type SlackAccountConfig = Record<string, unknown>;
export type InspectedSlackAccount = Record<string, unknown>;
export type ResolvedSlackAccount = Record<string, unknown>;
export * from "../plugin-sdk/channel-plugin-common.js";
export function listEnabledSlackAccounts(): unknown[] { return []; }
export function listSlackAccountIds(): string[] { return []; }
export function resolveDefaultSlackAccountId(): null { return null; }
export function resolveSlackAccount(): null { return null; }
export function resolveSlackReplyToMode(): null { return null; }
export function isSlackInteractiveRepliesEnabled(): boolean { return false; }
export function inspectSlackAccount(_params?: unknown): Record<string, unknown> { return {}; }
export async function sendMessageSlack(): Promise<never> { throw new Error("Slack removed in Phase 1"); }
export const slackMessageActions: unknown[] = [];
export function collectSlackStatusIssues(): unknown[] { return []; }
export function slackSetupWizard(): never { throw new Error("Slack removed in Phase 1"); }
export const SlackConfigSchema: unknown = null;

// Phase 1: Additional Slack stubs
export async function handleSlackHttpRequest(_req?: unknown, _res?: unknown): Promise<never> { throw new Error("Slack removed in Phase 1"); }
