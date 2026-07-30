import { NextRequest, NextResponse } from "next/server";
import { readGames } from "@/lib/games";

export async function GET() {
  const games = await readGames();
  return NextResponse.json({ games });
}
