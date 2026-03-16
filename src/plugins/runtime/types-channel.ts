type ReadChannelAllowFromStore =
  typeof import("../../pairing/pairing-store.js").readChannelAllowFromStore;
type UpsertChannelPairingRequest =
  typeof import("../../pairing/pairing-store.js").upsertChannelPairingRequest;

type ReadChannelAllowFromStoreForAccount = (params: {
  channel: Parameters<ReadChannelAllowFromStore>[0];
  accountId: string;
  env?: Parameters<ReadChannelAllowFromStore>[1];
}) => ReturnType<ReadChannelAllowFromStore>;

type UpsertChannelPairingRequestForAccount = (
  params: Omit<Parameters<UpsertChannelPairingRequest>[0], "accountId"> & { accountId: string },
) => ReturnType<UpsertChannelPairingRequest>;

// Phase 1: stub types for removed social channel extensions
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type _AnyFn = (...args: any[]) => any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type _AsyncAnyFn = (...args: any[]) => Promise<any>;

// Stub manager shape for Discord thread bindings
type _DiscordThreadBinding = {
  boundBy?: string;
  targetSessionKey: string;
  boundAt?: number;
  lastActivityAt?: number;
  idleTimeoutMs?: number;
  maxAgeMs?: number;
  [key: string]: unknown;
};
type _DiscordBindingManager = {
  getByThreadId: (threadId: string) => _DiscordThreadBinding | undefined;
  getIdleTimeoutMs: () => number;
  getMaxAgeMs: () => number;
  [key: string]: unknown;
};

// Stub shape for lifecycle binding results
type _LifecycleBindingResult = Array<{
  boundAt: number;
  lastActivityAt: number;
  idleTimeoutMs?: number;
  maxAgeMs?: number;
}>;

