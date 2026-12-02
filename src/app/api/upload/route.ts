import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ success: false, message: "No file provided" }, { status: 400 });
  }

  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json(
      { success: false, message: "File exceeds 10MB limit" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    fileName: file.name,
    size: file.size,
    url: `/uploads/${encodeURIComponent(file.name)}`,
  });
}
