"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export function BackToTop({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={ui.backToTop[locale]}
      tabIndex={visible ? 0 : -1}
      className={[
        "fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-xl bg-brand-700 text-white shadow-lift",
        "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-800 sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      ].join(" ")}
    >
      <Icon name="arrowUp" size={20} />
    </button>
  );
}
