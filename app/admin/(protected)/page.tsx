import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Plus } from "@/components/icons";
import { getLessonNoteSummaries } from "@/lib/notes-server";
import { getAllSyncedSeries } from "@/lib/youtube";

export const instant = false;

export const metadata: Metadata = { title: "Notes" };

export default async function AdminNotesPage() {
  const syncedSeries = await getAllSyncedSeries();
  const syncedTotalLessons = syncedSeries.reduce(
    (sum, item) => sum + item.lessons.length,
    0,
  );
  const summaries = await getLessonNoteSummaries();
  const lessonsWithNotes = Object.values(summaries).filter(
    (count) => count > 0,
  ).length;
  const totalBlocks = Object.values(summaries).reduce(
    (sum, count) => sum + count,
    0,
  );

  return (
    <div>
      <p className="eyebrow">
        <span className="tick" />
        Lesson notes
      </p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[clamp(2.2rem,1.7rem+2.4vw,3.6rem)] leading-[0.98] tracking-[-0.03em]">
            Notes, <span className="text-rust">per video.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">
            Add text, images and PDFs to any lesson. They appear under the video
            on the public lesson page, and visitors can read everything without
            signing in.
          </p>
        </div>
      </div>

      <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-y border-line py-5">
        {[
          { label: "Lessons", value: String(syncedTotalLessons) },
          { label: "Lessons with notes", value: String(lessonsWithNotes) },
          { label: "Note blocks", value: String(totalBlocks) },
        ].map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-[26px] leading-none">
              {stat.value}
            </dd>
            <dd className="mt-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-muted">
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 space-y-10">
        {syncedSeries.map((item) => (
          <section key={item.slug}>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                  {item.category} · {item.level}
                </p>
                <h2 className="mt-1 text-[1.5rem] leading-tight">
                  {item.title}
                </h2>
              </div>
              <Link
                href={`/series/${item.slug}`}
                className="inline-flex items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-ink"
              >
                View series
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ol className="mt-2 divide-y divide-line">
              {item.lessons.map((lesson) => {
                const key = `${item.slug}/${lesson.slug}`;
                const count = summaries[key] ?? 0;

                return (
                  <li
                    key={lesson.slug}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-[10px] text-muted">
                        {String(lesson.number).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-medium">
                          {lesson.title}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                          <span>{lesson.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              count > 0 ? "text-sage" : "text-muted/70"
                            }
                          >
                            {count > 0
                              ? `${count} note block${count === 1 ? "" : "s"}`
                              : "No notes yet"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/series/${item.slug}/${lesson.slug}`}
                        className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] text-muted transition-colors hover:border-ink hover:text-ink sm:inline-flex"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        View
                      </Link>
                      <Link
                        href={`/admin/notes/${item.slug}/${lesson.slug}`}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                          count > 0
                            ? "border border-line bg-surface text-ink hover:border-ink"
                            : "bg-ink text-paper hover:bg-rust"
                        }`}
                      >
                        {count > 0 ? (
                          <FileText className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                        {count > 0 ? "Edit notes" : "Add notes"}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
