import type { IconName } from "@/components/ui/Icon";
import type { Localized } from "./i18n";

/**
 * Single source of truth for the organisation's identity. Rebranding the
 * site should mean editing this file and `/public/images`, nothing else.
 */
export const site = {
  name: {
    th: "องค์การพัฒนาชุมชนแห่งประเทศไทย",
    en: "Community Development Organization of Thailand",
  } satisfies Localized,
  shortName: { th: "อพช.", en: "CDO" } satisfies Localized,
  tagline: {
    th: "ร่วมสร้างชุมชนเข้มแข็ง เพื่อคุณภาพชีวิตที่ยั่งยืน",
    en: "Building stronger communities for a sustainable quality of life",
  } satisfies Localized,
  address: {
    th: "เลขที่ 199 อาคารอำนวยการ ถนนพหลโยธิน แขวงจตุจักร เขตจตุจักร กรุงเทพมหานคร 10900",
    en: "199 Administration Building, Phahonyothin Rd., Chatuchak, Bangkok 10900, Thailand",
  } satisfies Localized,
  phone: "0 2141 6789",
  fax: "0 2141 6700",
  email: "contact@cdo.go.th",
  hours: {
    th: "จันทร์ – ศุกร์ เวลา 08.30 – 16.30 น. (เว้นวันหยุดราชการ)",
    en: "Mon – Fri, 08:30 – 16:30 (closed on public holidays)",
  } satisfies Localized,
} as const;

export type SocialLink = {
  name: string;
  href: string;
  icon: IconName;
  /** Brand colour used on hover, kept as a literal so Tailwind can't purge it. */
  hover: string;
};

export const socials: SocialLink[] = [
  { name: "Facebook", href: "https://facebook.com/", icon: "facebook", hover: "hover:bg-[#1877F2]" },
  { name: "LINE", href: "https://line.me/", icon: "line", hover: "hover:bg-[#06C755]" },
  { name: "YouTube", href: "https://youtube.com/", icon: "youtube", hover: "hover:bg-[#FF0000]" },
  { name: "Instagram", href: "https://instagram.com/", icon: "instagram", hover: "hover:bg-[#C13584]" },
  { name: "X", href: "https://x.com/", icon: "x", hover: "hover:bg-[#000000]" },
];
