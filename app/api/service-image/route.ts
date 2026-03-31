export const runtime = "nodejs";

import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

function getFilePath(type: string | null) {
  switch (type) {
    case "studio":
      return path.join(process.cwd(), "public", "images", "image_studiomedia.png");
    case "cover":
      return path.join(process.cwd(), "public", "images", "image_studiomedia.png");
    default:
      return null;
  }
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type");
  const filePath = getFilePath(type);

  if (!filePath || !fs.existsSync(filePath)) {
    return NextResponse.json({ error: "image not found", type }, { status: 404 });
  }

  const buf = fs.readFileSync(filePath);

  return new NextResponse(buf, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
