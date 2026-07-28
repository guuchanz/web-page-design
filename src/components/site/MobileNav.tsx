"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";
import { navigation } from "@/lib/nav";
import { site } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { SocialLinks } from "./SocialLinks";

type Props = {
  open: boolean;
  locale: Locale;
  onClose: () => void;
};

export function MobileNav({ open, locale, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /* Lock the page behind the drawer and keep Escape wired up. */
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={["fixed inset-0 z-[60] lg:hidden", open ? "" : "pointer-events-none"].join(" ")}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={[
          "absolute inset-0 bg-brand-950/60 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ui.mainNav[locale]}
        className={[
          "absolute inset-y-0 right-0 flex w-[min(22rem,92vw)] flex-col bg-white shadow-menu",
          "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-3 border-b border-brand-100 px-5 py-4">
          <Link href={localeHref("/", locale)} onClick={onClose} className="flex items-center gap-2.5">
            <Image src="/images/logo.svg" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="text-sm leading-tight font-semibold text-brand-950">{site.shortName[locale]}</span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={ui.closeMenu[locale]}
            className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-800 transition-colors hover:bg-brand-100"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="px-5 py-4">
          <label className="relative block">
            <span className="sr-only">{ui.search[locale]}</span>
            <Icon
              name="search"
              size={18}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-500"
            />
            <input
              type="search"
              placeholder={ui.searchPlaceholder[locale]}
              className="w-full rounded-xl border border-brand-100 bg-brand-50/60 py-2.5 pr-3 pl-10 text-sm outline-none placeholder:text-ink-500/80 focus:border-brand-400 focus:bg-white"
            />
          </label>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4" aria-label={ui.mainNav[locale]}>
          <ul className="space-y-1">
            {navigation.map((item) => {
              const key = item.href;
              const isOpen = expanded === key;

              if (!item.mega) {
                return (
                  <li key={key}>
                    <Link
                      href={localeHref(item.href, locale)}
                      onClick={onClose}
                      className="block rounded-xl px-3 py-3 font-medium text-brand-950 transition-colors hover:bg-brand-50"
                    >
                      {item.label[locale]}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-3 text-left font-medium text-brand-950 transition-colors hover:bg-brand-50"
                  >
                    {item.label[locale]}
                    <Icon
                      name="chevronDown"
                      size={18}
                      className={[
                        "shrink-0 text-brand-500 transition-transform duration-300",
                        isOpen ? "rotate-180" : "",
                      ].join(" ")}
                    />
                  </button>

                  <div
                    className={[
                      "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    ].join(" ")}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-1 mb-2 ml-3 space-y-4 border-l-2 border-brand-100 pl-4">
                        {item.mega.columns.map((column) => (
                          <div key={column.title.en}>
                            <p className="flex items-center gap-2 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-brand-500 uppercase">
                              <Icon name={column.icon} size={14} />
                              {column.title[locale]}
                            </p>
                            <ul>
                              {column.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={localeHref(link.href, locale)}
                                    onClick={onClose}
                                    className="block rounded-lg py-2 pr-2 pl-1 text-sm text-ink-700 transition-colors hover:text-brand-700"
                                  >
                                    {link.label[locale]}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}

                        <Link
                          href={localeHref(item.mega.feature.href, locale)}
                          onClick={onClose}
                          className="flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2.5 text-sm font-medium text-brand-700"
                        >
                          <Icon name="sparkle" size={15} />
                          {item.mega.feature.title[locale]}
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-brand-100 bg-brand-50/60 px-5 py-4">
          <LanguageSwitch locale={locale} tone="onLight" className="w-fit" />
          <div className="space-y-1.5 text-sm">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-ink-700">
              <Icon name="phone" size={16} className="text-brand-500" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-ink-700">
              <Icon name="mail" size={16} className="text-brand-500" />
              {site.email}
            </a>
          </div>
          <div className="rounded-xl bg-brand-900 px-3 py-2">
            <SocialLinks variant="bar" size={17} />
          </div>
        </div>
      </div>
    </div>
  );
}
