import { NextRequest, NextResponse } from "next/server";
import { submitLeadAction } from "@/actions/lead-actions";

const rateMap = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const now = Date.now();
  const entry = rateMap.get(ip);

  if (entry && entry.resetAt > now && entry.count >= 10) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please wait a minute." },
      { status: 429 }
    );
  }

  rateMap.set(ip, {
    count: entry && entry.resetAt > now ? entry.count + 1 : 1,
    resetAt: entry && entry.resetAt > now ? entry.resetAt : now + 60_000,
  });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const result = await submitLeadAction(body);
  return NextResponse.json(result, { status: result.success ? 200 : 400 });
}
