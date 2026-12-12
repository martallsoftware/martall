// Skins: the app's look in a note, as in lurix. A skin is a Markdown note in
// the vault's Skins folder with a ```skin block (JSON): dark or light, an
// accent, a font, the surface colours and the corner style. Every UI colour
// is a CSS variable (styles.css / tailwind.config.js), so a skin sets them.

export const SURFACES = ["rail", "panel", "base", "sunk", "card", "pop", "raised", "text"] as const;
export type Surface = (typeof SURFACES)[number];

export const FONTS: Record<string, string> = {
  system: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  rounded: 'ui-rounded, "SF Pro Rounded", "Nunito", system-ui, sans-serif',
  serif: 'ui-serif, "New York", Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  condensed: '"Avenir Next Condensed", "Helvetica Neue", "Arial Narrow", system-ui, sans-serif',
};

export const CORNERS = ["rounded", "soft", "square"] as const;
export type Corners = (typeof CORNERS)[number];

export interface Skin {
  name: string;
  base: "dark" | "light";
  accent?: string;
  font?: string;
  colors?: Partial<Record<Surface, string>>;
  corners?: Corners;
}

/** The skin in a note (its ```skin block; name from the # heading), or why not. */
export function parseSkin(doc: string, fallbackName: string): Skin | string {
  const m = /```skin\s*\n([\s\S]*?)\n```/.exec(doc);
  if (!m) return "no ```skin block in it";
  let raw: Partial<Skin>;
  try {
    raw = JSON.parse(m[1]);
  } catch (e) {
    return `its skin block isn't valid JSON (${(e as Error).message})`;
  }
  const name = /^#\s+(.+)$/m.exec(doc)?.[1].trim() || fallbackName;
  return { ...raw, name, base: raw.base === "light" ? "light" : "dark" };
}

type RGB = [number, number, number];

/** "#rrggbb" / "#rgb" → [r, g, b]; null if it isn't a colour. */
function rgbOf(c: string | undefined): RGB | null {
  if (!c) return null;
  let h = c.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.replace(/./g, (x) => x + x);
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

const mix = (a: RGB, b: RGB, t: number): RGB => a.map((x, i) => Math.round(x + (b[i] - x) * t)) as RGB;
const css = (c: RGB) => c.join(" ");

/** Where each grey sits between the light end (0) and the dark end (1). */
const SHADE_AT: Record<number, number> = {
  50: 0.02, 100: 0.06, 200: 0.13, 300: 0.25, 400: 0.42, 500: 0.55,
  600: 0.66, 700: 0.76, 800: 0.85, 900: 0.92, 950: 0.97,
};

/**
 * CSS variables for a skin. Martall's greys are a ramp from the skin's light
 * end to its dark end (so they take the skin's tint), with the shades that
 * act as backgrounds pinned to the skin's own surface colours.
 */
export function skinVariables(skin: Skin): Record<string, string> {
  const c = (s: Surface, fallback: string) => rgbOf(skin.colors?.[s]) ?? (rgbOf(fallback) as RGB);
  const vars: Record<string, string> = {};
  if (skin.base === "dark") {
    const text = c("text", "#e5e7eb");
    const base = c("base", "#181825");
    const sunk = c("sunk", "#16162a");
    for (const [shade, t] of Object.entries(SHADE_AT)) vars[`--gray-${shade}`] = css(mix(text, sunk, t));
    // Hover backgrounds and borders: the skin's raised/card colours.
    vars["--gray-700"] = css(c("raised", "#374151"));
    vars["--gray-800"] = css(c("card", "#1f2937"));
    vars["--gray-900"] = css(base);
    vars["--gray-950"] = css(sunk);
    vars["--deep"] = css(base);
    vars["--surface"] = css(c("panel", "#1e1e2e"));
    vars["--sunk"] = css(c("rail", "#16162a"));
    vars["--pop"] = css(c("pop", "#252538"));
    vars["--raised"] = css(c("card", "#232329"));
    vars["--ink"] = css(sunk);
    vars["--scroll-track"] = css(c("panel", "#1e1e2e"));
    vars["--scroll-thumb"] = css(c("raised", "#3a3a5e"));
  } else {
    const text = c("text", "#111827");
    const card = c("card", "#ffffff");
    const raised = c("raised", "#e5e7eb");
    vars["--white"] = css(card);
    vars["--gray-50"] = css(c("base", "#f9fafb"));
    vars["--gray-100"] = css(c("rail", "#f3f4f6"));
    vars["--gray-200"] = css(raised);
    // From the borders to the text colour.
    const rest: Record<number, number> = { 300: 0.2, 400: 0.4, 500: 0.52, 600: 0.64, 700: 0.76, 800: 0.86, 900: 0.94, 950: 1 };
    for (const [shade, t] of Object.entries(rest)) vars[`--gray-${shade}`] = css(mix(raised, text, t));
    vars["--scroll-track"] = css(c("sunk", "#f0f0f4"));
    vars["--scroll-thumb"] = css(mix(raised, text, 0.25));
  }
  const accent = rgbOf(skin.accent);
  if (accent) vars["--accent"] = css(accent);
  const font = skin.font && FONTS[skin.font];
  if (font) vars["--ui-font"] = font;
  return vars;
}

const VAR_NAMES = [
  ...Object.keys(SHADE_AT).map((s) => `--gray-${s}`),
  "--white", "--accent", "--deep", "--surface", "--sunk", "--pop", "--raised", "--ink",
  "--scroll-track", "--scroll-thumb", "--ui-font",
];

/**
 * Puts a skin on (null: the default look). Only colours, font and corners;
 * dark/light is the app's own setting (picking a skin sets it to match).
 */
export function applySkin(skin: Skin | null) {
  const el = document.documentElement;
  for (const v of VAR_NAMES) el.style.removeProperty(v);
  delete el.dataset.corners;
  if (!skin) return;
  for (const [k, val] of Object.entries(skinVariables(skin))) el.style.setProperty(k, val);
  if (skin.corners === "soft" || skin.corners === "square") el.dataset.corners = skin.corners;
}

// ---- the chosen skin (remembered on this computer) -------------------------

const SKIN_KEY = "martall_skin";

export interface ChosenSkin {
  path: string;
  skin: Skin;
}

export function currentSkin(): ChosenSkin | null {
  try {
    const v = JSON.parse(localStorage.getItem(SKIN_KEY) ?? "null");
    return v && typeof v.path === "string" && v.skin ? v : null;
  } catch {
    return null;
  }
}

export function setCurrentSkin(v: ChosenSkin | null) {
  try {
    if (v) localStorage.setItem(SKIN_KEY, JSON.stringify(v));
    else localStorage.removeItem(SKIN_KEY);
  } catch {
    /* storage unavailable: the skin lasts until restart */
  }
}

/** At start-up, before the first render: the remembered skin (no flash of the default look). */
export function applySavedSkin() {
  applySkin(currentSkin()?.skin ?? null);
}
