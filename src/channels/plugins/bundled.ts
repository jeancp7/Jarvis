import type { ChannelId, ChannelPlugin } from "./types.js";

// Phase 1 refactor: all social messaging channel plugins have been removed.
// Only the web/direct channel remains as the foundation for the Jarvis conversational assistant.

export const bundledChannelPlugins = [] as ChannelPlugin[];

export const bundledChannelSetupPlugins = [] as ChannelPlugin[];

const bundledChannelPluginsById = new Map(
  bundledChannelPlugins.map((plugin) => [plugin.id, plugin] as const),
);

export function getBundledChannelPlugin(id: ChannelId): ChannelPlugin | undefined {
  return bundledChannelPluginsById.get(id);
}

export function requireBundledChannelPlugin(id: ChannelId): ChannelPlugin {
  const plugin = getBundledChannelPlugin(id);
  if (!plugin) {
    throw new Error(`missing bundled channel plugin: ${id}`);
  }
  return plugin;
}

// Phase 1: stub setters for removed channel runtimes
export const bundledChannelRuntimeSetters: Record<string, (runtime: unknown) => void> = {
  setTelegramRuntime: (_runtime: unknown) => {},
  setDiscordRuntime: (_runtime: unknown) => {},
  setLineRuntime: (_runtime: unknown) => {},
};
