"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { activeLocales, localeNames, locales, type Locale } from "@/lib/i18n/config";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  const switchPath = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    return segments.join("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href={`/${locale}`} className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-lg font-bold text-white glow-accent transition-transform group-hover:scale-105">
            G
          </span>
          <span className="text-xl font-bold tracking-tight">Game Hub</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href={`/${locale}`}
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            {t("catalog")}
          </Link>
          <Link
            href={`/${locale}/upload`}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            {t("upload")}
          </Link>

          <select
            value={locale}
            onChange={(e) => {
              window.location.href = switchPath(e.target.value);
            }}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-foreground outline-none focus:border-accent"
            aria-label="Language"
          >
            {locales.map((loc) => (
              <option key={loc} value={loc} disabled={!activeLocales.includes(loc)}>
                {localeNames[loc]}
                {!activeLocales.includes(loc) ? " (скоро)" : ""}
              </option>
            ))}
          </select>
        </nav>
      </div>
    </header>
  );
}
