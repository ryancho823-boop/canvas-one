"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../components/Nav";
import { THEMES } from "../lib/themes";

export default function Account() {
  const router = useRouter();
  const [theme, setTheme] = useState("mono");
  const [userName, setUserName] = useState("");
  const [refreshed, setRefreshed] = useState(false);

  function authHeaders() {
    return {
      "x-canvas-domain": localStorage.getItem("canvas_domain") || "",
      "x-canvas-token": localStorage.getItem("canvas_token") || "",
    };
  }

  useEffect(() => {
    const domain = localStorage.getItem("canvas_domain");
    const token = localStorage.getItem("canvas_token");
    if (!domain || !token) {
      router.push("/");
      return;
    }
    setTheme(localStorage.getItem("theme") || "mono");
    fetch("/api/canvas/me", { headers: authHeaders() })
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setUserName(data.name);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function pickTheme(id: string) {
    setTheme(id);
    localStorage.setItem("theme", id);
  }

  function refreshCourses() {
    setRefreshed(true);
    setTimeout(() => setRefreshed(false), 1500);
  }

  return (
    <main data-theme={theme} className="min-h-screen">
      <Nav userName={userName} />

      <div className="px-8 py-6 max-w-md mx-auto flex flex-col gap-5">
        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-lg mb-1">Color Palette</h2>
          <p className="text-xs text-muted mb-4">Select a color theme</p>
          <div className="grid grid-cols-4 gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-label={t.id}
                onClick={() => pickTheme(t.id)}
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
          <h2 className="font-bold text-lg mb-1">Courses</h2>
          <p className="text-xs text-muted mb-4">Refetch stale courses</p>
          <button onClick={refreshCourses} className="btn-dark w-full">
            {refreshed ? "Refreshed" : "Refresh Courses"}
          </button>
        </div>

        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-lg mb-1">Active Sessions</h2>
          <p className="text-xs text-muted mb-4">Devices currently logged in</p>
          <div className="btn-dark w-full justify-start">
            &#128421;&nbsp;&nbsp;This Device
          </div>
        </div>
      </div>
    </main>
  );
}
