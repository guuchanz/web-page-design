"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";
import { navigation } from "@/lib/nav";
import { site } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { MegaPanel } from "./MegaPanel";
import { MobileNav } from "./MobileNav";
import { SocialLinks } from "./SocialLinks";

/** Grace period so a diagonal mouse path to the panel doesn't close it. */
const CLOSE_DELAY = 140;

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), CLOSE_DELAY);
  }, [cancelClose]);

  const openMenu = useCallback(
    (key: string) => {
      cancelClose();
      setOpenKey(key);
    },
    [cancelClose],
  );

  /* Collapse the utility bar once the user starts reading. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Any navigation dismisses whatever is open — adjusted during render so
     the panel never paints once at the new route before closing. */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenKey(null);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenKey(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => cancelClose, [cancelClose]);

  const isActive = (href: string) => {
    const full = localeHref(href, locale);
    return href === "/" ? pathname === full : pathname.startsWith(full);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {ui.skipToContent[locale]}
      </a>

      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className="sticky top-0 z-50 w-full"
      >
        {/* Utility bar — contact details, social icons, language */}
        <div
          className={[
            "overflow-hidden bg-brand-950 text-white/80 transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "max-h-0 opacity-0" : "max-h-14 opacity-100",
          ].join(" ")}
        >
          <div className="container-page flex h-10 items-center justify-between gap-4 text-xs">
            <div className="hidden items-center gap-5 sm:flex">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-white">
                <Icon name="phone" size={14} className="text-gold-400" />
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
                <Icon name="mail" size={14} className="text-gold-400" />
                {site.email}
              </a>
              <span className="hidden items-center gap-1.5 xl:flex">
                <Icon name="clock" size={14} className="text-gold-400" />
                {site.hours[locale]}
              </span>
            </div>

            <div className="flex flex-1 items-center justify-end gap-3 sm:flex-none">
              <span className="hidden text-white/50 sm:inline">{ui.followUs[locale]}</span>
              <SocialLinks />
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <LanguageSwitch locale={locale} />
            </div>
          </div>
        </div>

        {/* Masthead + centred menu */}
        <div
          className={[
            "border-b border-brand-100/80 bg-white/90 backdrop-blur-md transition-shadow duration-300",
            scrolled ? "shadow-card" : "",
          ].join(" ")}
        >
          <div className="container-page grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 lg:h-[4.25rem] lg:grid-cols-[1fr_auto_1fr]">
            <Link href={localeHref("/", locale)} className="flex items-center gap-3">
              <Image
                src="/images/logo.svg"
                alt=""
                width={44}
                height={44}
                priority
                className="h-9 w-9 shrink-0 lg:h-11 lg:w-11"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold text-brand-950 sm:text-base">{site.shortName[locale]}</span>
                <span className="hidden max-w-[22ch] truncate text-[0.6875rem] text-ink-500 sm:block lg:max-w-[30ch]">
                  {site.name[locale]}
                </span>
              </span>
            </Link>

            {/* The centred menu bar */}
            <nav aria-label={ui.mainNav[locale]} className="hidden justify-self-center lg:block">
              <ul className="flex items-center">
                {navigation.map((item) => {
                  const active = isActive(item.href);
                  const expanded = openKey === item.href;

                  return (
                    <li key={item.href} onMouseEnter={() => (item.mega ? openMenu(item.href) : setOpenKey(null))}>
                      <Link
                        href={localeHref(item.href, locale)}
                        aria-expanded={item.mega ? expanded : undefined}
                        aria-haspopup={item.mega ? "true" : undefined}
                        onFocus={() => (item.mega ? openMenu(item.href) : setOpenKey(null))}
                        onKeyDown={(event) => {
                          if (item.mega && (event.key === "ArrowDown" || event.key === " ")) {
                            event.preventDefault();
                            openMenu(item.href);
                          }
                        }}
                        className={[
                          "relative flex items-center gap-1 px-3.5 py-3 text-[0.9375rem] font-medium transition-colors duration-200 xl:px-4",
                          active || expanded ? "text-brand-700" : "text-ink-900 hover:text-brand-700",
                        ].join(" ")}
                      >
                        {item.label[locale]}
                        {item.mega ? (
                          <Icon
                            name="chevronDown"
                            size={15}
                            className={["transition-transform duration-300", expanded ? "rotate-180" : ""].join(" ")}
                          />
                        ) : null}
                        <span
                          aria-hidden="true"
                          className={[
                            "absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-accent-600 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            active || expanded ? "scale-x-100" : "scale-x-0",
                          ].join(" ")}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                aria-label={ui.search[locale]}
                className="grid h-10 w-10 place-items-center rounded-xl text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                <Icon name="search" size={20} />
              </button>

              <Link
                href={localeHref("/services/funding", locale)}
                className="hidden items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-medium text-white shadow-card transition-colors duration-200 hover:bg-brand-800 xl:inline-flex"
              >
                {locale === "th" ? "ยื่นคำขอออนไลน์" : "Apply online"}
                <Icon name="arrowRight" size={16} />
              </Link>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={ui.openMenu[locale]}
                aria-expanded={drawerOpen}
                className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-800 transition-colors hover:bg-brand-100 lg:hidden"
              >
                <Icon name="menu" size={20} />
              </button>
            </div>
          </div>

          <div className="rule-gold h-px" aria-hidden="true" />
        </div>

        {/* Full-width dropdown panels */}
        {navigation
          .filter((item) => item.mega)
          .map((item) => {
            const expanded = openKey === item.href;
            return (
              <div
                key={item.href}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className={[
                  "absolute inset-x-0 top-full hidden origin-top border-b border-brand-100 bg-white shadow-menu lg:block",
                  "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  expanded
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0",
                ].join(" ")}
                inert={!expanded}
              >
                <MegaPanel menu={item.mega!} locale={locale} onNavigate={() => setOpenKey(null)} />
              </div>
            );
          })}
      </header>

      <MobileNav open={drawerOpen} locale={locale} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
