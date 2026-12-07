"use client";

import { useState, type ReactNode } from "react";
import { BookOpen } from "@/components/icons";

type LessonTabsProps = {
  overview: ReactNode;
  notes: ReactNode;
  noteCount: number;
};

export function LessonTabs({
  overview,
  notes,
  noteCount,
}: LessonTabsProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "notes">(
    "overview",
  );

  return (
    <div className="mt-9">
      <div
        role="tablist"
        aria-label="Lesson content"
        className="flex gap-1 border-b border-line"
      >
        <button
          type="button"
          role="tab"
          id="lesson-overview-tab"
          aria-controls="lesson-overview-panel"
          aria-selected={activeTab === "overview"}
          onClick={() => setActiveTab("overview")}
          className={`relative inline-flex min-h-11 items-center gap-2 px-4 text-[13.5px] font-medium transition-colors ${
            activeTab === "overview"
              ? "text-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          Lesson overview
          {activeTab === "overview" ? (
            <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-rust" />
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          id="lesson-notes-tab"
          aria-controls="lesson-notes-panel"
          aria-selected={activeTab === "notes"}
          onClick={() => setActiveTab("notes")}
          className={`relative inline-flex min-h-11 items-center gap-2 px-4 text-[13.5px] font-medium transition-colors ${
            activeTab === "notes" ? "text-ink" : "text-muted hover:text-ink"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Full notes
          {noteCount > 0 ? (
            <span className="grid min-w-5 place-items-center rounded-full bg-paper-deep px-1.5 py-0.5 font-mono text-[9.5px] text-muted">
              {noteCount}
            </span>
          ) : null}
          {activeTab === "notes" ? (
            <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-rust" />
          ) : null}
        </button>
      </div>

      {activeTab === "overview" ? (
        <div
          role="tabpanel"
          id="lesson-overview-panel"
          aria-labelledby="lesson-overview-tab"
          className="pt-1"
        >
          {overview}
        </div>
      ) : (
        <div
          role="tabpanel"
          id="lesson-notes-panel"
          aria-labelledby="lesson-notes-tab"
          className="pt-8"
        >
          {noteCount > 0 ? (
            notes
          ) : (
            <div className="rounded-2xl border border-dashed border-line-strong px-5 py-12 text-center">
              <p className="text-[14.5px] font-medium">No full notes yet</p>
              <p className="mt-1 text-[12.5px] text-muted">
                Detailed notes for this lesson will appear here.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
