import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, FileText } from "@/components/icons";
import { noteSubjects } from "@/lib/notes-library";

export const metadata: Metadata = {
  title: "Full notes",
  description:
    "Detailed Python, machine learning and ICT notes with chapters, concepts, examples and downloadable PDFs.",
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-16">
        <p className="eyebrow">
          <span className="tick" />
          Full notes
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,1.9rem+3.4vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
          Read slowly. <span className="text-rust">Understand deeply.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
          Complete subject notes, organised into chapters and small study sections.
          Each book includes long-form explanations, diagrams, examples and a
          printable PDF edition.
        </p>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {noteSubjects.map((subject) => (
            <article
              key={subject.slug}
              className="card card-hover flex min-h-72 flex-col p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="accent-text font-mono text-[10px] uppercase tracking-[0.16em]"
                  data-accent={subject.accent}
                >
                  {subject.level}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {subject.chapters.length} chapters
                </span>
              </div>

              <div className="mt-6 grid h-12 w-12 place-items-center rounded-2xl bg-rust/10 text-rust">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-[1.65rem] leading-tight">
                {subject.title}
              </h2>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                {subject.sinhala}
              </p>
              <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-muted">
                {subject.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
                <Link
                  href={`/notes/${subject.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-rust"
                >
                  Open chapters
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                {subject.pdf ? (
                  <a
                    href={subject.pdf}
                    download
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-ink"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                    <FileText className="h-3.5 w-3.5" />
                    PDF soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
