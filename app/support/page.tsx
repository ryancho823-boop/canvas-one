"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../components/Nav";

export default function Support() {
  const router = useRouter();
  const [theme, setTheme] = useState("mono");
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const domain = localStorage.getItem("canvas_domain");
    const token = localStorage.getItem("canvas_token");
    if (!domain || !token) {
      router.push("/");
      return;
    }
    setTheme(localStorage.getItem("theme") || "mono");
    fetch("/api/canvas/me", {
      headers: {
        "x-canvas-domain": domain,
        "x-canvas-token": token,
      },
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setUserName(data.name);
      })
      .catch(() => {});
  }, [router]);

  function send() {
    setSent(true);
    setMessage("");
    setContact("");
    setTimeout(() => setSent(false), 2000);
  }

  return (
    <main data-theme={theme} className="min-h-screen">
      <Nav userName={userName} />

      <div className="px-8 py-6 max-w-md mx-auto flex flex-col gap-5">
        <div className="panel rounded-card p-6">
          <h2 className="font-bold text-xl mb-1">Support</h2>
          <p className="text-sm text-muted mb-4">
            Need help or have a suggestion? Send a message below.
          </p>
          <textarea
            className="w-full bg-card border border-border rounded-lg px-3 py-2 mb-3 text-sm min-h-[120px]"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <input
            className="w-full bg-card border border-border rounded-lg px-3 py-2 mb-4 text-sm"
            placeholder="Email/Contact (optional)"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
          <div className="flex justify-end">
            <button onClick={send} className="btn-dark">
              {sent ? "Sent" : "Send"} &#10148;
            </button>
          </div>
        </div>

        <div className="panel rounded-card p-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">
              One <span className="text-muted font-normal">/</span>{" "}
              <span className="w-4 h-4 rounded-full border-2 border-ink inline-block align-middle" />
            </h3>
            <p className="text-sm italic text-muted mt-1">
              &quot;You are the <span className="font-bold not-italic">One</span>...&quot;
            </p>
          </div>
          <span className="text-2xl opacity-60">&#128202;</span>
        </div>

        <p className="text-xs text-muted text-center">
          Built for Canvas &middot; a gunn.one-style dashboard
        </p>
      </div>
    </main>
  );
}
