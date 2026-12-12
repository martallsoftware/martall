// Locale for dates and times. The webview only knows the app language
// (en-US), so the region from the OS (e.g. Sweden → "en-SE": 24-hour clock,
// day before month) is fetched once at startup.

import { invoke } from "@tauri-apps/api/core";

let current: string | undefined;

/** Ask the OS for the user's region; call once before rendering. */
export async function initLocale(): Promise<void> {
  try {
    const loc = await invoke<string | null>("system_locale");
    if (loc && Intl.DateTimeFormat.supportedLocalesOf([loc]).length) current = loc;
  } catch {
    /* not in Tauri, or no locale: keep the webview default */
  }
}

/** Locale to pass to toLocaleDateString / toLocaleTimeString (undefined = webview default). */
export function appLocale(): string | undefined {
  return current;
}
