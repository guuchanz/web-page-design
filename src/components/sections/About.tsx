import Image from "next/image";
import Link from "next/link";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { aboutBody, aboutHighlights, stats } from "@/lib/data";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image composition */}
        <Reveal className="relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-[1.75rem] shadow-lift sm:aspect-3/4 lg:aspect-4/5">
            <Image
              src="/images/about.svg"
              alt=""
              fill
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 to-transparent" />
          </div>

          {/* Overlapping credential card */}
          <div className="absolute -right-2 -bottom-6 w-[15rem] rounded-2xl border border-brand-100 bg-white p-5 shadow-lift sm:right-6 sm:w-[17rem]">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-700 text-white">
              <Icon name="shield" size={22} />
            </span>
            <p className="mt-3 text-sm leading-snug font-semibold text-brand-950">
              {locale === "th" ? "องค์กรที่ได้รับการรับรองมาตรฐาน" : "A certified, audited organization"}
            </p>
            <p className="mt-1 text-xs text-ink-500">
              {locale === "th" ? "ISO 9001:2015 · ITA ระดับ A" : "ISO 9001:2015 · Integrity grade A"}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="absolute -top-6 -left-6 -z-10 h-32 w-32 rounded-full bg-brand-100 blur-2xl"
          />
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="flex items-center gap-2.5 text-sm font-medium tracking-[0.14em] text-brand-600 uppercase">
              <span className="h-px w-8 bg-accent-600" aria-hidden="true" />
              {ui.aboutEyebrow[locale]}
            </p>
            <h2 className="mt-3 text-2xl leading-snug font-semibold text-brand-950 sm:text-3xl lg:text-[2.5rem]">
              {site.tagline[locale]}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">{aboutBody[locale]}</p>
          </Reveal>

          <ul className="mt-7 space-y-3">
            {aboutHighlights.map((item, i) => (
              <Reveal as="li" key={item.text.en} delay={100 + i * 90} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                  <Icon name={item.icon} size={14} />
                </span>
                <span className="text-[0.9375rem] text-ink-700">{item.text[locale]}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={340}>
            <Link
              href={localeHref("/about", locale)}
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-medium text-white shadow-card transition-colors duration-200 hover:bg-brand-800 sm:text-base"
            >
              {ui.learnMore[locale]}
              <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Statistics band */}
      <div className="container-page mt-16 sm:mt-24">
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-brand-900 px-6 py-10 shadow-lift sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.18]"
            style={{ backgroundImage: "url(/images/pattern.svg)", backgroundSize: "72px" }}
          />
          <div className="absolute inset-x-0 top-0 h-px rule-gold" aria-hidden="true" />

          <dl className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label.en}
                className={[
                  "flex flex-col items-center text-center lg:items-start lg:text-left",
                  i > 0 ? "lg:border-l lg:border-white/15 lg:pl-6" : "",
                ].join(" ")}
              >
                <dt className="order-2 mt-2 text-sm text-brand-100/75">{stat.label[locale]}</dt>
                <dd className="order-1 text-[2.25rem] leading-none font-semibold text-white sm:text-[2.75rem]">
                  <Counter value={stat.value} locale={locale} />
                  {stat.suffix ? <span className="text-gold-400">{stat.suffix[locale]}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
