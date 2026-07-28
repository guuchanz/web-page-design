import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { news, noticeKindLabels, notices, type Notice } from "@/lib/data";
import { ui } from "@/lib/dictionary";
import { formatDate, formatDateShort } from "@/lib/format";
import { localeHref, type Locale } from "@/lib/i18n";

const noticeIcon: Record<Notice["kind"], "document" | "briefcase" | "check" | "megaphone"> = {
  procurement: "document",
  career: "briefcase",
  result: "check",
  general: "megaphone",
};

const noticeTone: Record<Notice["kind"], string> = {
  procurement: "bg-brand-50 text-brand-700",
  career: "bg-emerald-50 text-emerald-700",
  result: "bg-amber-50 text-amber-700",
  general: "bg-slate-100 text-slate-600",
};

export function News({ locale }: { locale: Locale }) {
  const [featured, ...rest] = news;

  return (
    <section id="news" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={ui.newsEyebrow[locale]}
          title={ui.newsHeading[locale]}
          description={
            locale === "th"
              ? "ความเคลื่อนไหวขององค์กร ผลการดำเนินงาน และประกาศที่เกี่ยวข้องกับประชาชนโดยตรง"
              : "What the organization is doing, what it has delivered, and the notices that affect you directly."
          }
          action={{ label: ui.viewAllNews[locale], href: localeHref("/news", locale) }}
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10">
          {/* Stories */}
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <Link
                href={localeHref(featured.href, locale)}
                className="group grid overflow-hidden rounded-card border border-brand-100 bg-white transition-[box-shadow,border-color] duration-300 hover:border-brand-200 hover:shadow-lift sm:grid-cols-2"
              >
                <div className="relative aspect-16/10 overflow-hidden sm:aspect-auto sm:min-h-[15rem]">
                  <Image
                    src={featured.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 40vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-accent-600 px-3 py-1 text-xs font-medium text-white">
                    {featured.category[locale]}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-7">
                  <time dateTime={featured.date} className="flex items-center gap-2 text-xs text-ink-500">
                    <Icon name="calendar" size={14} className="text-brand-500" />
                    {formatDate(featured.date, locale)}
                  </time>
                  <h3 className="mt-2.5 text-xl leading-snug font-semibold text-brand-950 transition-colors group-hover:text-brand-700 sm:text-2xl">
                    {featured.title[locale]}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-500">
                    {featured.excerpt[locale]}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700">
                    {ui.readMore[locale]}
                    <Icon
                      name="arrowRight"
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>

            {rest.map((item, i) => {
              const short = formatDateShort(item.date, locale);
              return (
                <Reveal key={item.id} delay={(i % 2) * 90}>
                  <Link
                    href={localeHref(item.href, locale)}
                    className="group flex h-full flex-col overflow-hidden rounded-card border border-brand-100 bg-white transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                  >
                    <div className="relative aspect-16/10 overflow-hidden">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 92vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      {/* Date chip */}
                      <span className="absolute bottom-3 left-3 flex flex-col items-center rounded-xl bg-white/95 px-2.5 py-1.5 leading-none shadow-card backdrop-blur-sm">
                        <span className="text-base font-semibold text-brand-800">{short.day}</span>
                        <span className="mt-0.5 text-[0.625rem] tracking-wide text-ink-500 uppercase">
                          {short.month}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-medium text-brand-600">{item.category[locale]}</span>
                      <h3 className="mt-1.5 text-base leading-snug font-semibold text-brand-950 transition-colors group-hover:text-brand-700">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">{item.excerpt[locale]}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Notices */}
          <Reveal delay={120} className="lg:sticky lg:top-32 lg:self-start">
            <div className="overflow-hidden rounded-card border border-brand-100 bg-brand-50/50">
              <div className="flex items-center gap-2.5 border-b border-brand-100 bg-white px-5 py-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-600/10 text-accent-600">
                  <Icon name="megaphone" size={18} />
                </span>
                <h3 className="text-base font-semibold text-brand-950">{ui.announcementsHeading[locale]}</h3>
              </div>

              <ul className="divide-y divide-brand-100">
                {notices.map((notice) => (
                  <li key={notice.id}>
                    <Link href={localeHref(notice.href, locale)} className="group block px-5 py-4 transition-colors hover:bg-white">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={[
                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.6875rem] font-medium",
                            noticeTone[notice.kind],
                          ].join(" ")}
                        >
                          <Icon name={noticeIcon[notice.kind]} size={12} />
                          {noticeKindLabels[notice.kind][locale]}
                        </span>
                        {notice.isNew ? (
                          <span className="rounded-full bg-accent-600 px-2 py-0.5 text-[0.625rem] font-semibold tracking-wide text-white uppercase">
                            {ui.newLabel[locale]}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm leading-snug font-medium text-ink-900 transition-colors group-hover:text-brand-700">
                        {notice.title[locale]}
                      </p>
                      <time dateTime={notice.date} className="mt-1.5 block text-xs text-ink-500">
                        {formatDate(notice.date, locale)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="border-t border-brand-100 bg-white px-5 py-3.5">
                <Link
                  href={localeHref("/notices/general", locale)}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-brand-700"
                >
                  {ui.viewAllNotices[locale]}
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
