import type { GroupPolicy } from "./types.base.js";
import type { GoogleChatConfig } from "./types.googlechat.js";

// Phase 1: Social channel types removed — stubs with minimal shape to keep code compiling

export type DiscordGuildEntry = {
  slug?: string;
  channels?: Record<string, DiscordChannelEntry>;
  requireMention?: boolean;
  toolsPolicy?: unknown;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tools?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  toolsBySender?: any;
};

export type DiscordChannelEntry = {
  requireMention?: boolean;
  toolsPolicy?: unknown;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tools?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  toolsBySender?: any;
};

export type DiscordConfig = {
  guilds?: Record<string, DiscordGuildEntry>;
  allowFrom?: string | (string | number)[];
  enabled?: boolean;
  accounts?: Record<string, unknown>;
  token?: string | { secret?: string; env?: string };
  commands?: { nativeSkills?: boolean | "auto"; [key: string]: unknown };
};

export type IMessageConfig = {
  accounts?: Record<string, {
    attachmentRoots?: readonly string[];
    remoteAttachmentRoots?: readonly string[];
    mediaMaxMb?: number;
  }>;
  attachmentRoots?: readonly string[];
  remoteAttachmentRoots?: readonly string[];
  allowFrom?: string | (string | number)[];
  enabled?: boolean;
  mediaMaxMb?: number;
};

export type IrcConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  accounts?: Record<string, unknown>;
};

export type MSTeamsConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  accounts?: Record<string, unknown>;
};

export type SignalConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  accounts?: Record<string, { mediaMaxMb?: number; [key: string]: unknown }>;
  mediaMaxMb?: number;
};

export type SlackConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  accounts?: Record<string, unknown>;
  botToken?: string | { secret?: string; env?: string };
  appToken?: string | { secret?: string; env?: string };
  commands?: { nativeSkills?: boolean | "auto"; [key: string]: unknown };
};

export type TelegramGroupEntry = {
  topics?: Record<string, {
    requireMention?: boolean;
  }>;
  requireMention?: boolean;
};

export type TelegramConfig = {
  groups?: Record<string, TelegramGroupEntry>;
  allowFrom?: string | (string | number)[];
  enabled?: boolean;
  accounts?: Record<string, unknown>;
  customCommands?: unknown[];
  botToken?: string | { secret?: string; env?: string };
  tokenFile?: string;
  commands?: { nativeSkills?: boolean | "auto"; [key: string]: unknown };
};

export type WhatsAppConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  accounts?: Record<string, unknown>;
  ackReaction?: string | { emoji?: string; direct?: boolean; group?: string; [key: string]: unknown };
  textChunkLimit?: number;
  groups?: Record<string, unknown>;
};

export type ChannelHeartbeatVisibilityConfig = {
  showOk?: boolean;
  showAlerts?: boolean;
  useIndicator?: boolean;
};
export type ChannelHealthMonitorConfig = {
  enabled?: boolean;
};
export type ChannelDefaultsConfig = {
  groupPolicy?: GroupPolicy;
  heartbeat?: ChannelHeartbeatVisibilityConfig;
};
export type ChannelModelByChannelConfig = Record<string, Record<string, string>>;
export type ExtensionChannelConfig = {
  enabled?: boolean;
  allowFrom?: string | (string | number)[];
  defaultTo?: string;
  defaultAccount?: string;
  dmPolicy?: string;
  groupPolicy?: GroupPolicy;
  healthMonitor?: ChannelHealthMonitorConfig;
  accounts?: Record<string, unknown>;
};
export type ChannelsConfig = {
  defaults?: ChannelDefaultsConfig;
  modelByChannel?: ChannelModelByChannelConfig;
  whatsapp?: WhatsAppConfig;
  telegram?: TelegramConfig;
  discord?: DiscordConfig;
  irc?: IrcConfig;
  googlechat?: GoogleChatConfig;
  slack?: SlackConfig;
  signal?: SignalConfig;
  imessage?: IMessageConfig;
  msteams?: MSTeamsConfig;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};
