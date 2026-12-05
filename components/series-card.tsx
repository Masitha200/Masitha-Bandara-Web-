import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { SeriesArt } from "@/components/series-art";
import type { Series } from "@/lib/content";

const statusStyles: Record<Series["status"], string> = {
  Completed: "bg-sage",
  Ongoing: "bg-rust",
  Upcoming: "bg-gold",
};

type SeriesCardProps = {
  series: Series;
  index: number;
  variant?: "default" | "feature";
};

export function SeriesCard({ series, index, variant = "default" }: SeriesCardProps) {
  if (variant === "feature") {
    return (
      <Link
        href={`/series/${series.slug}`}
        className="card card-hover group grid overflow-hidden md:grid-cols-[1.05fr_1fr]"
      >
        <SeriesArt series={series} index={index} className="min-h-[15rem] md:min-h-full" />
        <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill">{series.category}</span>
              <span className="pill">{series.level}</span>
            </div>
            <h3 className="mt-4 text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-[1.05]">
              {series.title}
            </h3>
            <p className="mt-3 font-display text-[15px] text-muted">
              {series.sinhala}
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              {series.tagline}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              <span className={`h-1.5 w-1.5 rounded-full ${statusStyles[series.status]}`} />
              {series.status} · {series.lessons.length} lessons
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/series/${series.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <SeriesArt series={series} index={index} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill">{series.category}</span>
          <span className="pill">{series.level}</span>
        </div>
        <h3 className="mt-3.5 text-[1.35rem] leading-[1.15]">{series.title}</h3>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">
          {series.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyles[series.status]}`} />
            {series.lessons.length} lessons
          </span>
          <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </div>
      </div>
    </Link>
  );
}
