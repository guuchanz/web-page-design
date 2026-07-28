"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ui } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

/**
 * Front-end only: the design deliberately shows the success state so the
 * copy can be reviewed. Wire `onSubmit` to a server action when the mailing
 * list backend exists.
 */
export function Newsletter({ locale }: { locale: Locale }) {
  const [done, setDone] = useState(false);

  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide text-white">{ui.newsletterHeading[locale]}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-100/70">{ui.newsletterBody[locale]}</p>

      {done ? (
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white">
          <Icon name="check" size={18} className="shrink-0 text-gold-400" />
          {ui.subscribed[locale]}
        </p>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setDone(true);
          }}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <label className="flex-1">
            <span className="sr-only">{ui.emailPlaceholder[locale]}</span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder={ui.emailPlaceholder[locale]}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-brand-100/50 focus:border-gold-400 focus:bg-white/15"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-5 py-3 text-sm font-semibold text-brand-950 transition-colors duration-200 hover:bg-white"
          >
            {ui.subscribe[locale]}
            <Icon name="arrowRight" size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
