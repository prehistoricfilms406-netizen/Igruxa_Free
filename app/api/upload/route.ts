import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { addGame, getUploadsDir } from "@/lib/games";
import type { Game } from "@/lib/types";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const version = formData.get("version") as string;
    const platform = formData.get("platform") as Game["platform"];
    const file = formData.get("file") as File | null;
    const cover = formData.get("cover") as File | null;

    if (!title?.trim() || !description?.trim() || !version?.trim() || !platform || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File too large (max 100 MB)" }, { status: 400 });
    }

    const uploadsDir = getUploadsDir();
    await fs.mkdir(uploadsDir, { recursive: true });

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const filePath = path.join(uploadsDir, safeName);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    let coverUrl: string | undefined;
    if (cover && cover.size > 0) {
      const coverName = `cover-${Date.now()}-${cover.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const coverPath = path.join(uploadsDir, coverName);
      const coverBuffer = Buffer.from(await cover.arrayBuffer());
      await fs.writeFile(coverPath, coverBuffer);
      coverUrl = `/uploads/${coverName}`;
    }

    const game = await addGame({
      title: title.trim(),
      description: description.trim(),
      version: version.trim(),
      platform,
      fileName: safeName,
      fileSize: file.size,
      coverUrl: coverUrl ?? "/covers/default.svg",
    });

    return NextResponse.json({ game }, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload game. Filesystem may be read-only (Vercel production)." },
      { status: 500 }
    );
  }
}
