/**
 * Local icon set — every glyph is hand-inlined SVG so the site never asks
 * the network for an icon font or a CDN sprite. Stroke icons share a
 * 24x24 box, 1.75 stroke; brand marks are filled paths.
 */
import type { SVGProps } from "react";

const stroke = (d: React.ReactNode) => ({ kind: "stroke" as const, body: d });
const solid = (d: React.ReactNode) => ({ kind: "solid" as const, body: d });

const icons = {
  /* ---- UI ---- */
  chevronDown: stroke(<path d="m6 9 6 6 6-6" />),
  chevronRight: stroke(<path d="m9 6 6 6-6 6" />),
  chevronLeft: stroke(<path d="m15 6-6 6 6 6" />),
  arrowRight: stroke(<path d="M4 12h15m0 0-6-6m6 6-6 6" />),
  arrowUp: stroke(<path d="M12 20V5m0 0-6 6m6-6 6 6" />),
  menu: stroke(<path d="M4 7h16M4 12h16M4 17h16" />),
  close: stroke(<path d="M6 6l12 12M18 6L6 18" />),
  search: stroke(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>,
  ),
  play: solid(<path d="M8 5.5v13l11-6.5-11-6.5Z" />),
  pause: solid(<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />),
  check: stroke(<path d="m5 13 4.5 4.5L19 7" />),
  external: stroke(<path d="M14 5h5v5M19 5l-8 8M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />),
  plus: stroke(<path d="M12 5v14M5 12h14" />),
  minus: stroke(<path d="M5 12h14" />),

  /* ---- Contact ---- */
  phone: stroke(
    <path d="M5 4h3.2l1.6 4-2 1.4a12.5 12.5 0 0 0 5.8 5.8l1.4-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.6A15.6 15.6 0 0 1 3.4 5.7 1.6 1.6 0 0 1 5 4Z" />,
  ),
  mail: stroke(
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>,
  ),
  mapPin: stroke(
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>,
  ),
  clock: stroke(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>,
  ),
  globe: stroke(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" />
    </>,
  ),

  /* ---- Sections ---- */
  users: stroke(
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 6.2a3.2 3.2 0 0 1 0 6.1M17.2 14.9c2 .6 3.3 2.3 3.3 4.6" />
    </>,
  ),
  leaf: stroke(<path d="M20 4C9.5 4 4 8.5 4 15a5 5 0 0 0 5 5c6.5 0 11-5.5 11-16ZM5.5 20.5 13 13" />),
  graduation: stroke(
    <>
      <path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
      <path d="M6.5 11v4.6c0 1.6 2.5 2.9 5.5 2.9s5.5-1.3 5.5-2.9V11M20.5 9v5" />
    </>,
  ),
  heart: stroke(
    <path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" />,
  ),
  shield: stroke(
    <>
      <path d="M12 3.5 19 6v6c0 4.2-3 7.2-7 8.5-4-1.3-7-4.3-7-8.5V6l7-2.5Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>,
  ),
  document: stroke(
    <>
      <path d="M13.5 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8.5l-5-5Z" />
      <path d="M13.5 3.5v5h5M8.5 13h7M8.5 16.5h5" />
    </>,
  ),
  calendar: stroke(
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
    </>,
  ),
  download: stroke(<path d="M12 4v11m0 0 4-4m-4 4-4-4M4.5 19.5h15" />),
  megaphone: stroke(
    <>
      <path d="M4 10.5v3a2 2 0 0 0 2 2h2l8 4.5V4L8 8.5H6a2 2 0 0 0-2 2Z" />
      <path d="M19 9.5a3.5 3.5 0 0 1 0 5" />
    </>,
  ),
  briefcase: stroke(
    <>
      <rect x="3.5" y="7.5" width="17" height="13" rx="2" />
      <path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 13h17" />
    </>,
  ),
  building: stroke(
    <>
      <path d="M4 20.5h16M6 20.5V5.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v15M14 10h3.5a1 1 0 0 1 1 1v9.5" />
      <path d="M9 8h2M9 11.5h2M9 15h2" />
    </>,
  ),
  sparkle: stroke(<path d="M12 3.5 13.9 9l5.6 2-5.6 2-1.9 5.5L10.1 13 4.5 11l5.6-2L12 3.5Z" />),
  quote: solid(
    <path d="M9.4 6C6.6 7.4 5 9.9 5 13v5h6v-6H8.2c0-1.9.8-3.3 2.4-4.2L9.4 6Zm9 0c-2.8 1.4-4.4 3.9-4.4 7v5h6v-6h-2.8c0-1.9.8-3.3 2.4-4.2L18.4 6Z" />,
  ),

  /* ---- Social (brand marks) ---- */
  facebook: solid(
    <path d="M14 8.5V6.9c0-.8.2-1.2 1.4-1.2H17V3h-2.6c-2.9 0-3.9 1.4-3.9 3.7v1.8H8.5V11H10.5v8H14v-8h2.4l.3-2.5H14Z" />,
  ),
  x: solid(
    <path d="M17.2 3h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-5.9-5.2 5.9H2.8l6.7-7.7L2.4 3h5.9l4.1 5.4L17.2 3Zm-1 15.2h1.6L7.9 4.7H6.2l10 13.5Z" />,
  ),
  instagram: solid(
    <path d="M12 4.6c2.4 0 2.7 0 3.6.05 2.5.1 3.6 1.3 3.7 3.7.05.9.05 1.2.05 3.6s0 2.7-.05 3.6c-.1 2.4-1.2 3.6-3.7 3.7-.9.05-1.2.05-3.6.05s-2.7 0-3.6-.05c-2.5-.1-3.6-1.3-3.7-3.7C4.6 14.7 4.6 14.4 4.6 12s0-2.7.05-3.6c.1-2.4 1.2-3.6 3.7-3.7C9.3 4.6 9.6 4.6 12 4.6Zm0 4a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Zm3.6-5.7a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6Z" />,
  ),
  youtube: solid(
    <path d="M21.3 8.1a2.5 2.5 0 0 0-1.7-1.8C18 5.9 12 5.9 12 5.9s-6 0-7.6.4A2.5 2.5 0 0 0 2.7 8.1 26 26 0 0 0 2.3 12c0 1.3.1 2.6.4 3.9a2.5 2.5 0 0 0 1.7 1.8c1.6.4 7.6.4 7.6.4s6 0 7.6-.4a2.5 2.5 0 0 0 1.7-1.8c.3-1.3.4-2.6.4-3.9s-.1-2.6-.4-3.9ZM10.1 14.9V9.1l5 2.9-5 2.9Z" />,
  ),
  line: solid(
    <path d="M12 3.2c-5 0-9 3.2-9 7.2 0 3.6 3.2 6.6 7.5 7.1.3.06.7.2.8.5.1.2.06.6.03.9l-.13.8c-.04.24-.19.94.82.51 1-.42 5.45-3.2 7.44-5.5 1.37-1.5 2.04-3 2.04-4.3 0-4-4-7.2-9-7.2ZM8.3 13.1H6.5a.4.4 0 0 1-.4-.4V9.4a.4.4 0 1 1 .8 0v2.9h1.4a.4.4 0 1 1 0 .8Zm2.1-.4a.4.4 0 0 1-.8 0V9.4a.4.4 0 1 1 .8 0v3.3Zm3.9 0a.4.4 0 0 1-.7.24l-1.7-2.3v2.06a.4.4 0 0 1-.8 0V9.4a.4.4 0 0 1 .72-.24l1.7 2.3V9.4a.4.4 0 1 1 .8 0v3.3Zm2.9-2.05a.4.4 0 1 1 0 .8h-1.4v.85h1.4a.4.4 0 1 1 0 .8h-1.8a.4.4 0 0 1-.4-.4V9.4a.4.4 0 0 1 .4-.4h1.8a.4.4 0 1 1 0 .8h-1.4v.85h1.4Z" />,
  ),
} as const;

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  /** Rendered size in px. Defaults to 24 (1.5rem). */
  size?: number;
  /** Accessible label; omit for purely decorative icons. */
  title?: string;
};

export function Icon({ name, size = 24, title, ...rest }: IconProps) {
  const icon = icons[name];
  const isSolid = icon.kind === "solid";

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={isSolid ? "currentColor" : "none"}
      stroke={isSolid ? "none" : "currentColor"}
      strokeWidth={isSolid ? undefined : 1.75}
      strokeLinecap={isSolid ? undefined : "round"}
      strokeLinejoin={isSolid ? undefined : "round"}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {icon.body}
    </svg>
  );
}
