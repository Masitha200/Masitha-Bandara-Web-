import type { Series } from "@/lib/content";

const marks: Record<string, string> = {
  "machine-learning": "ML",
};

type SeriesArtProps = {
  series: Series;
  index: number;
  className?: string;
};

export function SeriesArt({ series, index, className = "" }: SeriesArtProps) {
  const firstVideoId = series.lessons[0]?.videoId;

  if (firstVideoId) {
    return (
      <div
        className={`relative overflow-hidden bg-paper-2 ${className}`}
        aria-hidden="true"
      >
        <img
          src={`https://i.ytimg.com/vi/${firstVideoId}/hqdefault.jpg`}
          alt={series.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">
          <span>Series {String(index + 1).padStart(2, "0")}</span>
          <span>{series.lessons.length} lessons</span>
        </div>
      </div>
    );
  }

  const mark = marks[series.slug] ?? series.title.slice(0, 2);

  return (
    <div
      className={`art grain ${className}`}
      data-accent={series.accent}
      aria-hidden="true"
    >
      <div className="relative z-10 flex h-full min-h-[11rem] flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
          <span>Series {String(index + 1).padStart(2, "0")}</span>
          <span>{series.category}</span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="font-display text-[clamp(3rem,7vw,4.75rem)] leading-[0.8] tracking-[-0.05em] text-ink">
            {mark}
          </span>
          <div className="text-right font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
            <span className="block">{series.level}</span>
            <span className="mt-1 block">{series.lessons.length} lessons</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-8 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border border-ink/10" />
      <div className="pointer-events-none absolute right-2 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border border-ink/15" />
      <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full bg-[var(--accent)] opacity-20 blur-2xl" />
    </div>
  );
}
