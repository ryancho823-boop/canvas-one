"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchModal from "./SearchModal";

export default function Nav({ userName }: { userName?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function logOut() {
    localStorage.removeItem("canvas_domain");
    localStorage.removeItem("canvas_token");
    router.push("/");
  }

  return (
    <nav className="flex items-center justify-between px-8 py-4">
      <div className="flex items-center gap-8">
        <Link href="/dashboard">
          <span className="w-6 h-6 rounded-full border-[2.5px] border-ink inline-block" />
        </Link>
        <Link href="/dashboard" className="text-sm font-medium">
          Grades
        </Link>
        <Link href="/support" className="text-sm font-medium">
          Support
        </Link>
        <Link href="/install" className="text-sm font-medium">
          Install
        </Link>
      </div>
      <div className="flex items-center gap-4 relative" ref={ref}>
        <button
          onClick={() => setSearchOpen(true)}
          className="hidden sm:flex items-center gap-2 border border-border rounded-lg px-3 py-1.5 text-sm text-muted bg-card"
        >
          <span>Search</span>
          <kbd className="text-[10px] bg-panel px-1.5 py-0.5 rounded">
            &#8984;K
          </kbd>
        </button>
        <button
          onClick={() => setOpen((v) => !v)}
          className="text-sm font-medium"
        >
          {userName || "Account"}
        </button>
        {open && (
          <div className="absolute right-0 top-10 w-44 panel rounded-xl p-1.5 shadow-lg z-10">
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg hover:bg-black/5"
            >
              Settings <span>&#128295;</span>
            </Link>
            <button
              onClick={logOut}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg btn-dark mt-1"
            >
              Log Out <span>&#8674;</span>
            </button>
          </div>
        )}
      </div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </nav>
  );
}
