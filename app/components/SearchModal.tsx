"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Item = { label: string; href: string };

const ITEMS: Item[] = [
  { label: "Grades", href: "/dashboard" },
  { label: "Support", href: "/support" },
  { label: "Install", href: "/install" },
  { label: "Settings", href: "/account" },
];

export default function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;

  const results = ITEMS.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-start justify-center pt-24 px-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <span className="text-muted">&#128269;</span>
          <input
            autoFocus
            className="flex-1 bg-transparent outline-none text-lg"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={onClose}
            className="text-muted text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="py-2">
          {results.length === 0 ? (
            <p className="text-center text-sm py-8">No results found!</p>
          ) : (
            results.map((r) => (
              <button
                key={r.href}
                onClick={() => {
                  onClose();
                  router.push(r.href);
                }}
                className="w-full text-left px-5 py-2.5 text-sm text-muted hover:bg-black/5"
              >
                {r.label}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
