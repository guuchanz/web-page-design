import type { Locale } from "./i18n";

/**
 * Thai dates render in the Buddhist era, which is what a government-facing
 * site is expected to show. English falls back to the Gregorian calendar.
 */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00Z`);

  return new Intl.DateTimeFormat(locale === "th" ? "th-TH-u-ca-buddhist" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatDateShort(iso: string, locale: Locale): { day: string; month: string; year: string } {
  const date = new Date(`${iso}T00:00:00Z`);
  const tag = locale === "th" ? "th-TH-u-ca-buddhist" : "en-GB";
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(tag, { ...options, timeZone: "UTC" }).format(date);

  return {
    day: part({ day: "2-digit" }),
    month: part({ month: "short" }),
    year: part({ year: "numeric" }),
  };
}
