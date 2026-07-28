import { Icon } from "@/components/ui/Icon";
import { socials } from "@/lib/site";

type Props = {
  /** `bar` = compact utility strip, `solid` = footer chips. */
  variant?: "bar" | "solid";
  size?: number;
  className?: string;
};

export function SocialLinks({ variant = "bar", size = 16, className = "" }: Props) {
  const base =
    variant === "bar"
      ? "grid h-8 w-8 place-items-center rounded-full text-white/75 transition-colors duration-200 hover:text-white"
      : "grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white transition-colors duration-200";

  return (
    <ul className={["flex items-center gap-1.5", className].join(" ")}>
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className={[base, social.hover].join(" ")}
          >
            <Icon name={social.icon} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
