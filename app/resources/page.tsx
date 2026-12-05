import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "@/components/icons";
import { resources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Free resources",
  description:
    "Downloadable starter files, checklists and cheat sheets for Python, machine learning, web development, Git and data structures.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-16">
        <p className="eyebrow">
          <span className="tick" />
          Resources
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,1.9rem+3.4vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
          Free files, <span className="text-rust">no gate.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
          Starter code, checklists and reference sheets used in the lessons.
          Download them, edit them, break them — that is what they are for.
        </p>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {resources.map((resource) => (
            <div
              key={resource.slug}
              className="card card-hover flex flex-col p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="accent-text font-mono text-[10px] uppercase tracking-[0.16em]"
                  data-accent={resource.accent}
                >
                  {resource.type}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {resource.size}
                </span>
              </div>

              <h2 className="mt-4 text-[1.6rem] leading-[1.1]">
                {resource.title}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                {resource.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <a
                  href={resource.file}
                  download
                  className="btn btn-outline btn-sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={resource.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
                >
                  Preview
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-surface p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              More on the way
            </p>
            <h2 className="mt-3 text-[1.6rem] leading-tight">
              New files follow the series.
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
              When a lesson needs a template, dataset or checklist, it lands
              here. Request something specific — if it helps one person, it
              probably helps fifty.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary btn-sm mt-5 shrink-0 md:mt-0">
            Request a resource
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
