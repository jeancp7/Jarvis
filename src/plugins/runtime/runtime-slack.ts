// Phase 1: Slack removed — stub runtime
import type { PluginRuntimeChannel } from "./types-channel.js";

export function createRuntimeSlack(): PluginRuntimeChannel["slack"] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const asyncStub = async (..._args: any[]): Promise<never> => {
    throw new Error("Slack removed in Phase 1");
  };
  return {
    listDirectoryGroupsLive: asyncStub,
    listDirectoryPeersLive: asyncStub,
    probeSlack: asyncStub,
    resolveChannelAllowlist: asyncStub,
    resolveUserAllowlist: asyncStub,
    sendMessageSlack: asyncStub,
    monitorSlackProvider: asyncStub,
    handleSlackAction: asyncStub,
  };
}
