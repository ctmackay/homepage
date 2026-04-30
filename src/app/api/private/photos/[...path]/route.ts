import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { hasFamilySession } from "@/lib/auth";
import { resolvePrivateMediaPath } from "@/lib/private-media";

const contentTypes: Record<string, string> = {
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!(await hasFamilySession())) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { path: fileParts } = await params;
  const filePath = resolvePrivateMediaPath(fileParts);
  const extension = filePath ? path.extname(filePath).toLowerCase() : "";

  if (!filePath || !contentTypes[extension]) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const file = await fs.readFile(filePath);
    return new NextResponse(file, {
      headers: {
        "content-type": contentTypes[extension],
        "cache-control": "private, max-age=3600"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
