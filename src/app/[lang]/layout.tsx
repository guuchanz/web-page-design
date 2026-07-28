import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { BackToTop } from "@/components/site/BackToTop";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0b1440",
  colorScheme: "light",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "th";

  return {
    title: {
      default: `${site.name[locale]} | ${site.shortName[locale]}`,
      template: `%s | ${site.shortName[locale]}`,
    },
    description: site.tagline[locale],
    /* Self-hosted fonts and local artwork only — nothing to preconnect to. */
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}`])),
    },
    openGraph: {
      title: site.name[locale],
      description: site.tagline[locale],
      locale: locale === "th" ? "th_TH" : "en_US",
      type: "website",
    },
    icons: { icon: "/images/logo.svg" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang}>
      <head>
        {/* The two subsets used above the fold; the rest load on demand. */}
        <link rel="preload" href="/fonts/prompt-400-thai.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/prompt-600-thai.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/prompt-400-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/prompt-600-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh bg-white antialiased">
        <Header locale={lang} />
        <main id="main">{children}</main>
        <Footer locale={lang} />
        <BackToTop locale={lang} />
      </body>
    </html>
  );
}
