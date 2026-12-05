import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, YouTube } from "@/components/icons";
import { LessonList } from "@/components/lesson-list";
import { SeriesArt } from "@/components/series-art";
import { SeriesCard } from "@/components/series-card";
import { getSeries, series, site } from "@/lib/content";
import { totalDurationLabel } from "@/lib/format";
import { syncSeriesLessons } from "@/lib/youtube";

type Props = PageProps<"/series/[slug]">;

export const instant = false;

const statusStyles: Record<string, string> = {
  Completed: "bg-sage",
  Ongoing: "bg-rust",
  Upcoming: "bg-gold",
};

export function generateStaticParams() {
  return series.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getSeries(slug);

  if (!item) {
    return { title: "Series not found" };
  }

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/series/${item.slug}` },
    openGraph: {
      title: item.title,
      description: item.description,
      type: "article",
    },
  };
}

export default async function SeriesDetailPage({ params }: Props) {
  const { slug } = await params;
  const baseItem = getSeries(slug);

  if (!baseItem) notFound();

  const item = await syncSeriesLessons(baseItem);

  const index = series.findIndex((entry) => entry.slug === item.slug);
  const related = series.filter((entry) => entry.slug !== item.slug).slice(0, 3);
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://masithabandara.vercel.app";
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: item.title,
    description: item.description,
    provider: {
      "@type": "Person",
      name: site.name,
      url: baseUrl,
    },
    educationalLevel: item.level,
    inLanguage: ["en", "si"],
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Series",
        item: `${baseUrl}/series`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: item.title,
        item: `${baseUrl}/series/${item.slug}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([courseSchema, breadcrumbSchema]),
        }}
      />
      <section className="shell pt-8 md:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
        >
          <Link href="/series" className="transition-colors hover:text-ink">
            Series
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink/70">{item.category}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill">{item.level}</span>
              <span className="pill">{item.category}</span>
              <span className="pill">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    statusStyles[item.status] ?? "bg-rust"
                  }`}
                />
                {item.status}
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(2.3rem,1.8rem+3vw,4.1rem)] leading-[0.98] tracking-[-0.03em]">
              {item.title}
            </h1>

            <p className="mt-4 font-display text-[clamp(1.1rem,1rem+0.5vw,1.4rem)] text-muted">
              {item.sinhala}
            </p>

            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted">
              {item.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/series/${item.slug}/${item.lessons[0].slug}`}
                className="btn btn-primary"
              >
                Start lesson 01
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={site.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <YouTube className="h-4 w-4" />
                Watch on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
              {item.lessons.length} lessons ·{" "}
              {totalDurationLabel(item.lessons.map((lesson) => lesson.duration))}{" "}
              · Sinhala + English
            </p>
          </div>

          <SeriesArt
            series={item}
            index={index}
            className="aspect-[4/3] rounded-[1.75rem] border border-line shadow-[var(--shadow-soft)]"
          />
        </div>
      </section>

      <section className="shell mt-16 grid gap-12 pb-20 lg:grid-cols-[1fr_19rem] lg:gap-14">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <h2 className="text-[clamp(1.7rem,1.4rem+1vw,2.2rem)] leading-none">
              Curriculum
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Lesson by lesson
            </span>
          </div>

          <LessonList seriesSlug={item.slug} lessons={item.lessons} />

          <div className="mt-12 rounded-2xl border border-line bg-surface p-6">
            <p className="eyebrow">
              <span className="tick" />
              How to get the most out of this
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                "Watch with the editor open — type the code, do not copy it.",
                "Pause at each checkpoint and try the next step alone.",
                "Finish the project before starting the next series.",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="card p-5">
            <p className="eyebrow">
              <span className="tick" />
              Series details
            </p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {[
                ["Level", item.level],
                ["Lessons", `${item.lessons.length}`],
                [
                  "Runtime",
                  totalDurationLabel(item.lessons.map((lesson) => lesson.duration)),
                ],
                ["Language", "Sinhala + English"],
                ["Status", item.status],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card bg-paper-deep/60 p-5">
            <h3 className="text-[1.2rem] leading-tight">Code & notes</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Starter files and reference sheets used across the series live in
              the resources library.
            </p>
            <Link href="/resources" className="btn btn-outline btn-sm mt-4">
              Open resources
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </section>

      {related.length > 0 ? (
        <section className="shell pb-20">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
            <h2 className="text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-none">
              Keep <span className="text-rust">going.</span>
            </h2>
            <Link
              href="/series"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              All series →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <SeriesCard
                key={entry.slug}
                series={entry}
                index={series.indexOf(entry)}
              />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
