export const runtime = "nodejs";

import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "images", "image_studiomedia.png");

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "image not found" }, { status: 404 });
  }

  const buf = fs.readFileSync(filePath);

  return new NextResponse(buf, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
