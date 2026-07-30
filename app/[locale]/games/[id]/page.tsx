import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getGameById } from "@/lib/games";
import GameDetail from "@/components/GameDetail";

export default async function GamePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const game = await getGameById(id);
  if (!game) notFound();

  return <GameDetail game={game} locale={locale} />;
}
