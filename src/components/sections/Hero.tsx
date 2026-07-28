"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { slides } from "@/lib/data";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";

const INTERVAL = 7000;

export function Hero({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, playing, reduced, go]);

  const active = slides[index];
  const autoplayOn = playing && !reduced;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ui.heroRegion[locale]}
      onMouseEnter={() => setPlaying(false)}
      onMouseLeave={() => setPlaying(true)}
      onFocusCapture={() => setPlaying(false)}
      onBlurCapture={() => setPlaying(true)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 48) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
      className="relative isolate overflow-hidden bg-brand-950"
    >
      {/* Slides */}
      {slides.map((slide, i) => {
        const current = i === index;
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={!current}
            className={[
              "absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              current ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={["object-cover", current && !reduced ? "animate-kenburns" : "scale-[1.06]"].join(" ")}
            />
          </div>
        );
      })}

      {/* Legibility scrim: darker where the text sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/75 to-brand-950/25"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-transparent to-brand-950/40" />

      {/* Copy */}
      <div className="relative container-page flex min-h-[clamp(32rem,80vh,46rem)] items-center py-20 sm:py-24">
        <div className="max-w-2xl text-white">
          {/* `key` restarts the entrance animation on every slide change */}
          <div key={active.id} className="[&>*]:animate-[fade-up_0.7s_cubic-bezier(0.22,1,0.36,1)_both]">
            <p
              style={{ animationDelay: "80ms" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide backdrop-blur-sm sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
              {active.eyebrow[locale]}
            </p>

            <h1
              style={{ animationDelay: "180ms" }}
              className="mt-5 text-[clamp(1.75rem,5.2vw,3.5rem)] leading-[1.25] font-semibold tracking-tight"
            >
              {active.title[locale]}
            </h1>

            <span style={{ animationDelay: "260ms" }} className="mt-6 mb-6 block h-0.5 w-24 rounded-full bg-gold-400" />

            <p
              style={{ animationDelay: "320ms" }}
              className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {active.body[locale]}
            </p>

            <div style={{ animationDelay: "440ms" }} className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localeHref(active.primary.href, locale)}
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-lift transition-colors duration-200 hover:bg-gold-400 sm:px-6 sm:text-base"
              >
                {active.primary.label[locale]}
                <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={localeHref(active.secondary.href, locale)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white/10 sm:px-6 sm:text-base"
              >
                {active.secondary.label[locale]}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="relative container-page pb-8 sm:pb-10">
        <div className="flex items-center justify-between gap-4">
          <ol className="flex items-center gap-2.5">
            {slides.map((slide, i) => {
              const current = i === index;
              return (
                <li key={slide.id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`${ui.heroGoTo[locale]} ${i + 1}`}
                    aria-current={current ? "true" : undefined}
                    className="group flex h-6 items-center"
                  >
                    <span
                      className={[
                        "relative block h-1 overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        current ? "w-14 bg-white/30 sm:w-20" : "w-6 bg-white/30 group-hover:bg-white/60 sm:w-8",
                      ].join(" ")}
                    >
                      {current ? (
                        <span
                          key={`${index}-${autoplayOn}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-gold-400"
                          style={
                            autoplayOn
                              ? { animation: `hero-progress ${INTERVAL}ms linear forwards` }
                              : { width: "100%" }
                          }
                        />
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
            <li className="ml-2 text-xs text-white/60 tabular-nums">
              <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
            </li>
          </ol>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? ui.heroPause[locale] : ui.heroPlay[locale]}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:bg-white/15"
            >
              <Icon name={playing ? "pause" : "play"} size={16} />
            </button>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={ui.heroPrev[locale]}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:bg-white/15"
            >
              <Icon name="chevronLeft" size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={ui.heroNext[locale]}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-colors duration-200 hover:bg-white/15"
            >
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </div>
      </div>

      <style>{`@keyframes hero-progress { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  );
}
