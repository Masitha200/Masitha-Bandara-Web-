import Image from "next/image";
import { ArrowUpRight, Play } from "@/components/icons";
import { formatDate } from "@/lib/format";
import type { Video } from "@/lib/youtube";

const accents = ["rust", "sage", "gold", "plum", "ocean", "slate"] as const;

type VideoCardProps = {
  video: Video;
  index?: number;
  compact?: boolean;
};

export function VideoCard({ video, index = 0, compact = false }: VideoCardProps) {
  const accent = accents[index % accents.length];

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noreferrer"
      className="group block"
    >
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-paper-deep">
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="art grain h-full w-full" data-accent={accent}>
            <div className="relative z-10 flex h-full items-center justify-center">
              <span className="font-display text-[clamp(2rem,5vw,3rem)] text-ink/85">
                {video.title.split(" ").slice(0, 2).join(" ")}
              </span>
            </div>
          </div>
        )}

        <span className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          <Play className="h-2.5 w-2.5" />
          YouTube
        </span>
        {video.demo ? (
          <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            Preview
          </span>
        ) : null}
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-ink shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play className="ml-0.5 h-5 w-5" />
        </span>
      </div>

      <div className="mt-3.5">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
          {formatDate(video.published)}
          {!compact && video.description ? (
            <span className="ml-2 normal-case tracking-normal">·</span>
          ) : null}
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-[16.5px] font-medium leading-snug tracking-[-0.01em] transition-colors group-hover:text-rust">
          {video.title}
        </h3>
        {!compact && video.description ? (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
            {video.description}
          </p>
        ) : null}
        <span className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-ink">
          Watch
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
    </a>
  );
}
