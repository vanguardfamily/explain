import type { MetadataRoute } from "next";
import { EXAMS, SITE } from "@/lib/site";

const contentUpdated = {
  home: new Date("2026-11-03"),
  about: new Date("2026-09-20"),
  exams: new Date("2026-11-03"),
  examDetail: new Date("2026-11-03"),
} as const;

function entry(
  path: string,
  lastModified: Date,
  changeFrequency: "weekly" | "monthly",
  priority: number,
): MetadataRoute.Sitemap[number] {
  const ru = `${SITE.url}${path === "/" ? "" : path}`;
  const kk = `${SITE.url}${path === "/" ? "/kk" : `/kk${path}`}`;
  return {
    url: ru,
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: { ru, kk, "x-default": ru },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", contentUpdated.home, "weekly", 1),
    entry("/about", contentUpdated.about, "monthly", 0.7),
    entry("/exams", contentUpdated.exams, "weekly", 0.9),
    ...EXAMS.map((e) =>
      entry(`/exams/${e.slug}`, contentUpdated.examDetail, "monthly", 0.8),
    ),
  ];
}
