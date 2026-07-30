import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { readGames } from "@/lib/games";
import GameGrid from "@/components/GameGrid";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("hero");
  const tCatalog = await getTranslations("catalog");
  const games = await readGames();

  return (
    <div>
      <section className="mb-16 text-center animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{t("subtitle")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href={`/${locale}#catalog`}
            className="rounded-lg bg-accent px-6 py-3 font-medium text-white transition-colors hover:bg-accent-hover glow-accent"
          >
            {t("browseGames")}
          </Link>
          <Link
            href={`/${locale}/upload`}
            className="rounded-lg border border-border px-6 py-3 font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {t("uploadGame")}
          </Link>
        </div>
      </section>

      <section id="catalog">
        <h2 className="mb-8 text-2xl font-bold">{tCatalog("title")}</h2>
        <GameGrid games={games} locale={locale} />
      </section>
    </div>
  );
}
