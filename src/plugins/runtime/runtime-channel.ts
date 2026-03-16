import { resolveEffectiveMessagesConfig, resolveHumanDelayConfig } from "../../agents/identity.js";
import {
  chunkByNewline,
  chunkMarkdownText,
  chunkMarkdownTextWithMode,
  chunkText,
  chunkTextWithMode,
  resolveChunkMode,
  resolveTextChunkLimit,
} from "../../auto-reply/chunk.js";
import {
  hasControlCommand,
  isControlCommandMessage,
  shouldComputeCommandAuthorized,
} from "../../auto-reply/command-detection.js";
import { shouldHandleTextCommands } from "../../auto-reply/commands-registry.js";
import { withReplyDispatcher } from "../../auto-reply/dispatch.js";
import {
  formatAgentEnvelope,
  formatInboundEnvelope,
  resolveEnvelopeFormatOptions,
} from "../../auto-reply/envelope.js";
import {
  createInboundDebouncer,
  resolveInboundDebounceMs,
} from "../../auto-reply/inbound-debounce.js";
import { dispatchReplyFromConfig } from "../../auto-reply/reply/dispatch-from-config.js";
import { finalizeInboundContext } from "../../auto-reply/reply/inbound-context.js";
import {
  buildMentionRegexes,
  matchesMentionPatterns,
  matchesMentionWithExplicit,
} from "../../auto-reply/reply/mentions.js";
import { dispatchReplyWithBufferedBlockDispatcher } from "../../auto-reply/reply/provider-dispatcher.js";
import { createReplyDispatcherWithTyping } from "../../auto-reply/reply/reply-dispatcher.js";
import { removeAckReactionAfterReply, shouldAckReaction } from "../../channels/ack-reactions.js";
import { resolveCommandAuthorizedFromAuthorizers } from "../../channels/command-gating.js";
import { recordInboundSession } from "../../channels/session.js";
import {
  resolveChannelGroupPolicy,
  resolveChannelGroupRequireMention,
} from "../../config/group-policy.js";
import { resolveMarkdownTableMode } from "../../config/markdown-tables.js";
import {
  readSessionUpdatedAt,
  recordSessionMetaFromInbound,
  resolveStorePath,
  updateLastRoute,
} from "../../config/sessions.js";
import { getChannelActivity, recordChannelActivity } from "../../infra/channel-activity.js";
import { convertMarkdownTables } from "../../markdown/tables.js";
import { fetchRemoteMedia } from "../../media/fetch.js";
import { saveMediaBuffer } from "../../media/store.js";
import { buildPairingReply } from "../../pairing/pairing-messages.js";
import {
  readChannelAllowFromStore,
  upsertChannelPairingRequest,
} from "../../pairing/pairing-store.js";
import { buildAgentSessionKey, resolveAgentRoute } from "../../routing/resolve-route.js";
import { createRuntimeSlack } from "./runtime-slack.js";
import type { PluginRuntime } from "./types.js";

// Phase 1: Social channel runtimes removed — stub factories
function createRuntimeDiscord(): PluginRuntime["channel"]["discord"] {
  const stub = (..._args: any[]): never => { throw new Error("Discord removed in Phase 1"); };
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("Discord removed in Phase 1"); };
  const syncArrayStub = (..._args: any[]): never[] => { return []; };
  return {
    messageActions: [],
    auditChannelPermissions: asyncStub,
    listDirectoryGroupsLive: asyncStub,
    listDirectoryPeersLive: asyncStub,
    probeDiscord: asyncStub,
    resolveChannelAllowlist: asyncStub,
    resolveUserAllowlist: asyncStub,
    sendComponentMessage: asyncStub,
    sendMessageDiscord: asyncStub,
    sendPollDiscord: asyncStub,
    monitorDiscordProvider: asyncStub,
    threadBindings: {
      getManager: stub,
      resolveIdleTimeoutMs: stub,
      resolveInactivityExpiresAt: stub,
      resolveMaxAgeMs: stub,
      resolveMaxAgeExpiresAt: stub,
      setIdleTimeoutBySessionKey: syncArrayStub,
      setMaxAgeBySessionKey: syncArrayStub,
      unbindBySessionKey: asyncStub,
    },
    typing: {
      pulse: asyncStub,
      start: async (_params) => { throw new Error("Discord removed in Phase 1"); },
    },
    conversationActions: {
      editMessage: asyncStub,
      deleteMessage: asyncStub,
      pinMessage: asyncStub,
      unpinMessage: asyncStub,
      createThread: asyncStub,
      editChannel: asyncStub,
    },
  };
}

