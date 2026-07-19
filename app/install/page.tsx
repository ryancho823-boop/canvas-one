"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../components/Nav";

export default function Install() {
  const router = useRouter();
  const [theme, setTheme] = useState("mono");

  useEffect(() => {
    const domain = localStorage.getItem("canvas_domain");
    const token = localStorage.getItem("canvas_token");
    if (!domain || !token) {
      router.push("/");
      return;
    }
    setTheme(localStorage.getItem("theme") || "mono");
  }, [router]);

  return (
    <main data-theme={theme} className="min-h-screen">
      <Nav />
      <div className="px-8 py-6 max-w-md mx-auto">
        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-lg mb-3">Install</h2>
          <p className="text-sm text-muted mb-2">
            Add this to your home screen for quick access:
          </p>
          <p className="text-sm mb-1">
            <strong>iPhone/iPad:</strong> tap Share &rarr; Add to Home Screen.
          </p>
          <p className="text-sm">
            <strong>Android:</strong> tap the browser menu &rarr; Add to Home
            screen.
          </p>
        </div>
      </div>
    </main>
  );
}
