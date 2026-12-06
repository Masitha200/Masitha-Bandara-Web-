"use client";

import Link from "next/link";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ArrowUpRight, Check } from "@/components/icons";
import type { Lesson } from "@/lib/content";

const STORAGE_KEY = "mb:progress:v1";
const EVENT = "mb:progress-change";

const EMPTY: string[] = [];

let lastRaw: string | null = null;
let lastStore: Record<string, string[]> = {};

function parseStore(raw: string | null): Record<string, string[]> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, string[]>;
  } catch {
    return {};
  }
}

function readStore(): Record<string, string[]> {
  if (typeof window === "undefined") return lastStore;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return lastStore;
  }

  if (raw === lastRaw) return lastStore;
  lastRaw = raw;
  lastStore = parseStore(raw);
  return lastStore;
}

function writeStore(store: Record<string, string[]>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* private mode or storage full — progress simply won't persist */
  }
}

function useProgress(seriesSlug: string) {
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);

    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const getSnapshot = useCallback(() => {
    const stored = readStore()[seriesSlug];
    return Array.isArray(stored) ? stored : EMPTY;
  }, [seriesSlug]);

  const stored = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const done = useMemo(() => new Set(stored), [stored]);

  const toggle = useCallback(
    (lessonSlug: string) => {
      const store = readStore();
      const next = new Set(store[seriesSlug] ?? []);
      if (next.has(lessonSlug)) {
        next.delete(lessonSlug);
      } else {
        next.add(lessonSlug);
      }
      store[seriesSlug] = [...next];
      writeStore(store);
    },
    [seriesSlug],
  );

  const reset = useCallback(() => {
    const store = readStore();
    delete store[seriesSlug];
    writeStore(store);
  }, [seriesSlug]);

  return { done, toggle, reset };
}

type LessonListProps = {
  seriesSlug: string;
  lessons: Lesson[];
};

export function LessonList({ seriesSlug, lessons }: LessonListProps) {
  const { done, toggle, reset } = useProgress(seriesSlug);

  const count = useMemo(
    () => lessons.filter((lesson) => done.has(lesson.slug)).length,
    [lessons, done],
  );
  const percent = lessons.length
    ? Math.round((count / lessons.length) * 100)
    : 0;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            <span className="tick" />
            Your progress
          </p>
          <p className="mt-2 text-sm text-muted">
            <span className="font-medium text-ink">
              {count} of {lessons.length}
            </span>{" "}
            lessons complete
            {percent > 0 ? (
              <span className="ml-2 font-mono text-[11px] text-muted">
                {percent}%
              </span>
            ) : null}
          </p>
        </div>
        {count > 0 ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center px-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted underline-offset-4 transition-colors hover:text-rust hover:underline lg:min-h-0 lg:px-0"
          >
            Reset progress
          </button>
        ) : null}
      </div>

      <div
        className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-paper-deep"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Series completion"
      >
        <div
          className="h-full rounded-full bg-rust transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="mt-5 border-t border-line">
        {lessons.map((lesson) => {
          const complete = done.has(lesson.slug);

          return (
            <li
              key={lesson.slug}
              className="group flex items-start gap-3 border-b border-line py-1 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => toggle(lesson.slug)}
                aria-pressed={complete}
                aria-label={
                  complete
                    ? `Mark "${lesson.title}" as not complete`
                    : `Mark "${lesson.title}" as complete`
                }
                className={`mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors lg:mt-4 lg:h-6 lg:w-6 ${
                  complete
                    ? "border-sage bg-sage text-paper"
                    : "border-line-strong text-transparent hover:border-sage hover:text-sage/40"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </button>

              <Link
                href={`/series/${seriesSlug}/${lesson.slug}`}
                className="flex flex-1 items-start justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10.5px] text-muted">
                      {String(lesson.number).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[15px] font-medium leading-snug transition-colors group-hover:text-rust ${
                        complete ? "text-muted line-through decoration-line-strong" : ""
                      }`}
                    >
                      {lesson.title}
                    </span>
                  </span>
                  <span className="mt-1 hidden line-clamp-1 pl-[1.75rem] text-[13px] text-muted sm:block">
                    {lesson.summary}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-3 pt-0.5">
                  <span className="font-mono text-[11px] text-muted">
                    {lesson.duration}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type LessonCompleteProps = {
  seriesSlug: string;
  lessonSlug: string;
};

export function LessonComplete({ seriesSlug, lessonSlug }: LessonCompleteProps) {
  const { done, toggle } = useProgress(seriesSlug);
  const complete = done.has(lessonSlug);

  return (
    <button
      type="button"
      onClick={() => toggle(lessonSlug)}
      aria-pressed={complete}
      className={`btn ${
        complete
          ? "border border-sage bg-sage text-paper hover:bg-sage/90"
          : "btn-primary"
      }`}
    >
      <Check className="h-4 w-4" />
      {complete ? "Completed" : "Mark as complete"}
    </button>
  );
}
