import createMiddleware from "next-intl/middleware";
import { defaultLocale, locales } from "./lib/i18n/config";

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always",
});

export const config = {
  matcher: ["/", "/(uk|en|pl|de|fr|es|it|pt|ru|cs|sk|ro|hu|nl|sv|da|fi|ja|ko|zh)/:path*"],
};
