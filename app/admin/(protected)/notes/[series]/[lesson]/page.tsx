import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "@/components/icons";
import { NoteEditor } from "@/components/admin/note-editor";
import { getLesson, getSeries } from "@/lib/content";
import { getLessonNotes } from "@/lib/notes-server";
import { syncSeriesLessons } from "@/lib/youtube";

type Props = {
  params: Promise<{ series: string; lesson: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series, lesson } = await params;
  const data = getLesson(series, lesson);

  return {
    title: data ? `Notes · ${data.lesson.title}` : "Notes",
  };
}

export default async function AdminNoteEditorPage({ params }: Props) {
  const { series: seriesSlug, lesson: lessonSlug } = await params;
  const baseSeries = getSeries(seriesSlug);
  if (!baseSeries) notFound();

  const syncedSeries = await syncSeriesLessons(baseSeries);
  const syncedLesson = syncedSeries.lessons.find((l) => l.slug === lessonSlug);
  if (!syncedLesson) notFound();

  const data = { series: syncedSeries, lesson: syncedLesson };

  const lessonKey = `${data.series.slug}/${data.lesson.slug}`;
  const notes = await getLessonNotes(lessonKey);

  return (
    <div>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
      >
        <Link href="/admin" className="transition-colors hover:text-ink">
          Admin
        </Link>
        <span aria-hidden="true">/</span>
        <span>{data.series.title}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink/70">Lesson {data.lesson.number}</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <p className="eyebrow">
            <span className="tick" />
            Lesson notes
          </p>
          <h1 className="mt-3 text-[clamp(1.9rem,1.5rem+2vw,3rem)] leading-[1.02] tracking-[-0.03em]">
            {data.lesson.title}
          </h1>
          <p className="mt-2 text-[13.5px] text-muted">
            {data.series.title} · {data.lesson.duration} · Sinhala + English
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/series/${data.series.slug}/${data.lesson.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[12.5px] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Public lesson
            <ArrowUpRight className="h-3 w-3" />
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[12.5px] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All lessons
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <NoteEditor
          seriesSlug={data.series.slug}
          lessonSlug={data.lesson.slug}
          lessonTitle={data.lesson.title}
          initialBlocks={notes.blocks}
          initialUpdatedAt={notes.updatedAt}
        />
      </div>
    </div>
  );
}
