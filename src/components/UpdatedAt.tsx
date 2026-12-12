import { useEffect, useState } from "react";
import { appLocale } from "../utils/locale";

/** "just now", "5 min ago", "today 08:30", "yesterday 14:02", "3 Dec 09:15", "3 Dec 2025". */
function formatUpdated(seconds: number, now: Date): string {
  const d = new Date(seconds * 1000);
  const mins = Math.floor((now.getTime() - d.getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const time = d.toLocaleTimeString(appLocale(), { hour: "2-digit", minute: "2-digit" });
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (d.getTime() >= startOfToday) return `today ${time}`;
  if (d.getTime() >= startOfToday - 86400000) return `yesterday ${time}`;
  if (d.getFullYear() === now.getFullYear()) {
    return `${d.toLocaleDateString(appLocale(), { day: "numeric", month: "short" })} ${time}`;
  }
  return d.toLocaleDateString(appLocale(), { day: "numeric", month: "short", year: "numeric" });
}

/** "Updated …" for the open note, shown in the header after the breadcrumb. */
export default function UpdatedAt({ modified }: { modified?: number }) {
  // Re-render every minute so "just now" / "5 min ago" stay true.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => setNow(new Date()), [modified]);

  if (!modified) return null;
  const full = new Date(modified * 1000).toLocaleString(appLocale(), {
    weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
  return (
    <span className="hidden sm:inline text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap" title={`Last saved ${full}`}>
      Updated {formatUpdated(modified, now)}
    </span>
  );
}
