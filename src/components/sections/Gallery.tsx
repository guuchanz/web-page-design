import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery, partners } from "@/lib/data";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";

export function Gallery({ locale }: { locale: Locale }) {
  return (
    <>
      <section id="gallery" className="relative overflow-hidden bg-brand-950 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(/images/pattern.svg)", backgroundSize: "90px" }}
        />

        <div className="relative container-page">
          <SectionHeading
            tone="dark"
            eyebrow={ui.galleryEyebrow[locale]}
            title={ui.galleryHeading[locale]}
            description={
              locale === "th"
                ? "บันทึกการทำงานร่วมกับชุมชนทั่วประเทศ ตลอดปีที่ผ่านมา"
                : "A year of work alongside communities, from north to south."
            }
            action={{ label: ui.viewGallery[locale], href: localeHref("/news/photos", locale) }}
          />

          {/* Masonry-ish grid: a few tiles claim extra rows or columns */}
          {/* `dense` lets the small tiles backfill the holes the wide/tall
              tiles leave behind, so the mosaic stays solid at every width. */}
          <ul className="grid auto-rows-[10rem] grid-flow-row-dense grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {gallery.map((item, i) => (
              <Reveal
                as="li"
                key={item.id}
                delay={(i % 4) * 70}
                className={[
                  item.span === "wide" ? "col-span-2" : "",
                  item.span === "tall" ? "row-span-2" : "",
                ].join(" ")}
              >
                <Link
                  href={localeHref("/news/photos", locale)}
                  className="group relative block h-full w-full overflow-hidden rounded-xl"
                >
                  <Image
                    src={item.image}
                    alt={item.caption[locale]}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95" />

                  <span className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-3.5">
                    <span className="translate-y-1 text-xs leading-snug font-medium text-white opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[0.8125rem]">
                      {item.caption[locale]}
                    </span>
                  </span>

                  <span className="absolute top-3 right-3 grid h-8 w-8 scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-[transform,opacity] duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Icon name="plus" size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners — a seamless CSS marquee, duplicated once for the loop */}
      <section aria-labelledby="partners-heading" className="border-b border-brand-100 bg-white py-12 sm:py-16">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.16em] text-brand-600 uppercase">
              {ui.partnersEyebrow[locale]}
            </p>
            <h2 id="partners-heading" className="mt-2 text-lg font-semibold text-brand-950 sm:text-xl">
              {ui.partnersHeading[locale]}
            </h2>
          </div>
        </div>

        <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused] sm:gap-16 sm:pr-16">
            {[...partners, ...partners].map((partner, i) => (
              <li key={`${partner.name}-${i}`} aria-hidden={i >= partners.length}>
                <Image
                  src={partner.logo}
                  alt={i < partners.length ? partner.name : ""}
                  width={160}
                  height={48}
                  className="h-10 w-auto text-ink-500 opacity-45 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0 sm:h-12"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
