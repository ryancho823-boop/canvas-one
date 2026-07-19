import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const domain = req.headers.get("x-canvas-domain");
  const token = req.headers.get("x-canvas-token");
  const courseId = req.nextUrl.searchParams.get("courseId");

  if (!domain || !token || !courseId) {
    return NextResponse.json(
      { error: "Missing Canvas domain, token, or courseId." },
      { status: 400 }
    );
  }

  try {
    const url =
      `https://${domain}/api/v1/courses/${courseId}/assignments` +
      `?include[]=submission&order_by=due_at&per_page=100`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!res.ok) {
      const body = await res.text();
      return NextResponse.json(
        { error: `Canvas returned ${res.status}`, detail: body },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: "Could not reach Canvas. Check the domain." },
      { status: 502 }
    );
  }
}
