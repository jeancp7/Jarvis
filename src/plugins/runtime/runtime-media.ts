import { isVoiceCompatibleAudio } from "../../media/audio.js";
import { mediaKindFromMime } from "../../media/constants.js";
import { getImageMetadata, resizeToJpeg } from "../../media/image-ops.js";
import { detectMime } from "../../media/mime.js";
import type { PluginRuntime } from "./types.js";

// Phase 1 refactor: loadWebMedia was sourced from the WhatsApp extension (now removed).
// A stub is provided here; a proper implementation should be added in a future phase.
async function loadWebMedia(_url: string): Promise<unknown> {
  throw new Error("loadWebMedia: not implemented in Jarvis Phase 1 (WhatsApp extension removed)");
}

export function createRuntimeMedia(): PluginRuntime["media"] {
  return {
    loadWebMedia,
    detectMime,
    mediaKindFromMime,
    isVoiceCompatibleAudio,
    getImageMetadata,
    resizeToJpeg,
  };
}
