import type { MetadataRoute } from "next";

import { env } from "@/env";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/posts"];
  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${env.NEXT_PUBLIC_SITE_URL}${locale === routing.defaultLocale ? "" : `/${locale}`}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((item) => [
            item,
            `${env.NEXT_PUBLIC_SITE_URL}${item === routing.defaultLocale ? "" : `/${item}`}${path}`,
          ])
        ),
      },
    }))
  );
}
