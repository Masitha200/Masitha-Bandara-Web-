import { ArrowUpRight, FileText } from "@/components/icons";
import type { NoteBlock } from "@/lib/notes";

type LessonNotesProps = {
  blocks: NoteBlock[];
};

export function LessonNotes({ blocks }: LessonNotesProps) {
  if (blocks.length === 0) return null;

  return (
    <section className="mt-12 border-t border-line pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">
            <span className="tick" />
            From the video
          </p>
          <h2 className="mt-2 text-[1.6rem] leading-tight">Lesson notes</h2>
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
          Text · images · PDFs
        </span>
      </div>

      <div className="mt-6 max-w-3xl space-y-7">
        {blocks.map((block) => {
          if (block.type === "text") {
            const paragraphs = block.body
              .split(/\n{2,}/)
              .map((paragraph) => paragraph.trim())
              .filter(Boolean);

            if (paragraphs.length === 0) return null;

            return (
              <div key={block.id} className="space-y-3.5">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={`${block.id}-${index}`}
                    className="whitespace-pre-line text-[14.5px] leading-relaxed text-ink/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            );
          }

          if (block.type === "image") {
            return (
              <figure key={block.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.url}
                  alt={block.caption || "Lesson note image"}
                  loading="lazy"
                  className="max-h-[34rem] w-full object-contain"
                />
                {block.caption ? (
                  <figcaption className="border-t border-line px-4 py-2.5 text-[12px] text-muted">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
          }

          return (
            <a
              key={block.id}
              href={block.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rust/10 text-rust">
                <FileText className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  PDF
                </span>
                <span className="mt-0.5 block truncate text-[14.5px] font-medium">
                  {block.title}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[12px] text-rust">
                Open
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