export type PluginRuntimeChannel = {
  text: {
    chunkByNewline: typeof import("../../auto-reply/chunk.js").chunkByNewline;
    chunkMarkdownText: typeof import("../../auto-reply/chunk.js").chunkMarkdownText;
    chunkMarkdownTextWithMode: typeof import("../../auto-reply/chunk.js").chunkMarkdownTextWithMode;
    chunkText: typeof import("../../auto-reply/chunk.js").chunkText;
    chunkTextWithMode: typeof import("../../auto-reply/chunk.js").chunkTextWithMode;
    resolveChunkMode: typeof import("../../auto-reply/chunk.js").resolveChunkMode;
    resolveTextChunkLimit: typeof import("../../auto-reply/chunk.js").resolveTextChunkLimit;
    hasControlCommand: typeof import("../../auto-reply/command-detection.js").hasControlCommand;
    resolveMarkdownTableMode: typeof import("../../config/markdown-tables.js").resolveMarkdownTableMode;
    convertMarkdownTables: typeof import("../../markdown/tables.js").convertMarkdownTables;
  };
  reply: {
    dispatchReplyWithBufferedBlockDispatcher: typeof import("../../auto-reply/reply/provider-dispatcher.js").dispatchReplyWithBufferedBlockDispatcher;
    createReplyDispatcherWithTyping: typeof import("../../auto-reply/reply/reply-dispatcher.js").createReplyDispatcherWithTyping;
    resolveEffectiveMessagesConfig: typeof import("../../agents/identity.js").resolveEffectiveMessagesConfig;
    resolveHumanDelayConfig: typeof import("../../agents/identity.js").resolveHumanDelayConfig;
    dispatchReplyFromConfig: typeof import("../../auto-reply/reply/dispatch-from-config.js").dispatchReplyFromConfig;
    withReplyDispatcher: typeof import("../../auto-reply/dispatch.js").withReplyDispatcher;
    finalizeInboundContext: typeof import("../../auto-reply/reply/inbound-context.js").finalizeInboundContext;
    formatAgentEnvelope: typeof import("../../auto-reply/envelope.js").formatAgentEnvelope;
    /** @deprecated Prefer `BodyForAgent` + structured user-context blocks (do not build plaintext envelopes for prompts). */
    formatInboundEnvelope: typeof import("../../auto-reply/envelope.js").formatInboundEnvelope;
    resolveEnvelopeFormatOptions: typeof import("../../auto-reply/envelope.js").resolveEnvelopeFormatOptions;
  };
  routing: {
    buildAgentSessionKey: typeof import("../../routing/resolve-route.js").buildAgentSessionKey;
    resolveAgentRoute: typeof import("../../routing/resolve-route.js").resolveAgentRoute;
  };
  pairing: {
    buildPairingReply: typeof import("../../pairing/pairing-messages.js").buildPairingReply;
    readAllowFromStore: ReadChannelAllowFromStoreForAccount;
    upsertPairingRequest: UpsertChannelPairingRequestForAccount;
  };
  media: {
    fetchRemoteMedia: typeof import("../../media/fetch.js").fetchRemoteMedia;
    saveMediaBuffer: typeof import("../../media/store.js").saveMediaBuffer;
  };
  activity: {
    record: typeof import("../../infra/channel-activity.js").recordChannelActivity;
    get: typeof import("../../infra/channel-activity.js").getChannelActivity;
  };
  session: {
    resolveStorePath: typeof import("../../config/sessions.js").resolveStorePath;
    readSessionUpdatedAt: typeof import("../../config/sessions.js").readSessionUpdatedAt;
    recordSessionMetaFromInbound: typeof import("../../config/sessions.js").recordSessionMetaFromInbound;
    recordInboundSession: typeof import("../../channels/session.js").recordInboundSession;
    updateLastRoute: typeof import("../../config/sessions.js").updateLastRoute;
  };
  mentions: {
    buildMentionRegexes: typeof import("../../auto-reply/reply/mentions.js").buildMentionRegexes;
    matchesMentionPatterns: typeof import("../../auto-reply/reply/mentions.js").matchesMentionPatterns;
    matchesMentionWithExplicit: typeof import("../../auto-reply/reply/mentions.js").matchesMentionWithExplicit;
  };
  reactions: {
    shouldAckReaction: typeof import("../../channels/ack-reactions.js").shouldAckReaction;
    removeAckReactionAfterReply: typeof import("../../channels/ack-reactions.js").removeAckReactionAfterReply;
  };
  groups: {
    resolveGroupPolicy: typeof import("../../config/group-policy.js").resolveChannelGroupPolicy;
    resolveRequireMention: typeof import("../../config/group-policy.js").resolveChannelGroupRequireMention;
  };
  debounce: {
    createInboundDebouncer: typeof import("../../auto-reply/inbound-debounce.js").createInboundDebouncer;
    resolveInboundDebounceMs: typeof import("../../auto-reply/inbound-debounce.js").resolveInboundDebounceMs;
  };
  commands: {
    resolveCommandAuthorizedFromAuthorizers: typeof import("../../channels/command-gating.js").resolveCommandAuthorizedFromAuthorizers;
    isControlCommandMessage: typeof import("../../auto-reply/command-detection.js").isControlCommandMessage;
    shouldComputeCommandAuthorized: typeof import("../../auto-reply/command-detection.js").shouldComputeCommandAuthorized;
    shouldHandleTextCommands: typeof import("../../auto-reply/commands-registry.js").shouldHandleTextCommands;
  };
  // Phase 1: Discord removed — stub types only
  discord: {
    messageActions: unknown[];
    auditChannelPermissions: _AsyncAnyFn;
    listDirectoryGroupsLive: _AsyncAnyFn;
    listDirectoryPeersLive: _AsyncAnyFn;
    probeDiscord: _AsyncAnyFn;
    resolveChannelAllowlist: _AsyncAnyFn;
    resolveUserAllowlist: _AsyncAnyFn;
    sendComponentMessage: _AsyncAnyFn;
    sendMessageDiscord: _AsyncAnyFn;
    sendPollDiscord: _AsyncAnyFn;
    monitorDiscordProvider: _AsyncAnyFn;
    threadBindings: {
      getManager: (accountId: string) => _DiscordBindingManager | null;
      resolveIdleTimeoutMs: (params: { record: unknown; defaultIdleTimeoutMs: number }) => number;
      resolveInactivityExpiresAt: (params: { record: unknown; defaultIdleTimeoutMs: number }) => number | undefined;
      resolveMaxAgeMs: (params: { record: unknown; defaultMaxAgeMs: number }) => number;
      resolveMaxAgeExpiresAt: (params: { record: unknown; defaultMaxAgeMs: number }) => number | undefined;
      setIdleTimeoutBySessionKey: (params: { targetSessionKey: string; accountId: string; idleTimeoutMs: number }) => _LifecycleBindingResult;
      setMaxAgeBySessionKey: (params: { targetSessionKey: string; accountId: string; maxAgeMs: number }) => _LifecycleBindingResult;
      unbindBySessionKey: _AsyncAnyFn;
    };
    typing: {
      pulse: _AsyncAnyFn;
      start: (params: {
        channelId: string;
        accountId?: string;
        cfg?: ReturnType<typeof import("../../config/config.js").loadConfig>;
        intervalMs?: number;
      }) => Promise<{
        refresh: () => Promise<void>;
        stop: () => void;
      }>;
    };
    conversationActions: {
      editMessage: _AsyncAnyFn;
      deleteMessage: _AsyncAnyFn;
      pinMessage: _AsyncAnyFn;
      unpinMessage: _AsyncAnyFn;
      createThread: _AsyncAnyFn;
      editChannel: _AsyncAnyFn;
    };
  };
  // Phase 1: Slack removed — stub types only
  slack: {
    listDirectoryGroupsLive: _AsyncAnyFn;
    listDirectoryPeersLive: _AsyncAnyFn;
    probeSlack: _AsyncAnyFn;
    resolveChannelAllowlist: _AsyncAnyFn;
    resolveUserAllowlist: _AsyncAnyFn;
    sendMessageSlack: _AsyncAnyFn;
    monitorSlackProvider: _AsyncAnyFn;
    handleSlackAction: _AsyncAnyFn;
  };
  // Phase 1: Telegram removed — stub types only
  telegram: {
    auditGroupMembership: _AsyncAnyFn;
    collectUnmentionedGroupIds: _AnyFn;
    probeTelegram: _AsyncAnyFn;
    resolveTelegramToken: _AnyFn;
    sendMessageTelegram: _AsyncAnyFn;
    sendPollTelegram: _AsyncAnyFn;
    monitorTelegramProvider: _AsyncAnyFn;
    messageActions: unknown[];
    threadBindings: {
      setIdleTimeoutBySessionKey: (params: { targetSessionKey: string; accountId: string; idleTimeoutMs: number }) => _LifecycleBindingResult;
      setMaxAgeBySessionKey: (params: { targetSessionKey: string; accountId: string; maxAgeMs: number }) => _LifecycleBindingResult;
    };
    typing: {
      pulse: _AsyncAnyFn;
      start: (params: {
        to: string;
        accountId?: string;
        cfg?: ReturnType<typeof import("../../config/config.js").loadConfig>;
        intervalMs?: number;
        messageThreadId?: number;
      }) => Promise<{
        refresh: () => Promise<void>;
        stop: () => void;
      }>;
    };
    conversationActions: {
      editMessage: _AsyncAnyFn;
      editReplyMarkup: _AsyncAnyFn;
      clearReplyMarkup: (
        chatIdInput: string | number,
        messageIdInput: string | number,
        opts?: {
          token?: string;
          accountId?: string;
          verbose?: boolean;
          api?: Partial<import("grammy").Bot["api"]>;
          retry?: import("../../infra/retry.js").RetryConfig;
          cfg?: ReturnType<typeof import("../../config/config.js").loadConfig>;
        },
      ) => Promise<{ ok: true; messageId: string; chatId: string }>;
      deleteMessage: _AsyncAnyFn;
      renameTopic: _AsyncAnyFn;
      pinMessage: _AsyncAnyFn;
      unpinMessage: _AsyncAnyFn;
    };
  };
  // Phase 1: Signal removed — stub types only
  signal: {
    probeSignal: _AsyncAnyFn;
    sendMessageSignal: _AsyncAnyFn;
    monitorSignalProvider: _AsyncAnyFn;
    messageActions: unknown[];
  };
  // Phase 1: iMessage removed — stub types only
  imessage: {
    monitorIMessageProvider: _AsyncAnyFn;
    probeIMessage: _AsyncAnyFn;
    sendMessageIMessage: _AsyncAnyFn;
  };
  // Phase 1: WhatsApp removed — stub types only
  whatsapp: {
    getActiveWebListener: _AnyFn;
    getWebAuthAgeMs: _AsyncAnyFn;
    logoutWeb: _AsyncAnyFn;
    logWebSelfId: _AsyncAnyFn;
    readWebSelfId: _AsyncAnyFn;
    webAuthExists: _AsyncAnyFn;
    sendMessageWhatsApp: _AsyncAnyFn;
    sendPollWhatsApp: _AsyncAnyFn;
    loginWeb: _AsyncAnyFn;
    startWebLoginWithQr: _AsyncAnyFn;
    waitForWebLogin: _AsyncAnyFn;
    monitorWebChannel: _AsyncAnyFn;
    handleWhatsAppAction: _AsyncAnyFn;
    createLoginTool: _AnyFn;
  };
  // Phase 1: Line removed — stub types only
  line: {
    listLineAccountIds: () => string[];
    resolveDefaultLineAccountId: () => null;
    resolveLineAccount: (_params?: unknown) => null;
    normalizeAccountId: (id: string) => string;
    probeLineBot: _AsyncAnyFn;
    sendMessageLine: _AsyncAnyFn;
    pushMessageLine: _AsyncAnyFn;
    pushMessagesLine: _AsyncAnyFn;
    pushFlexMessage: _AsyncAnyFn;
    pushTemplateMessage: _AsyncAnyFn;
    pushLocationMessage: _AsyncAnyFn;
    pushTextMessageWithQuickReplies: _AsyncAnyFn;
    createQuickReplyItems: _AnyFn;
    buildTemplateMessageFromPayload: _AnyFn;
    monitorLineProvider: _AsyncAnyFn;
  };
};
