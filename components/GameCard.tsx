"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Game } from "@/lib/types";
import { formatFileSize } from "@/lib/games";

interface GameCardProps {
  game: Game;
  locale: string;
}

export default function GameCard({ game, locale }: GameCardProps) {
  const t = useTranslations("catalog");
  const tPlatform = useTranslations("platforms");

  return (
    <Link
      href={`/${locale}/games/${game.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-accent/50 hover:bg-card-hover hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-background">
        <Image
          src={game.coverUrl ?? "/covers/default.svg"}
          alt={game.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <span className="absolute right-2 top-2 rounded-md bg-background/80 px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
          {tPlatform(game.platform)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-lg font-semibold group-hover:text-accent transition-colors">
          {game.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{game.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted">
          <span>v{game.version}</span>
          <span>{formatFileSize(game.fileSize)}</span>
        </div>
        <p className="text-xs text-muted">
          {t("downloads", { count: game.downloadCount })}
        </p>
      </div>
    </Link>
  );
}
