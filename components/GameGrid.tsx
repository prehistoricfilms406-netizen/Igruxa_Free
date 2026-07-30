"use client";

import { useTranslations } from "next-intl";
import type { Game } from "@/lib/types";
import GameCard from "./GameCard";

interface GameGridProps {
  games: Game[];
  locale: string;
}

export default function GameGrid({ games, locale }: GameGridProps) {
  const t = useTranslations("catalog");

  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
        <p className="text-4xl mb-4">🎮</p>
        <p className="text-lg text-muted">{t("empty")}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {games.map((game, i) => (
        <div key={game.id} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
          <GameCard game={game} locale={locale} />
        </div>
      ))}
    </div>
  );
}
