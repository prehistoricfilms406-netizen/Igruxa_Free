export interface Game {
  id: string;
  title: string;
  description: string;
  version: string;
  platform: "windows" | "mac" | "linux" | "web" | "multi";
  fileName: string;
  fileSize: number;
  coverUrl?: string;
  downloadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface GamesData {
  games: Game[];
}

export interface GameUploadPayload {
  title: string;
  description: string;
  version: string;
  platform: Game["platform"];
}
