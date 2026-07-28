import Link from "next/link";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Right-aligned "view all" affordance, hidden on small screens. */
  action?: { label: string; href: string };
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, description, action, align = "left", tone = "light" }: Props) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={[
        "mb-10 flex flex-col gap-6 sm:mb-14",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      ].join(" ")}
    >
      <Reveal className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <p
          className={[
            "flex items-center gap-2.5 text-sm font-medium tracking-[0.14em] uppercase",
            centered ? "justify-center" : "",
            dark ? "text-brand-200" : "text-brand-600",
          ].join(" ")}
        >
          <span className={["h-px w-8", dark ? "bg-gold-400" : "bg-accent-600"].join(" ")} aria-hidden="true" />
          {eyebrow}
        </p>

        <h2
          className={[
            "mt-3 text-2xl leading-snug font-semibold sm:text-3xl lg:text-[2.5rem]",
            dark ? "text-white" : "text-brand-950",
          ].join(" ")}
        >
          {title}
        </h2>

        {description ? (
          <p className={["mt-4 text-base sm:text-lg", dark ? "text-brand-100/80" : "text-ink-500"].join(" ")}>
            {description}
          </p>
        ) : null}
      </Reveal>

      {action ? (
        <Reveal delay={80} className="shrink-0">
          <Link
            href={action.href}
            className={[
              "group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
              dark
                ? "border-white/25 text-white hover:border-white hover:bg-white/10"
                : "border-brand-200 text-brand-700 hover:border-brand-600 hover:bg-brand-50",
            ].join(" ")}
          >
            {action.label}
            <Icon
              name="arrowRight"
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      ) : null}
    </div>
  );
}
