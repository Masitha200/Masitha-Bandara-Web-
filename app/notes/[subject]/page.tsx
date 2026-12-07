import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
} from "@/components/icons";
import { getNoteSubject } from "@/lib/notes-library";

type Props = PageProps<"/notes/[subject]">;

export function generateStaticParams() {
  return [
    { subject: "python" },
    { subject: "machine-learning" },
    { subject: "ict" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: subjectSlug } = await params;
  const subject = getNoteSubject(subjectSlug);

  return {
    title: subject ? `${subject.title} full notes` : "Notes",
    description: subject?.description,
    alternates: subject ? { canonical: `/notes/${subject.slug}` } : undefined,
  };
}

export default async function NoteSubjectPage({ params }: Props) {
  const { subject: subjectSlug } = await params;
  const subject = getNoteSubject(subjectSlug);
  if (!subject) notFound();

  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-16">
        <Link
          href="/notes"
          className="inline-flex items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-rust"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All notes
        </Link>

        <p className="eyebrow mt-7">
          <span className="tick" />
          {subject.level} · Full subject notes
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="max-w-4xl text-[clamp(2.5rem,1.8rem+3vw,4.2rem)] leading-[0.98] tracking-[-0.03em]">
              {subject.title}
            </h1>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {subject.sinhala}
            </p>
          </div>
          {subject.pdf ? (
            <a href={subject.pdf} download className="btn btn-primary btn-sm">
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          ) : (
            <span className="btn btn-outline btn-sm cursor-default text-muted">
              <FileText className="h-4 w-4" />
              PDF coming soon
            </span>
          )}
        </div>
        <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted">
          {subject.description}
        </p>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-4 lg:grid-cols-[12rem_1fr]">
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <p className="eyebrow">
              <span className="tick" />
              Contents
            </p>
            <nav
              aria-label={`${subject.title} chapters`}
              className="mt-4 border-l border-line pl-4"
            >
              {subject.chapters.map((chapter) => (
                <a
                  key={chapter.number}
                  href={`#chapter-${chapter.number}`}
                  className="block py-1.5 text-[12.5px] text-muted transition-colors hover:text-rust"
                >
                  {String(chapter.number).padStart(2, "0")} · {chapter.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="space-y-5">
            {subject.chapters.map((chapter) => (
              <article
                key={chapter.number}
                id={`chapter-${chapter.number}`}
                className="scroll-mt-24 rounded-2xl border border-line bg-surface p-5 md:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-deep/50 font-mono text-[11px] text-muted">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      Chapter {chapter.number}
                    </p>
                    <h2 className="mt-1 text-[1.55rem] leading-tight">
                      {chapter.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-[14.5px] leading-relaxed text-muted">
                  {chapter.summary}
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {chapter.sections.map((section) => (
                    <div
                      key={section}
                      className="flex items-center gap-2.5 rounded-xl border border-line px-3.5 py-3 text-[13.5px]"
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-rust" />
                      {section}
                    </div>
                  ))}
                </div>
              </article>
            ))}

            <div className="rounded-2xl border border-dashed border-line-strong px-5 py-8 text-center">
              <p className="text-[14.5px] font-medium">
                More chapters are being written
              </p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-rust"
              >
                Request a topic
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
