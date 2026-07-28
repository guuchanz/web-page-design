import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";
import { navigation } from "@/lib/nav";
import { site } from "@/lib/site";
import { Newsletter } from "./Newsletter";
import { SocialLinks } from "./SocialLinks";

/** Two shortcut columns built from the primary navigation. */
const quickColumns = [1, 2] as const;

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const displayYear = locale === "th" ? year + 543 : year;

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div className="rule-gold h-0.5" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "url(/images/pattern.svg)", backgroundSize: "84px" }}
      />

      <div className="relative container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
          {/* Identity */}
          <div>
            <Link href={localeHref("/", locale)} className="flex items-center gap-3">
              <Image src="/images/logo.svg" alt="" width={48} height={48} className="h-12 w-12" />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-semibold text-white">{site.shortName[locale]}</span>
                <span className="text-xs text-brand-100/60">
                  {locale === "th" ? "หน่วยงานของรัฐ" : "A public organization"}
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-100/70">{site.name[locale]}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-100/60">{site.tagline[locale]}</p>

            <div className="mt-6">
              <p className="mb-2.5 text-xs font-medium tracking-[0.14em] text-brand-100/50 uppercase">
                {ui.followUs[locale]}
              </p>
              <SocialLinks variant="solid" size={18} />
            </div>
          </div>

          {/* Navigation shortcuts */}
          {quickColumns.map((offset) => (
            <nav key={offset} aria-label={`${ui.quickLinks[locale]} ${offset}`}>
              <h3 className="text-sm font-semibold tracking-wide text-white">
                {offset === 1 ? navigation[1].label[locale] : navigation[2].label[locale]}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {(navigation[offset].mega?.columns ?? [])
                  .flatMap((column) => column.links)
                  .slice(0, 7)
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={localeHref(link.href, locale)}
                        className="link-underline text-sm text-brand-100/70 transition-colors hover:text-white"
                      >
                        {link.label[locale]}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}

          {/* Contact + newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">{ui.contactUs[locale]}</h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-3">
                <Icon name="mapPin" size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="leading-relaxed text-brand-100/70">{site.address[locale]}</span>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="text-brand-100/70">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                    {site.phone}
                  </a>
                  <span className="mx-1.5 text-brand-100/30">·</span>
                  <span className="text-brand-100/50">
                    {ui.fax[locale]} {site.fax}
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <a href={`mailto:${site.email}`} className="text-brand-100/70 hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="leading-relaxed text-brand-100/70">{site.hours[locale]}</span>
              </li>
            </ul>

            <div className="mt-8">
              <Newsletter locale={locale} />
            </div>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-5 text-xs text-brand-100/55 sm:flex-row">
          <p>
            © {displayYear} {site.name[locale]} — {ui.copyright[locale]}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { label: ui.privacy[locale], href: "/privacy" },
              { label: ui.terms[locale], href: "/terms" },
              { label: ui.accessibility[locale], href: "/accessibility" },
              { label: ui.sitemap[locale], href: "/sitemap" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={localeHref(link.href, locale)} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
