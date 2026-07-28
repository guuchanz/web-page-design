import type { Localized } from "./i18n";
import { navigation } from "./nav";

export type Crumb = { label: Localized; href: string };

/** Turn a title-case-able slug into something readable as a last resort. */
function humanize(slug: string): Localized {
  const text = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { th: text, en: text };
}

/**
 * Builds the breadcrumb trail for any locale-free path by looking it up in
 * the navigation tree, falling back to a humanised slug for pages that are
 * linked from body copy rather than the menu.
 */
export function resolveTrail(path: string): { trail: Crumb[]; title: Localized } {
  const trail: Crumb[] = [];

  const parent = navigation.find((item) => item.href !== "/" && path.startsWith(item.href));
  if (parent) {
    trail.push({ label: parent.label, href: parent.href });

    const child = parent.mega?.columns
      .flatMap((column) => column.links)
      .find((link) => link.href === path);

    if (child) trail.push({ label: child.label, href: child.href });
    else if (path !== parent.href) trail.push({ label: humanize(path.split("/").pop() ?? ""), href: path });
  } else {
    const segments = path.split("/").filter(Boolean);
    segments.forEach((segment, i) => {
      trail.push({ label: humanize(segment), href: "/" + segments.slice(0, i + 1).join("/") });
    });
  }

  return { trail, title: trail.at(-1)?.label ?? humanize(path) };
}
