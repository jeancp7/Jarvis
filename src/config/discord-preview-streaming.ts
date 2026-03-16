// Phase 1: Social channel streaming config removed — stubs
export function resolveDiscordPreviewStreamMode(_entry?: Record<string, unknown>): string { return "disabled"; }
export function resolveTelegramPreviewStreamMode(_entry?: Record<string, unknown>): string { return "disabled"; }
export function resolveSlackStreamingMode(_entry?: Record<string, unknown>): string { return "disabled"; }
export function resolveSlackNativeStreaming(_entry?: Record<string, unknown>): boolean { return false; }
export function formatSlackStreamModeMigrationMessage(_prefix: string, _mode: string): string { return ""; }
export function formatSlackStreamingBooleanMigrationMessage(_prefix: string, _mode: boolean): string { return ""; }
