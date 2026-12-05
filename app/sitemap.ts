import type { MetadataRoute } from "next";
import { series } from "@/lib/content";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://masithabandara.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/series",
    "/resources",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  const seriesRoutes = series.map((item) => {
    const publishedDates = item.lessons
      .map((lesson) => lesson.published)
      .filter((value): value is string => Boolean(value))
      .map((value) => new Date(value))
      .filter((value) => !Number.isNaN(value.getTime()));
    const lastModified =
      publishedDates.length > 0
        ? new Date(Math.max(...publishedDates.map((value) => value.getTime())))
        : undefined;

    return {
      url: `${baseUrl}/series/${item.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });

  const lessonRoutes = series.flatMap((item) =>
    item.lessons.map((lesson) => {
      const published = lesson.published
        ? new Date(lesson.published)
        : undefined;
      const lastModified =
        published && !Number.isNaN(published.getTime()) ? published : undefined;

      return {
        url: `${baseUrl}/series/${item.slug}/${lesson.slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      };
    }),
  );

  return [...staticRoutes, ...seriesRoutes, ...lessonRoutes];
}
