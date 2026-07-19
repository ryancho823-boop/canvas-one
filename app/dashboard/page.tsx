"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Nav from "../components/Nav";
import { getSubjectStyle } from "../lib/subjectStyle";

type Course = {
  id: number;
  name: string;
  course_code?: string;
};

export default function Dashboard() {
  const router = useRouter();
  const [theme, setTheme] = useState("mono");
  const [courses, setCourses] = useState<Course[]>([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function authHeaders() {
    return {
      "x-canvas-domain": localStorage.getItem("canvas_domain") || "",
      "x-canvas-token": localStorage.getItem("canvas_token") || "",
    };
  }

  function load() {
    setLoading(true);
    fetch("/api/canvas/courses", { headers: authHeaders() })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setCourses(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load courses.");
        setLoading(false);
      });
  }

  useEffect(() => {
    const domain = localStorage.getItem("canvas_domain");
    const token = localStorage.getItem("canvas_token");
    setTheme(localStorage.getItem("theme") || "mono");
    if (!domain || !token) {
      router.push("/");
      return;
    }
    load();
    fetch("/api/canvas/me", { headers: authHeaders() })
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setUserName(data.name);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return (
    <main data-theme={theme} className="min-h-screen">
      <Nav userName={userName} />

      <div className="px-8 py-6 max-w-6xl mx-auto">
        {loading && <p className="text-sm text-muted">Loading courses...</p>}
        {error && (
          <div className="panel rounded-card p-4 text-sm text-red-700 max-w-md mb-6">
            {error}. Double check your Canvas domain and access token in{" "}
            <Link href="/account" className="underline">
              Settings
            </Link>
            .
          </div>
        )}

        {!loading && !error && courses.length === 0 && (
          <div className="panel rounded-card p-6 text-sm text-muted max-w-md">
            No courses found. Check that your Canvas account has active
            enrollments, or try again from Settings.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c, i) => {
            const style = getSubjectStyle(c.name, i);
            return (
              <Link
                key={c.id}
                href={`/dashboard/${c.id}`}
                className="relative overflow-hidden rounded-2xl p-4 h-40 flex items-center border-[1.5px] hover:shadow-md transition"
                style={{ background: style.bg, borderColor: style.border }}
              >
                <span
                  aria-hidden
                  className="absolute top-3 right-4 text-3xl opacity-40 select-none"
                >
                  {style.icon}
                </span>
                <span
                  aria-hidden
                  className="watermark text-4xl bottom-2 right-3"
                >
                  {style.watermark}
                </span>
                <div className="relative bg-white rounded-xl border border-black/5 shadow-sm px-4 py-3 max-w-[85%]">
                  <p className="font-bold text-sm leading-tight">{c.name}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {c.course_code || "Section 1"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
