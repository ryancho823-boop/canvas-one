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
    const res = await fetch(`https://${domain}/api/v1/users/self`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Canvas returned ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json({ name: data.short_name || data.name });
  } catch (err) {
    return NextResponse.json(
      { error: "Could not reach Canvas." },
      { status: 502 }
    );
  }
}
