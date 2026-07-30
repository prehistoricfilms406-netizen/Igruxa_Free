import fs from "fs/promises";
import path from "path";
import type { Game, GamesData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const GAMES_FILE = path.join(DATA_DIR, "games.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function readGames(): Promise<Game[]> {
  try {
    const raw = await fs.readFile(GAMES_FILE, "utf-8");
    const data: GamesData = JSON.parse(raw);
    return data.games.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

export async function writeGames(games: Game[]): Promise<void> {
  await ensureDirs();
  const data: GamesData = { games };
  await fs.writeFile(GAMES_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getGameById(id: string): Promise<Game | undefined> {
  const games = await readGames();
  return games.find((g) => g.id === id);
}

export async function addGame(
  game: Omit<Game, "id" | "downloadCount" | "createdAt" | "updatedAt">
): Promise<Game> {
  const games = await readGames();
  const now = new Date().toISOString();
  const newGame: Game = {
    ...game,
    id: crypto.randomUUID(),
    downloadCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  games.unshift(newGame);
  await writeGames(games);
  return newGame;
}

export async function incrementDownloadCount(id: string): Promise<Game | undefined> {
  const games = await readGames();
  const index = games.findIndex((g) => g.id === id);
  if (index === -1) return undefined;

  games[index] = {
    ...games[index],
    downloadCount: games[index].downloadCount + 1,
    updatedAt: new Date().toISOString(),
  };
  await writeGames(games);
  return games[index];
}

export function getUploadsDir(): string {
  return UPLOADS_DIR;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export const platformLabels: Record<Game["platform"], string> = {
  windows: "Windows",
  mac: "macOS",
  linux: "Linux",
  web: "Web",
  multi: "Multi-platform",
};
