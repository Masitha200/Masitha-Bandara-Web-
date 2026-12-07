import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Play,
  YouTube,
} from "@/components/icons";
import { CodeBlock } from "@/components/code-block";
import { LessonComplete } from "@/components/lesson-list";
import { LessonNotes } from "@/components/lesson-notes";
import { LessonTabs } from "@/components/lesson-tabs";
import { ReadingProgress } from "@/components/reading-progress";
import { getLessonNotes } from "@/lib/notes-server";
import { getLesson, getSeries, series, site } from "@/lib/content";
import { syncSeriesLessons } from "@/lib/youtube";

type Props = PageProps<"/series/[slug]/[lesson]">;

export const instant = false;

export function generateStaticParams() {
  return series.flatMap((item) =>
    item.lessons.map((lesson) => ({
      slug: item.slug,
      lesson: lesson.slug,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lesson: lessonSlug } = await params;
  const data = getLesson(slug, lessonSlug);

  if (!data) {
    return { title: "Lesson not found" };
  }

  return {
    title: `${data.lesson.title} — ${data.series.title}`,
    description: data.lesson.summary,
    alternates: {
      canonical: `/series/${data.series.slug}/${data.lesson.slug}`,
    },
    openGraph: {
      title: data.lesson.title,
      description: data.lesson.summary,
      type: "article",
    },
  };
}

export default async function LessonPage({ params }: Props) {
  const { slug, lesson: lessonSlug } = await params;
  const baseSeries = getSeries(slug);
  if (!baseSeries) notFound();

  const parent = await syncSeriesLessons(baseSeries);
  const lessonIndex = parent.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lessonIndex === -1) notFound();

  const lesson = parent.lessons[lessonIndex];
  const prev = parent.lessons[lessonIndex - 1];
  const next = parent.lessons[lessonIndex + 1];
  const number = String(lesson.number).padStart(2, "0");
  const notes = await getLessonNotes(`${parent.slug}/${lesson.slug}`);
  const baseUrl = "https://masithabandara.vercel.app";
  const pageUrl = `${baseUrl}/series/${parent.slug}/${lesson.slug}`;
  const videoSchema = lesson.videoId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: lesson.title,
        description: lesson.summary,
        thumbnailUrl: `https://i.ytimg.com/vi/${lesson.videoId}/hqdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${lesson.videoId}`,
        uploadDate: lesson.published,
        publisher: {
          "@type": "Person",
          name: site.name,
          url: baseUrl,
        },
      }
    : null;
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
        name: parent.title,
        item: `${baseUrl}/series/${parent.slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: lesson.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            videoSchema ? [videoSchema, breadcrumbSchema] : [breadcrumbSchema],
          ),
        }}
      />
      <ReadingProgress />
      <article className="shell pt-8 md:pt-10">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
      >
        <Link href="/series" className="transition-colors hover:text-ink">
          Series
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/series/${parent.slug}`}
          className="transition-colors hover:text-ink"
        >
          {parent.title}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink/70">Lesson {number}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_17.5rem] lg:gap-14">
        <div className="min-w-0">
          <p className="eyebrow">
            <span className="tick" />
            Lesson {number} · {lesson.duration} · {parent.category}
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,1.5rem+2.4vw,3.3rem)] leading-[1.02] tracking-[-0.03em]">
            {lesson.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
            {lesson.summary}
          </p>

          {/* Video */}
          {lesson.videoId ? (
            <div className="mt-9 overflow-hidden rounded-2xl border border-line">
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
          ) : (
            <a
              href={site.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="art grain group mt-9 block overflow-hidden rounded-2xl border border-line"
              data-accent={parent.accent}
              aria-label={`Watch "${lesson.title}" on YouTube`}
            >
              <div className="relative z-10 flex aspect-video flex-col justify-between p-5 md:p-7">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">
                  <span>
                    Episode {number} · {lesson.duration}
                  </span>
                  <span>{parent.level}</span>
                </div>

                <div className="flex flex-col items-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-paper/85 text-ink shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    <Play className="ml-1 h-6 w-6" />
                  </span>
                  <span className="mt-4 font-display text-[clamp(1.4rem,1.2rem+1vw,2rem)] text-ink">
                    Watch on YouTube
                  </span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55">
                    Opens in a new tab
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/55">
                  <YouTube className="h-3.5 w-3.5" />
                  {site.youtubeHandle}
                </div>
              </div>
            </a>
          )}

          <LessonTabs
            noteCount={notes.blocks.length}
            overview={
              <div className="mt-9 grid gap-10 md:grid-cols-[1fr_15rem]">
                <div>
                  <h2 className="text-[1.6rem] leading-tight">In this lesson</h2>
                  <ul className="mt-4 space-y-3.5">
                    {lesson.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-sage/40 bg-sage/10 text-sage">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-ink/85">
                          {takeaway}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {lesson.code ? (
                    <div className="mt-10">
                      <div className="mb-3 flex items-end justify-between gap-4">
                        <h2 className="text-[1.5rem] leading-tight">
                          Code from this lesson
                        </h2>
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                          {lesson.code.language}
                        </span>
                      </div>
                      <CodeBlock
                        code={lesson.code.body}
                        language={lesson.code.language}
                        label={lesson.code.label}
                      />
                    </div>
                  ) : null}
                </div>

                <aside className="h-fit space-y-4">
                  <div className="card p-5">
                    <p className="eyebrow">
                      <span className="tick" />
                      Lesson status
                    </p>
                    <div className="mt-4">
                      <LessonComplete
                        seriesSlug={parent.slug}
                        lessonSlug={lesson.slug}
                      />
                    </div>
                    <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
                      Progress is saved in this browser only. No account, no
                      tracking.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-line bg-paper-deep/50 p-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      In this series
                    </p>
                    <p className="mt-2 text-[14px] font-medium leading-snug">
                      {parent.title}
                    </p>
                    <p className="mt-1 text-[12px] text-muted">
                      {parent.lessons.length} lessons · {parent.level}
                    </p>
                    <Link
                      href={`/series/${parent.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-rust"
                    >
                      View curriculum
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </aside>
              </div>
            }
            notes={<LessonNotes blocks={notes.blocks} />}
          />

          {/* Prev / next */}
          <nav className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/series/${parent.slug}/${prev.slug}`}
                className="card card-hover group flex items-center gap-4 p-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink">
                  <ArrowLeft className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Previous
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] font-medium">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : (
              <Link
                href={`/series/${parent.slug}`}
                className="card card-hover group flex items-center gap-4 p-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink">
                  <ArrowLeft className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Back to
                  </span>
                  <span className="mt-0.5 block text-[13.5px] font-medium">
                    Series overview
                  </span>
                </span>
              </Link>
            )}

            {next ? (
              <Link
                href={`/series/${parent.slug}/${next.slug}`}
                className="card card-hover group flex items-center justify-between gap-4 p-4 sm:text-right"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Next lesson
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] font-medium">
                    {next.title}
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink sm:order-last">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ) : (
              <Link
                href="/series"
                className="card card-hover group flex items-center justify-between gap-4 p-4 sm:text-right"
              >
                <span>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Series complete
                  </span>
                  <span className="mt-0.5 block text-[13.5px] font-medium">
                    Find your next series
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            )}
          </nav>
        </div>

        {/* Sidebar: series outline */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <p className="eyebrow">
              <span className="tick" />
              Series outline
            </p>
            <ol className="mt-4 space-y-0.5 border-l border-line pl-4">
              {parent.lessons.map((entry) => {
                const current = entry.slug === lesson.slug;
                return (
                  <li key={entry.slug}>
                    <Link
                      href={`/series/${parent.slug}/${entry.slug}`}
                      aria-current={current ? "page" : undefined}
                      className={`flex items-baseline gap-2 rounded-md py-1.5 text-[12.5px] leading-snug transition-colors ${
                        current
                          ? "font-medium text-rust"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="font-mono text-[9.5px]">
                        {String(entry.number).padStart(2, "0")}
                      </span>
                      <span>{entry.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="mt-6 border-t border-line pt-4">
              <a
                href={site.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink transition-colors hover:text-rust"
              >
                <YouTube className="h-4 w-4" />
                Open the channel
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </article>
    </>
  );
}
