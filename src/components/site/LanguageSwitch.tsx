"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import { locales, localeNames, swapLocaleInPath, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  tone?: "onDark" | "onLight";
  className?: string;
};

/**
 * Two locales only, so a segmented control beats a dropdown: both options
 * stay visible and reachable in one tap.
 */
export function LanguageSwitch({ locale, tone = "onDark", className = "" }: Props) {
  const pathname = usePathname() || "/";
  const onDark = tone === "onDark";

  return (
    <div
      className={[
        "flex items-center gap-1 rounded-full p-0.5",
        onDark ? "bg-white/10" : "bg-brand-50 ring-1 ring-brand-100",
        className,
      ].join(" ")}
      role="group"
      aria-label={ui.changeLanguage[locale]}
    >
      <Icon
        name="globe"
        size={15}
        className={["ml-1.5", onDark ? "text-white/60" : "text-brand-500"].join(" ")}
      />
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={swapLocaleInPath(pathname, code)}
            hrefLang={code}
            lang={code}
            aria-current={active ? "true" : undefined}
            title={localeNames[code].label}
            className={[
              "rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-200",
              active
                ? onDark
                  ? "bg-white text-brand-900"
                  : "bg-brand-600 text-white"
                : onDark
                  ? "text-white/70 hover:text-white"
                  : "text-brand-700 hover:bg-white",
            ].join(" ")}
          >
            {localeNames[code].short}
          </Link>
        );
      })}
    </div>
  );
}
