export const locales = ["th", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "th";

/**
 * Every piece of copy on the site is a `Localized` pair. Keeping both
 * languages next to each other (instead of two parallel dictionary files)
 * makes a missing translation a type error rather than a silent fallback.
 */
export type Localized = Readonly<Record<Locale, string>>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function t(value: Localized, locale: Locale): string {
  return value[locale];
}

export const localeNames: Record<Locale, { short: string; label: string }> = {
  th: { short: "ไทย", label: "ภาษาไทย" },
  en: { short: "ENG", label: "English" },
};

/**
 * All hrefs in `nav.ts` / `data.ts` are stored locale-free (`/about`);
 * this prefixes them for rendering (`/th/about`).
 */
export function localeHref(href: string, locale: Locale): string {
  if (href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

/** `/th/about` -> `/en/about` — used by the language switcher. */
export function swapLocaleInPath(pathname: string, next: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = next;
  } else {
    segments.unshift(next);
  }
  return "/" + segments.join("/");
}
