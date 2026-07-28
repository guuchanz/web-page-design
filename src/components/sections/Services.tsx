import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";
import { ui } from "@/lib/dictionary";
import { localeHref, type Locale } from "@/lib/i18n";

export function Services({ locale }: { locale: Locale }) {
  return (
    <section id="services" className="relative bg-brand-50/60 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={ui.servicesEyebrow[locale]}
          title={
            locale === "th"
              ? "บริการและการสนับสนุนที่ชุมชนใช้ได้จริง"
              : "Support that communities can actually use"
          }
          description={
            locale === "th"
              ? "ตั้งแต่เงินทุนตั้งต้น การอบรม ไปจนถึงข้อมูลเปิดที่นำไปต่อยอดได้ ทุกบริการออกแบบให้เข้าถึงง่ายทั้งออนไลน์และในพื้นที่"
              : "From seed funding and training to open data you can build on — every service is designed to be reachable online and on the ground."
          }
          action={{ label: ui.viewAll[locale], href: localeHref("/services", locale) }}
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.href} delay={(i % 3) * 90}>
              <Link
                href={localeHref(service.href, locale)}
                className="group relative flex h-full flex-col overflow-hidden rounded-card border border-brand-100 bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-7"
              >
                {/* Accent wash that grows on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-brand-100/70 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150"
                />

                <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-brand-700 text-white shadow-card transition-colors duration-300 group-hover:bg-brand-800">
                  <Icon name={service.icon} size={24} />
                </span>

                <h3 className="relative mt-5 text-lg leading-snug font-semibold text-brand-950">
                  {service.title[locale]}
                </h3>
                <p className="relative mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-ink-500">
                  {service.body[locale]}
                </p>

                <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700">
                  {ui.readMore[locale]}
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
