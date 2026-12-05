import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">
        <span className="tick" />
        404 — Page not found
      </p>
      <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,1.9rem+4vw,5rem)] leading-[0.96] tracking-[-0.03em]">
        This page took a
        <br />
        wrong <span className="text-rust">turn.</span>
      </h1>
      <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted">
        The URL is not here — maybe it moved, maybe it never existed. The series
        library is a good place to restart.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/series" className="btn btn-primary">
          Browse the series
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/" className="btn btn-outline">
          Back home
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        {site.youtubeHandle} · {site.email}
      </p>
    </section>
  );
}
