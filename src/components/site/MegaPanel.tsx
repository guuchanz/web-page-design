import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";
import type { MegaMenu } from "@/lib/nav";

type Props = {
  menu: MegaMenu;
  locale: Locale;
  onNavigate: () => void;
};

/**
 * The dropdown body. It is rendered inside a full-bleed container in
 * `Header`, so the grid here only handles the inner rhythm.
 */
export function MegaPanel({ menu, locale, onNavigate }: Props) {
  return (
    <div className="container-page grid gap-8 py-9 lg:grid-cols-[repeat(3,minmax(0,1fr))_20rem] lg:gap-10">
      {menu.columns.map((column) => (
        <div key={column.title.en}>
          <div className="flex items-center gap-2.5 border-b border-brand-100 pb-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <Icon name={column.icon} size={18} />
            </span>
            <h3 className="text-sm font-semibold tracking-wide text-brand-950">{column.title[locale]}</h3>
          </div>

          <ul className="mt-3 space-y-0.5">
            {column.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={localeHref(link.href, locale)}
                  onClick={onNavigate}
                  className="group/link block rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-brand-50"
                >
                  <span className="flex items-center gap-1.5 text-[0.9375rem] leading-snug font-medium text-ink-900 group-hover/link:text-brand-700">
                    {link.label[locale]}
                    <Icon
                      name="chevronRight"
                      size={14}
                      className="-translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                    />
                  </span>
                  {link.description ? (
                    <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-ink-500">
                      {link.description[locale]}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Link
        href={localeHref(menu.feature.href, locale)}
        onClick={onNavigate}
        className="group/feature relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white shadow-card"
      >
        <Image
          src={menu.feature.image}
          alt=""
          fill
          sizes="320px"
          className="-z-10 object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/feature:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/10" />

        <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-400/95 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-brand-950 uppercase">
          <Icon name="sparkle" size={12} />
          {menu.feature.eyebrow[locale]}
        </p>
        <h3 className="mt-3 text-lg leading-snug font-semibold">{menu.feature.title[locale]}</h3>
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-white/75">{menu.feature.description[locale]}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-400">
          {menu.feature.cta[locale]}
          <Icon
            name="arrowRight"
            size={16}
            className="transition-transform duration-300 group-hover/feature:translate-x-1"
          />
        </span>
        <span className="sr-only">{ui.learnMore[locale]}</span>
      </Link>
    </div>
  );
}
