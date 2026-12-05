import type { MetadataRoute } from "next";
import { series } from "@/lib/content";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://masithabandara.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/series",
    "/resources",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  const seriesRoutes = series.map((item) => ({
    url: `${baseUrl}/series/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const lessonRoutes = series.flatMap((item) =>
    item.lessons.map((lesson) => ({
      url: `${baseUrl}/series/${item.slug}/${lesson.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  return [...staticRoutes, ...seriesRoutes, ...lessonRoutes];
}
