import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { localeHref, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function CallToAction({ locale }: { locale: Locale }) {
  return (
    <section className="bg-brand-50/60 py-16 sm:py-20">
      <div className="container-page">
        <Reveal className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 px-6 py-12 text-white shadow-lift sm:px-12 sm:py-14">
          <span
            aria-hidden="true"
            className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-28 -left-10 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl"
          />

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide">
                <Icon name="sparkle" size={13} className="text-gold-400" />
                {locale === "th" ? "ร่วมงานกับเรา" : "Work with us"}
              </p>
              <h2 className="mt-4 text-2xl leading-snug font-semibold sm:text-3xl">
                {locale === "th"
                  ? "มีโครงการที่อยากผลักดันในชุมชนของคุณใช่ไหม"
                  : "Have a project you want to get off the ground?"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-100/80 sm:text-base">
                {locale === "th"
                  ? "ทีมงานประจำภูมิภาคพร้อมให้คำปรึกษาตั้งแต่การเขียนข้อเสนอโครงการ จนถึงการติดตามผล โดยไม่มีค่าใช้จ่าย"
                  : "Our regional teams will help you from writing the proposal through to reporting results — at no cost."}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <Link
                href={localeHref("/contact", locale)}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 transition-colors duration-200 hover:bg-gold-400 sm:text-base"
              >
                {locale === "th" ? "ติดต่อทีมงาน" : "Contact our team"}
                <Icon name="arrowRight" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-medium transition-colors duration-200 hover:bg-white/10 sm:text-base"
              >
                <Icon name="phone" size={18} />
                {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
