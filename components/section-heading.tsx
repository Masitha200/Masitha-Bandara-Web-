import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-5 border-b border-line pb-7 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">
          <span className="tick" />
          {eyebrow}
        </p>
        <h2 className="mt-3 text-[clamp(1.9rem,1.4rem+2vw,3rem)] leading-[1.05]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {href && linkLabel ? (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-ink"
        >
          <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-ink">
            {linkLabel}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
