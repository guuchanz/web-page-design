import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { resolveTrail } from "@/lib/breadcrumbs";
import { localeHref, isLocale, type Locale } from "@/lib/i18n";
import { navigation } from "@/lib/nav";

type Params = { params: Promise<{ lang: string; slug: string[] }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "th";
  const { title } = resolveTrail("/" + slug.join("/"));
  return { title: title[locale] };
}

/**
 * Placeholder for every inner page. It keeps the whole information
 * architecture clickable while individual pages are still being written —
 * replace this route with real pages as content lands.
 */
export default async function InnerPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const path = "/" + slug.join("/");
  const { trail, title } = resolveTrail(path);
  const parent = navigation.find((item) => item.href !== "/" && path.startsWith(item.href));
  const siblings = parent?.mega?.columns.flatMap((column) => column.links).filter((link) => link.href !== path) ?? [];

  return (
    <>
      {/* Page masthead */}
      <section className="relative isolate overflow-hidden bg-brand-900 py-12 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "url(/images/pattern.svg)", backgroundSize: "80px" }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl"
        />

        <div className="relative container-page">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-brand-100/70 sm:text-sm">
              <li>
                <Link href={localeHref("/", lang)} className="hover:text-white">
                  {lang === "th" ? "หน้าแรก" : "Home"}
                </Link>
              </li>
              {trail.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  <Icon name="chevronRight" size={13} className="text-brand-100/40" />
                  {i === trail.length - 1 ? (
                    <span aria-current="page" className="text-white">
                      {crumb.label[lang]}
                    </span>
                  ) : (
                    <Link href={localeHref(crumb.href, lang)} className="hover:text-white">
                      {crumb.label[lang]}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">{title[lang]}</h1>
          <span className="mt-5 block h-0.5 w-20 rounded-full bg-gold-400" aria-hidden="true" />
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <Reveal>
            <div className="rounded-card border border-dashed border-brand-200 bg-brand-50/50 p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-700 text-white">
                <Icon name="document" size={24} />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-brand-950">
                {lang === "th" ? "หน้านี้อยู่ระหว่างจัดทำเนื้อหา" : "This page is awaiting its content"}
              </h2>
              <p className="mt-3 max-w-prose leading-relaxed text-ink-500">
                {lang === "th"
                  ? "โครงสร้างเว็บไซต์ เมนู และรูปแบบการนำเสนอพร้อมใช้งานแล้ว ขั้นตอนถัดไปคือการเติมเนื้อหาจริงของแต่ละหน้า โดยใช้ส่วนประกอบเดียวกับที่ออกแบบไว้ในหน้าแรก"
                  : "The information architecture, navigation and visual system are in place. The next step is filling each page with real content, reusing the same components designed for the home page."}
              </p>

              <Link
                href={localeHref("/", lang)}
                className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-800"
              >
                <Icon name="chevronLeft" size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                {lang === "th" ? "กลับสู่หน้าแรก" : "Back to home"}
              </Link>
            </div>
          </Reveal>

          {siblings.length > 0 ? (
            <Reveal delay={100} as="aside" className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="text-sm font-semibold tracking-wide text-brand-950">
                {parent?.label[lang]}
              </h2>
              <ul className="mt-4 space-y-1">
                {siblings.slice(0, 8).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localeHref(link.href, lang)}
                      className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                    >
                      {link.label[lang]}
                      <Icon
                        name="chevronRight"
                        size={14}
                        className="shrink-0 text-brand-300 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
