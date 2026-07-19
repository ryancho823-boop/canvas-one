"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { THEMES } from "./lib/themes";

export default function Home() {
  const router = useRouter();
  const [theme, setTheme] = useState("mono");
  const [domain, setDomain] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const savedDomain = localStorage.getItem("canvas_domain");
    const savedToken = localStorage.getItem("canvas_token");
    if (savedDomain && savedToken) {
      router.replace("/dashboard");
      return;
    }
    setChecking(false);
  }, [router]);

  function handleContinue() {
    const cleanDomain = domain
      .trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "");
    if (!cleanDomain || !token.trim()) {
      setError("Enter your Canvas domain and access token.");
      return;
    }
    localStorage.setItem("canvas_domain", cleanDomain);
    localStorage.setItem("canvas_token", token.trim());
    localStorage.setItem("theme", theme);
    router.push("/dashboard");
  }

  if (checking) return null;

  return (
    <main
      data-theme={theme}
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-6"
    >
      <div className="text-center md:text-left">
        <p className="text-base text-muted mb-1">Welcome to</p>
        <h1 className="text-5xl font-bold flex items-center gap-3 justify-center md:justify-start">
          One{" "}
          <span className="text-muted font-normal">/</span>{" "}
          <span className="w-9 h-9 rounded-full border-[3px] border-ink inline-block" />
        </h1>
      </div>

      <div className="w-full max-w-sm flex flex-col gap-5">
        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-lg mb-1">Select a color theme:</h2>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-label={t.id}
                onClick={() => setTheme(t.id)}
                className="w-full aspect-square rounded-xl flex items-center justify-center border-[3px] transition"
                style={{
                  background: t.swatchBg,
                  borderColor: theme === t.id ? "#1C1C1E" : "transparent",
                }}
              >
                <span
                  className="w-5 h-5 rounded-full border-[2.5px]"
                  style={{ borderColor: t.ring }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-lg mb-4">Connect Canvas</h2>
          <label className="block text-xs font-medium mb-1 text-muted">
            Canvas domain
          </label>
          <input
            className="w-full bg-card border border-border rounded-lg px-3 py-2 mb-4 text-sm"
            placeholder="yourschool.instructure.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
          <label className="block text-xs font-medium mb-1 text-muted">
            Canvas access token
          </label>
          <input
            type="password"
            className="w-full bg-card border border-border rounded-lg px-3 py-2 mb-1 text-sm"
            placeholder="Paste your personal access token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
          <p className="text-xs text-muted mt-2">
            Account &rarr; Settings &rarr; New access token, in Canvas. Saved
            only in this browser.
          </p>
          {error && <p className="text-xs text-red-600 mt-3">{error}</p>}
        </div>

        <button onClick={handleContinue} className="btn-dark self-start">
          Continue &rarr;
        </button>
      </div>
    </main>
  );
}
