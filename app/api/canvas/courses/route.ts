import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const domain = req.headers.get("x-canvas-domain");
  const token = req.headers.get("x-canvas-token");

  if (!domain || !token) {
    return NextResponse.json(
      { error: "Missing Canvas domain or token." },
      { status: 400 }
    );
  }

  try {
    const url =
      `https://${domain}/api/v1/courses` +
      `?enrollment_state=active&include[]=total_scores&include[]=current_grading_period_scores&per_page=50`;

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
