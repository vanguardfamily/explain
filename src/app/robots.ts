import type { MetadataRoute } from "next";

/* Сайт только для клиентов по ссылке — поисковикам индексировать нельзя. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