function createRuntimeTelegram(): PluginRuntime["channel"]["telegram"] {
  const stub = (..._args: any[]): never => { throw new Error("Telegram removed in Phase 1"); };
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("Telegram removed in Phase 1"); };
  const syncArrayStub = (..._args: any[]): never[] => { return []; };
  return {
    auditGroupMembership: asyncStub,
    collectUnmentionedGroupIds: stub,
    probeTelegram: asyncStub,
    resolveTelegramToken: stub,
    sendMessageTelegram: asyncStub,
    sendPollTelegram: asyncStub,
    monitorTelegramProvider: asyncStub,
    messageActions: [],
    threadBindings: {
      setIdleTimeoutBySessionKey: syncArrayStub,
      setMaxAgeBySessionKey: syncArrayStub,
    },
    typing: {
      pulse: asyncStub,
      start: async (_params) => { throw new Error("Telegram removed in Phase 1"); },
    },
    conversationActions: {
      editMessage: asyncStub,
      editReplyMarkup: asyncStub,
      clearReplyMarkup: async (_chatId, _messageId, _opts) => { throw new Error("Telegram removed in Phase 1"); },
      deleteMessage: asyncStub,
      renameTopic: asyncStub,
      pinMessage: asyncStub,
      unpinMessage: asyncStub,
    },
  };
}

function createRuntimeSignal(): PluginRuntime["channel"]["signal"] {
  const stub = (..._args: any[]): never => { throw new Error("Signal removed in Phase 1"); };
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("Signal removed in Phase 1"); };
  return {
    probeSignal: asyncStub,
    sendMessageSignal: asyncStub,
    monitorSignalProvider: asyncStub,
    messageActions: [],
  };
}

function createRuntimeIMessage(): PluginRuntime["channel"]["imessage"] {
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("iMessage removed in Phase 1"); };
  return {
    monitorIMessageProvider: asyncStub,
    probeIMessage: asyncStub,
    sendMessageIMessage: asyncStub,
  };
}

function createRuntimeWhatsApp(): PluginRuntime["channel"]["whatsapp"] {
  const stub = (..._args: any[]): never => { throw new Error("WhatsApp removed in Phase 1"); };
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("WhatsApp removed in Phase 1"); };
  return {
    getActiveWebListener: stub,
    getWebAuthAgeMs: asyncStub,
    logoutWeb: asyncStub,
    logWebSelfId: asyncStub,
    readWebSelfId: asyncStub,
    webAuthExists: asyncStub,
    sendMessageWhatsApp: asyncStub,
    sendPollWhatsApp: asyncStub,
    loginWeb: asyncStub,
    startWebLoginWithQr: asyncStub,
    waitForWebLogin: asyncStub,
    monitorWebChannel: asyncStub,
    handleWhatsAppAction: asyncStub,
    createLoginTool: stub,
  };
}

// Phase 1: Line removed — stub
function createRuntimeLine(): PluginRuntime["channel"]["line"] {
  const stub = (..._args: any[]): never => { throw new Error("Line removed in Phase 1"); };
  const asyncStub = async (..._args: any[]): Promise<never> => { throw new Error("Line removed in Phase 1"); };
  return {
    listLineAccountIds: () => [],
    resolveDefaultLineAccountId: () => null,
    resolveLineAccount: () => null,
    normalizeAccountId: (id: string) => id,
    probeLineBot: asyncStub,
    sendMessageLine: asyncStub,
    pushMessageLine: asyncStub,
    pushMessagesLine: asyncStub,
    pushFlexMessage: asyncStub,
    pushTemplateMessage: asyncStub,
    pushLocationMessage: asyncStub,
    pushTextMessageWithQuickReplies: asyncStub,
    createQuickReplyItems: stub,
    buildTemplateMessageFromPayload: stub,
    monitorLineProvider: asyncStub,
  };
}

