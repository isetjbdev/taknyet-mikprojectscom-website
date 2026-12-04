import type { Metadata } from "next";
import type { Locale } from "@/lib/content";

function localizedPath(locale: Locale, path: string) {
  const suffix = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return suffix === "/" ? `/${locale}/` : `/${locale}${suffix}`;
}

export function pageSeo(locale: Locale, path: string): Metadata {
  const canonical = localizedPath(locale, path);
  const fr = localizedPath("fr", path);
  const en = localizedPath("en", path);
  const imageAlt =
    locale === "fr" ? "Port et conteneurs près de Tunis" : "Port and containers near Tunis";

  return {
    alternates: {
      canonical,
      languages: {
        fr,
        en,
        "x-default": fr,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "MIK Projects",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
      images: [{ url: "/images/hero-port.jpg", width: 1600, height: 900, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/images/hero-port.jpg"],
    },
    robots: { index: true, follow: true },
  };
}
