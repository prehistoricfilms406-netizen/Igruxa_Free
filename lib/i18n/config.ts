export const locales = [
  "uk",
  "en",
  "pl",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "ru",
  "cs",
  "sk",
  "ro",
  "hu",
  "nl",
  "sv",
  "da",
  "fi",
  "ja",
  "ko",
  "zh",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "uk";

/** Локалі з повним перекладом UI */
export const activeLocales: Locale[] = ["uk"];

export const localeNames: Record<Locale, string> = {
  uk: "Українська",
  en: "English",
  pl: "Polski",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  ru: "Русский",
  cs: "Čeština",
  sk: "Slovenčina",
  ro: "Română",
  hu: "Magyar",
  nl: "Nederlands",
  sv: "Svenska",
  da: "Dansk",
  fi: "Suomi",
  ja: "日本語",
  ko: "한국어",
  zh: "中文",
};
