// Phase 1 refactor: web-media was re-exported from the WhatsApp extension (now removed).
// This module is kept as a stub; a proper implementation should be added in a future phase.
export type WebMediaResult = {
  buffer: Buffer;
  contentType?: string;
  kind: string | undefined;
  fileName?: string;
};
type LoadMediaOptions = number | {
  maxBytes?: number;
  sandboxValidated?: boolean;
  readFile?: (path: string) => Promise<Buffer>;
  localRoots?: readonly string[];
  [key: string]: unknown;
};
export async function loadWebMedia(
  _url: string,
  _optsOrMaxBytes?: LoadMediaOptions,
): Promise<WebMediaResult> {
  throw new Error("loadWebMedia: not implemented in Jarvis Phase 1 (WhatsApp extension removed)");
}
export async function loadWebMediaRaw(
  _url: string,
  _optsOrMaxBytes?: LoadMediaOptions,
): Promise<WebMediaResult> {
  throw new Error("loadWebMediaRaw: not implemented in Jarvis Phase 1 (WhatsApp extension removed)");
}
export function getDefaultLocalRoots(): string[] {
  return [];
}