function defineCachedValue<T extends object, K extends PropertyKey>(
  target: T,
  key: K,
  create: () => unknown,
): void {
  let cached: unknown;
  let ready = false;
  Object.defineProperty(target, key, {
    configurable: true,
    enumerable: true,
    get() {
      if (!ready) {
        cached = create();
        ready = true;
      }
      return cached;
    },
  });
}

export function createRuntimeChannel(): PluginRuntime["channel"] {
  const channelRuntime = {
    text: {
      chunkByNewline,
      chunkMarkdownText,
      chunkMarkdownTextWithMode,
      chunkText,
      chunkTextWithMode,
      resolveChunkMode,
      resolveTextChunkLimit,
      hasControlCommand,
      resolveMarkdownTableMode,
      convertMarkdownTables,
    },
    reply: {
      dispatchReplyWithBufferedBlockDispatcher,
      createReplyDispatcherWithTyping,
      resolveEffectiveMessagesConfig,
      resolveHumanDelayConfig,
      dispatchReplyFromConfig,
      withReplyDispatcher,
      finalizeInboundContext,
      formatAgentEnvelope,
      /** @deprecated Prefer `BodyForAgent` + structured user-context blocks (do not build plaintext envelopes for prompts). */
      formatInboundEnvelope,
      resolveEnvelopeFormatOptions,
    },
    routing: {
      buildAgentSessionKey,
      resolveAgentRoute,
    },
    pairing: {
      buildPairingReply,
      readAllowFromStore: ({ channel, accountId, env }) =>
        readChannelAllowFromStore(channel, env, accountId),
      upsertPairingRequest: ({ channel, id, accountId, meta, env, pairingAdapter }) =>
        upsertChannelPairingRequest({
          channel,
          id,
          accountId,
          meta,
          env,
          pairingAdapter,
        }),
    },
    media: {
      fetchRemoteMedia,
      saveMediaBuffer,
    },
    activity: {
      record: recordChannelActivity,
      get: getChannelActivity,
    },
    session: {
      resolveStorePath,
      readSessionUpdatedAt,
      recordSessionMetaFromInbound,
      recordInboundSession,
      updateLastRoute,
    },
    mentions: {
      buildMentionRegexes,
      matchesMentionPatterns,
      matchesMentionWithExplicit,
    },
    reactions: {
      shouldAckReaction,
      removeAckReactionAfterReply,
    },
    groups: {
      resolveGroupPolicy: resolveChannelGroupPolicy,
      resolveRequireMention: resolveChannelGroupRequireMention,
    },
    debounce: {
      createInboundDebouncer,
      resolveInboundDebounceMs,
    },
    commands: {
      resolveCommandAuthorizedFromAuthorizers,
      isControlCommandMessage,
      shouldComputeCommandAuthorized,
      shouldHandleTextCommands,
    },
    line: createRuntimeLine(),
  } satisfies Omit<
    PluginRuntime["channel"],
    "discord" | "slack" | "telegram" | "signal" | "imessage" | "whatsapp"
  > &
    Partial<
      Pick<
        PluginRuntime["channel"],
        "discord" | "slack" | "telegram" | "signal" | "imessage" | "whatsapp"
      >
    >;

  defineCachedValue(channelRuntime, "discord", createRuntimeDiscord);
  defineCachedValue(channelRuntime, "slack", createRuntimeSlack);
  defineCachedValue(channelRuntime, "telegram", createRuntimeTelegram);
  defineCachedValue(channelRuntime, "signal", createRuntimeSignal);
  defineCachedValue(channelRuntime, "imessage", createRuntimeIMessage);
  defineCachedValue(channelRuntime, "whatsapp", createRuntimeWhatsApp);

  return channelRuntime as PluginRuntime["channel"];
}
