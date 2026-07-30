import { NextRequest, NextResponse } from "next/server";
import { getGameById, incrementDownloadCount } from "@/lib/games";
import fs from "fs/promises";
import path from "path";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const game = await getGameById(id);

  if (!game) {
    return NextResponse.json({ error: "Game not found" }, { status: 404 });
  }

  await incrementDownloadCount(id);

  const filePath = path.join(process.cwd(), "public", "uploads", game.fileName);

  try {
    const buffer = await fs.readFile(filePath);
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${game.fileName}"`,
        "Content-Length": String(buffer.length),
      },
    });
  } catch {
    // Demo file fallback
    const demoPath = path.join(process.cwd(), "public", "games", game.fileName);
    try {
      const buffer = await fs.readFile(demoPath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="${game.fileName}"`,
          "Content-Length": String(buffer.length),
        },
      });
    } catch {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
  }
}
