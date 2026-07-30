"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Game } from "@/lib/types";
import { formatFileSize } from "@/lib/games";

interface DownloadButtonProps {
  game: Game;
}

export default function DownloadButton({ game }: DownloadButtonProps) {
  const t = useTranslations("game");
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const res = await fetch(`/api/games/${game.id}/download`, { method: "POST" });
      if (!res.ok) throw new Error("Download failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = game.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      alert(t("download") + " — error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-lg font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-50 glow-accent"
    >
      {loading ? t("downloading") : `⬇ ${t("download")}`}
      <span className="text-sm opacity-75">({formatFileSize(game.fileSize)})</span>
    </button>
  );
}
