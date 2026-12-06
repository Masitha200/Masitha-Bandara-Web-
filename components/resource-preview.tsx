"use client";

import { useState } from "react";

type ResourcePreviewProps = {
  file: string;
  format: string;
  slug: string;
  title: string;
};

type TextPreview =
  | { status: "loading" }
  | { status: "ready"; content: string }
  | { status: "error"; message: string };

export function ResourcePreview({
  file,
  format,
  slug,
  title,
}: ResourcePreviewProps) {
  const [open, setOpen] = useState(false);
  const [textPreview, setTextPreview] = useState<TextPreview | null>(null);

  async function loadTextPreview() {
    setTextPreview({ status: "loading" });

    try {
      const response = await fetch(file);
      if (!response.ok) {
        throw new Error(`Preview request failed (${response.status}).`);
      }

      setTextPreview({ status: "ready", content: await response.text() });
    } catch (error) {
      setTextPreview({
        status: "error",
        message:
          error instanceof Error ? error.message : "Could not load this preview.",
      });
    }
  }

  function togglePreview() {
    if (open) {
      setOpen(false);
      return;
    }

    setOpen(true);
    if (format !== "HTML" && (!textPreview || textPreview.status === "error")) {
      void loadTextPreview();
    }
  }

  const previewId = `resource-preview-${slug}`;

  return (
    <div>
      <button
        type="button"
        onClick={togglePreview}
        aria-expanded={open}
        aria-controls={previewId}
        className="inline-flex min-h-11 items-center rounded-full px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
      >
        {open ? "Hide preview" : "Preview file"}
      </button>

      {open ? (
        <div
          id={previewId}
          className="mt-3 overflow-hidden rounded-xl border border-line bg-paper-deep/50"
        >
          {format === "HTML" ? (
            <iframe
              src={file}
              title={`${title} preview`}
              sandbox=""
              loading="lazy"
              className="h-80 w-full bg-white"
            />
          ) : textPreview?.status === "loading" ? (
            <p className="p-4 text-sm text-muted" role="status">
              Loading preview...
            </p>
          ) : textPreview?.status === "error" ? (
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="text-sm text-rust" role="alert">
                {textPreview.message}
              </p>
              <button
                type="button"
                onClick={() => void loadTextPreview()}
                className="min-h-11 rounded-full border border-line px-3 text-sm text-ink"
              >
                Try again
              </button>
            </div>
          ) : textPreview?.status === "ready" ? (
            <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words bg-ink p-4 font-mono text-[11px] leading-relaxed text-paper">
              <code>{textPreview.content}</code>
            </pre>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
