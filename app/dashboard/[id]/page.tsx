"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Nav from "../../components/Nav";

type Assignment = {
  id: number;
  name: string;
  points_possible: number | null;
  due_at: string | null;
  submission?: { score?: number | null };
};

export default function CourseDetail() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [theme, setTheme] = useState("mono");
  const [userName, setUserName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [whatIf, setWhatIf] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function authHeaders() {
    return {
      "x-canvas-domain": localStorage.getItem("canvas_domain") || "",
      "x-canvas-token": localStorage.getItem("canvas_token") || "",
    };
  }

  useEffect(() => {
    const domain = localStorage.getItem("canvas_domain");
    const token = localStorage.getItem("canvas_token");
    setTheme(localStorage.getItem("theme") || "mono");
    if (!domain || !token) {
      router.push("/");
      return;
    }

    fetch("/api/canvas/courses", { headers: authHeaders() })
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) {
          const match = data.find((c: any) => `${c.id}` === courseId);
          if (match) setCourseName(match.name);
        }
      });

    fetch("/api/canvas/me", { headers: authHeaders() })
      .then((r) => r.json())
      .then((data) => {
        if (!data.error) setUserName(data.name);
      })
      .catch(() => {});

    fetch(`/api/canvas/assignments?courseId=${courseId}`, {
      headers: authHeaders(),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setAssignments(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load assignments.");
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, router]);

  function whatIfScore(a: Assignment) {
    const key = `${a.id}`;
    const override = whatIf[key];
    if (override !== undefined && override !== "") return parseFloat(override);
    return a.submission?.score ?? null;
  }

  function computeGrade() {
    let earned = 0;
    let possible = 0;
    for (const a of assignments) {
      const score = whatIfScore(a);
      if (score === null || a.points_possible === null) continue;
      earned += score;
      possible += a.points_possible;
    }
    if (possible === 0) return null;
    return (earned / possible) * 100;
  }

  const grade = computeGrade();
  const hasOverrides = Object.values(whatIf).some((v) => v !== "");

  return (
    <main data-theme={theme} className="min-h-screen">
      <Nav userName={userName} />

      <div className="px-8 py-6 max-w-2xl mx-auto">
        <Link href="/dashboard" className="text-sm text-muted">
          &larr; Back to grades
        </Link>

        <div className="flex items-center justify-between mt-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">{courseName}</h1>
            {hasOverrides && (
              <p className="text-xs text-muted mt-1">
                Showing what-if grade with your edits
              </p>
            )}
          </div>
          {grade != null && (
            <span className="text-3xl font-bold accent">
              {grade.toFixed(1)}%
            </span>
          )}
        </div>

        {loading && <p className="text-sm text-muted">Loading assignments...</p>}
        {error && (
          <p className="text-sm text-red-700 panel rounded-card p-4">
            {error}
          </p>
        )}

        <div className="panel rounded-card divide-y divide-black/10 overflow-hidden">
          {assignments.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between px-5 py-3"
            >
              <div>
                <p className="text-sm font-medium">{a.name}</p>
                <p className="text-xs text-muted">
                  {a.due_at
                    ? new Date(a.due_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })
                    : "No due date"}{" "}
                  &middot; out of {a.points_possible ?? "\u2014"}
                </p>
              </div>
              <input
                className="w-16 bg-card border border-border rounded-lg px-2 py-1 text-sm text-right"
                placeholder={
                  a.submission?.score != null ? `${a.submission.score}` : "\u2014"
                }
                value={whatIf[`${a.id}`] ?? ""}
                onChange={(e) =>
                  setWhatIf((prev) => ({
                    ...prev,
                    [`${a.id}`]: e.target.value,
                  }))
                }
              />
            </div>
          ))}
        </div>

        {assignments.length > 0 && (
          <button
            onClick={() => setWhatIf({})}
            className="mt-4 text-xs text-muted underline underline-offset-2"
          >
            Reset what-if edits
          </button>
        )}
      </div>
    </main>
  );
}
