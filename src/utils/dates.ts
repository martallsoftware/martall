import { appLocale } from "./locale";

/** "Today 15:36", "Yesterday 08:31", "2d ago 09:56", "7 Nov 2026 12:44" (note lists). */
export function formatNoteDate(unix: number): string {
  if (!unix) return "—";
  const d = new Date(unix * 1000);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const noteDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.floor((today.getTime() - noteDay.getTime()) / 86400000);

  const time = d.toLocaleTimeString(appLocale(), { hour: "2-digit", minute: "2-digit" });

  if (diffDays === 0) return `Today ${time}`;
  if (diffDays === 1) return `Yesterday ${time}`;
  if (diffDays < 7) return `${diffDays}d ago ${time}`;

  return d.toLocaleDateString(appLocale(), { year: "numeric", month: "short", day: "numeric" }) + ` ${time}`;
}
