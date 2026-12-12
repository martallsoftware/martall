import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import type { Settings } from "../types";
import { applySkin, currentSkin, parseSkin, setCurrentSkin, type ChosenSkin } from "../utils/skins";

interface Props {
  settings: Settings;
  onSave: (s: Settings) => Promise<void>;
  onClose: () => void;
  /** Skin notes in the vault's Skins folder. */
  skins: { path: string; name: string }[];
}

/** Dark/light on <html> right away (for the preview; App sets it from settings after Save). */
function showMode(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
}

export default function SettingsModal({ settings, onSave, onClose, skins }: Props) {
  const [local, setLocal] = useState<Settings>({ ...settings });
  // The skin picked here; applied at once as a preview, kept on Save.
  const [before] = useState(currentSkin);
  const [skin, setSkin] = useState<ChosenSkin | null>(before);
  const [skinError, setSkinError] = useState<string | null>(null);

  const pickSkin = async (path: string | null) => {
    setSkinError(null);
    if (!path) {
      setSkin(null);
      applySkin(null);
      showMode(local.dark_theme);
      return;
    }
    try {
      const { content } = await invoke<{ content: string }>("read_note", { path });
      const name = path.split(/[\\/]/).pop()!.replace(/\.md$/i, "");
      const parsed = parseSkin(content, name);
      if (typeof parsed === "string") {
        setSkinError(`“${name}”: ${parsed}`);
        return;
      }
      setSkin({ path, skin: parsed });
      applySkin(parsed);
      setLocal((l) => ({ ...l, dark_theme: parsed.base === "dark" }));
      showMode(parsed.base === "dark");
    } catch (err) {
      setSkinError(String(err));
    }
  };

  const cancel = () => {
    applySkin(before?.skin ?? null);
    showMode(settings.dark_theme);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[420px] rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold">Settings</h2>
          <button
            onClick={cancel}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* Theme */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
              Theme
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  // Choosing dark/light yourself goes back to the default look.
                  setLocal({ ...local, dark_theme: true });
                  setSkin(null);
                  applySkin(null);
                  showMode(true);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                  local.dark_theme
                    ? "bg-accent text-white border-accent"
                    : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                Dark
              </button>
              <button
                onClick={() => {
                  setLocal({ ...local, dark_theme: false });
                  setSkin(null);
                  applySkin(null);
                  showMode(false);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                  !local.dark_theme
                    ? "bg-accent text-white border-accent"
                    : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                Light
              </button>
            </div>
          </div>

          {/* Skin */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
              Skin
            </label>
            <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
              {[{ path: "", name: "Default" }, ...skins].map((s) => {
                const active = (skin?.path ?? "") === s.path;
                return (
                  <button
                    key={s.path || "default"}
                    onClick={() => pickSkin(s.path || null)}
                    className={`text-left px-3 py-1.5 rounded-lg text-sm border transition-colors truncate ${
                      active
                        ? "border-accent bg-accent/10 text-accent font-medium"
                        : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
            {skinError && <p className="mt-2 text-xs text-red-500">{skinError}</p>}
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Skins are notes in the <b>Skins</b> folder. Copy one and change its colours to make your own.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={cancel}
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              setCurrentSkin(skin);
              await onSave(local);
              onClose();
            }}
            className="px-4 py-2 text-sm rounded-lg bg-accent text-white hover:bg-accent/90 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
