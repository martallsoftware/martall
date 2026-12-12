import { useRef, useEffect, useMemo, useState } from "react";
import type { SearchResult } from "../types";
import type { SearchScope } from "../hooks/useSearch";
import { NoteIcon } from "./TreeView";
import { formatNoteDate } from "../utils/dates";

type SortBy = "relevance" | "updated" | "created" | "title";

/** Folder of a result relative to its vault: "RAMSES › Hermes" ("" at the top). */
function folderOf(path: string, root: string): string {
  const norm = (p: string) => p.replace(/\\/g, "/").replace(/\/+$/, "");
  const rel = norm(path).startsWith(norm(root) + "/") ? norm(path).slice(norm(root).length + 1) : norm(path);
  return rel.split("/").slice(0, -1).join(" › ");
}

interface Props {
  query: string;
  setQuery: (q: string) => void;
  results: SearchResult[];
  searching: boolean;
  onSelect: (result: SearchResult) => void;
  onClear: () => void;
  scope: SearchScope;
  setScope: (s: SearchScope) => void;
  /** Current vault folder, to show each result's folder. */
  rootDir: string;
}

export default function SearchBar({
  query,
  setQuery,
  results,
  searching,
  onSelect,
  onClear,
  scope,
  setScope,
  rootDir,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [sortBy, setSortBy] = useState<SortBy>("relevance");
  const [ascending, setAscending] = useState(false);

  const sorted = useMemo(() => {
    if (sortBy === "relevance") return results;
    const dir = ascending ? 1 : -1;
    return [...results].sort((a, b) =>
      sortBy === "title"
        ? dir * a.title.localeCompare(b.title)
        : dir * (((sortBy === "updated" ? a.updated_at : a.created_at) ?? 0) - ((sortBy === "updated" ? b.updated_at : b.created_at) ?? 0)),
    );
  }, [results, sortBy, ascending]);

  // Cmd+K shortcut to focus search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        onClear();
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClear]);

  const showResults = query.trim().length > 0;
  const allVaults = scope === "all";

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="px-2 pt-2 pb-2 border-b border-gray-200 dark:border-gray-700/50">
      <div className="relative">
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        >
          <circle cx="6.5" cy="6.5" r="5" />
          <path d="M10.5 10.5L14 14" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes... (Cmd+K)"
          className="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-sunk focus:outline-none focus:ring-1 focus:ring-accent/50 placeholder-gray-400"
        />
        {query && (
          <button
            onClick={onClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xs"
          >
            &times;
          </button>
        )}
      </div>

      {/* Scope toggle + clear */}
      <div className="flex items-center justify-between mt-1 px-1">
        <button
          onClick={onClear}
          disabled={!query}
          className="text-[10px] uppercase tracking-wider text-gray-400 hover:text-accent disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
        >
          Clear search
        </button>
        <label className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={allVaults}
            onChange={(e) => setScope(e.target.checked ? "all" : "current")}
            className="h-3 w-3 accent-current"
          />
          All vaults
        </label>
      </div>

      {/* Sort, like the note list */}
      {showResults && results.length > 0 && (
        <div className="flex items-center gap-1 mt-2 px-1">
          <span className="text-[10px] text-gray-400 mr-1">{results.length}{results.length === 50 ? "+" : ""}</span>
          {(
            [
              ["relevance", "Best match"],
              ["updated", "Modified"],
              ["created", "Created"],
              ["title", "Name"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                if (sortBy === key && key !== "relevance") setAscending(!ascending);
                else {
                  setSortBy(key);
                  setAscending(key === "title");
                }
              }}
              className={`px-2 py-0.5 text-[10px] rounded-md transition-colors ${
                sortBy === key
                  ? "bg-accent/15 text-accent font-medium"
                  : "text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {label}
              {sortBy === key && key !== "relevance" && <span className="ml-0.5">{ascending ? "↑" : "↓"}</span>}
            </button>
          ))}
        </div>
      )}
      </div>

      {/* Results: full-height list, rows like the note list */}
      <div className="flex-1 overflow-y-auto py-1">
        {!showResults && (
          <div className="px-4 py-8 text-center text-xs text-gray-400">
            Type to search all notes and drawings.
            <br />
            <span className="text-gray-400/60">Cmd+K focuses the search box.</span>
          </div>
        )}
        {showResults && searching && results.length === 0 && (
          <div className="px-3 py-6 text-xs text-gray-400 text-center animate-pulse">Searching…</div>
        )}
        {showResults && !searching && results.length === 0 && (
          <div className="px-3 py-6 text-xs text-gray-400 text-center">No results found</div>
        )}
        {showResults &&
          sorted.map((r) => {
            const folder = folderOf(r.path, r.vault_path || rootDir);
            return (
              <button
                key={`${r.vault_path ?? ""}|${r.path}`}
                onClick={() => onSelect(r)}
                className="w-full text-left px-3 py-2 hover:bg-gray-200/60 dark:hover:bg-gray-700/40 transition-colors border-b border-gray-100 dark:border-gray-800/30 last:border-0"
              >
                <div className="flex items-center gap-1.5">
                  <span className="flex-shrink-0 text-gray-400 [&_svg]:w-3 [&_svg]:h-3">
                    <NoteIcon node={{ path: r.path, kind: r.kind }} />
                  </span>
                  <span className="text-xs font-medium truncate flex-1">{r.title}</span>
                  {allVaults && r.vault && (
                    <span className="text-[9px] uppercase tracking-wide text-gray-400 shrink-0">{r.vault}</span>
                  )}
                </div>
                {r.snippet.trim() && (
                  <p
                    className="search-snippet text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 ml-[18px] line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: r.snippet }}
                  />
                )}
                {folder && (
                  <div className="mt-0.5 ml-[18px] text-[10px] text-gray-400 truncate">📁 {folder}</div>
                )}
                <div className="flex flex-wrap gap-x-3 mt-0.5 ml-[18px] text-[10px] text-gray-400">
                  <span>
                    <span className="text-gray-400/60">Created </span>
                    {formatNoteDate(r.created_at ?? 0)}
                  </span>
                  <span>
                    <span className="text-gray-400/60">Modified </span>
                    {formatNoteDate(r.updated_at ?? 0)}
                  </span>
                </div>
              </button>
            );
          })}
      </div>
    </div>
  );
}
