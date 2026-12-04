import type { MetadataRoute } from "next";
import { services } from "@/lib/content";

export const dynamic = "force-static";

const base = "https://mikprojects.com";

const paths = ["/", "/contact/", "/services/", ...services.map((service) => `/services/${service.slug}/`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const suffix = path === "/" ? "/" : path;
    const fr = `${base}/fr${suffix === "/" ? "/" : suffix}`;
    const en = `${base}/en${suffix === "/" ? "/" : suffix}`;
    const languages = { fr, en, "x-default": fr };
    return [
      { url: fr, alternates: { languages } },
      { url: en, alternates: { languages } },
    ];
  });
}
