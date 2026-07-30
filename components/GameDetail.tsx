"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Game } from "@/lib/types";
import DownloadButton from "./DownloadButton";

interface GameDetailProps {
  game: Game;
  locale: string;
}

export default function GameDetail({ game, locale }: GameDetailProps) {
  const t = useTranslations("game");
  const tCatalog = useTranslations("catalog");
  const tPlatform = useTranslations("platforms");

  return (
    <div className="animate-fade-in">
      <Link
        href={`/${locale}`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
      >
        ← {t("back")}
      </Link>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <div className="relative aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-xl border border-border">
          <Image
            src={game.coverUrl ?? "/covers/default.svg"}
            alt={game.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold">{game.title}</h1>
          <p className="mt-4 text-lg text-muted leading-relaxed">{game.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted">{tCatalog("version")}</p>
              <p className="mt-1 font-semibold">v{game.version}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted">{tCatalog("platform")}</p>
              <p className="mt-1 font-semibold">{tPlatform(game.platform)}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted">{tCatalog("size")}</p>
              <p className="mt-1 font-semibold">{formatFileSize(game.fileSize)}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-xs text-muted">{tCatalog("downloads")}</p>
              <p className="mt-1 font-semibold">{game.downloadCount}</p>
            </div>
          </div>

          <div className="mt-8">
            <DownloadButton game={game} />
          </div>
        </div>
      </div>
    </div>
  );
}
