import type { Metadata } from "next";
import { SeriesExplorer } from "@/components/series-explorer";
import { categories } from "@/lib/content";
import { getAllSyncedSeries } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Video series",
  description:
    "Structured video series on Python, machine learning, modern web development, data structures and Git — from first principles to finished projects.",
  alternates: { canonical: "/series" },
};

export default async function SeriesPage() {
  const syncedSeries = await getAllSyncedSeries();
  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-16">
        <p className="eyebrow">
          <span className="tick" />
          The library
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,1.9rem+3.4vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
          Video <span className="text-rust">series.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
          Each series is a path, not a playlist. Start at lesson one, finish the
          project, and keep the progress you have made — it stays in your
          browser.
        </p>
      </section>

      <section className="shell pb-20">
        <SeriesExplorer items={syncedSeries} categories={categories} />
      </section>
    </>
  );
}
