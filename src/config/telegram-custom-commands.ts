// Phase 1: Telegram removed — stubs
export function resolveTelegramCustomCommands(
  _params?: unknown,
): { issues: Array<{ index: number; field: string; message: string }> } {
  return { issues: [] };
}
export function normalizeTelegramCommandName(name: string): string { return name; }
export function normalizeTelegramCommandDescription(desc: string): string { return desc; }
