"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  FileText,
  Plus,
  Save,
  Trash,
  Upload,
} from "@/components/icons";
import {
  prepareNoteUpload,
  saveLessonNotes,
  type UploadKind,
} from "@/app/admin/actions";
import type { NoteBlock } from "@/lib/notes";

type NoteEditorProps = {
  seriesSlug: string;
  lessonSlug: string;
  lessonTitle: string;
  initialBlocks: NoteBlock[];
  initialUpdatedAt: string | null;
};

const fieldClass =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

function formatSavedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `b_${Math.random().toString(36).slice(2, 12)}`;
}

function typeLabel(type: NoteBlock["type"]): string {
  if (type === "text") return "Text";
  if (type === "image") return "Image";
  return "PDF";
}

export function NoteEditor({
  seriesSlug,
  lessonSlug,
  lessonTitle,
  initialBlocks,
  initialUpdatedAt,
}: NoteEditorProps) {
  const [blocks, setBlocks] = useState<NoteBlock[]>(initialBlocks);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<UploadKind | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(initialUpdatedAt);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dirty) return;

    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  function markDirty() {
    setDirty(true);
    setNotice(null);
    setError(null);
  }

  function updateBlock(id: string, patch: Partial<NoteBlock>) {
    setBlocks((current) =>
      current.map((block) =>
        block.id === id ? ({ ...block, ...patch } as NoteBlock) : block,
      ),
    );
    markDirty();
  }

  function addTextBlock() {
    setBlocks((current) => [
      ...current,
      { id: newId(), type: "text", body: "" },
    ]);
    markDirty();
  }

  function moveBlock(index: number, direction: -1 | 1) {
    setBlocks((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    markDirty();
  }

  function removeBlock(id: string) {
    setBlocks((current) => current.filter((block) => block.id !== id));
    markDirty();
  }

  async function uploadFiles(files: File[], kind: UploadKind) {
    if (files.length === 0) return;

    setError(null);
    setNotice(null);
    setUploading(kind);

    try {
      for (const file of files) {
        const ticket = await prepareNoteUpload({
          kind,
          fileName: file.name,
          contentType: file.type,
          size: file.size,
        });

        if (!ticket.ok) {
          setError(ticket.error);
          break;
        }

        const response = await fetch(ticket.signedUrl, {
          method: "PUT",
          headers: {
            "content-type": file.type,
            "x-upsert": "false",
          },
          body: file,
        });

        if (!response.ok) {
          setError(
            `Upload failed (${response.status}). Check the file type and size.`,
          );
          break;
        }

        if (kind === "image") {
          setBlocks((current) => [
            ...current,
            {
              id: newId(),
              type: "image",
              url: ticket.publicUrl,
              caption: "",
            },
          ]);
        } else {
          setBlocks((current) => [
            ...current,
            {
              id: newId(),
              type: "pdf",
              url: ticket.publicUrl,
              title: file.name.replace(/\.pdf$/i, ""),
            },
          ]);
        }

        setDirty(true);
      }
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(null);
    }
  }

  function handleFileInput(
    event: React.ChangeEvent<HTMLInputElement>,
    kind: UploadKind,
  ) {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    void uploadFiles(files, kind);
  }

  async function save() {
    setSaving(true);
    setError(null);
    setNotice(null);

    try {
      const result = await saveLessonNotes({
        seriesSlug,
        lessonSlug,
        blocks,
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setDirty(false);
      setSavedAt(result.updatedAt);
      setNotice("Notes saved and published.");
    } catch {
      setError("Could not save the notes. Try again.");
    } finally {
      setSaving(false);
    }
  }

  const busy = saving || uploading !== null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 md:p-5">
        <div>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
            Note builder
          </p>
          <p className="mt-1 text-[14px] font-medium">{lessonTitle}</p>
          <p className="mt-0.5 text-[12px] text-muted">
            {blocks.length} block{blocks.length === 1 ? "" : "s"}
            {savedAt ? ` · last saved ${formatSavedDate(savedAt)}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addTextBlock}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[12.5px] transition-colors hover:border-ink"
          >
            <Plus className="h-3.5 w-3.5" />
            Text
          </button>
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            disabled={uploading !== null}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[12.5px] transition-colors hover:border-ink disabled:opacity-60"
          >
            <Upload className="h-3.5 w-3.5" />
            {uploading === "image" ? "Uploading…" : "Image"}
          </button>
          <button
            type="button"
            onClick={() => pdfInputRef.current?.click()}
            disabled={uploading !== null}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[12.5px] transition-colors hover:border-ink disabled:opacity-60"
          >
            <FileText className="h-3.5 w-3.5" />
            {uploading === "pdf" ? "Uploading…" : "PDF"}
          </button>

          <input
            ref={imageInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            multiple
            hidden
            onChange={(event) => handleFileInput(event, "image")}
          />
          <input
            ref={pdfInputRef}
            type="file"
            accept="application/pdf"
            multiple
            hidden
            onChange={(event) => handleFileInput(event, "pdf")}
          />
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-rust/30 bg-rust/5 px-3.5 py-2.5 text-sm text-rust"
        >
          {error}
        </p>
      ) : null}

      {notice ? (
        <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-sage/30 bg-sage/10 px-3.5 py-2.5 text-sm text-sage">
          <Check className="h-4 w-4" />
          {notice}
        </p>
      ) : null}

      <div className="mt-5 space-y-3">
        {blocks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong bg-surface/60 p-8 text-center">
            <FileText className="mx-auto h-7 w-7 text-muted" />
            <p className="mt-3 text-[14.5px] font-medium">No notes yet.</p>
            <p className="mt-1 text-[13px] text-muted">
              Add a text block, an image or a PDF above. You can reorder
              everything before saving.
            </p>
          </div>
        ) : null}

        {blocks.map((block, index) => (
          <div
            key={block.id}
            className="rounded-2xl border border-line bg-surface p-4 md:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="pill">{typeLabel(block.type)}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveBlock(index, -1)}
                  disabled={index === 0}
                  aria-label="Move block up"
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveBlock(index, 1)}
                  disabled={index === blocks.length - 1}
                  aria-label="Move block down"
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(block.id)}
                  aria-label="Remove block"
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-rust hover:text-rust"
                >
                  <Trash className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {block.type === "text" ? (
              <textarea
                value={block.body}
                onChange={(event) =>
                  updateBlock(block.id, { body: event.target.value })
                }
                rows={5}
                placeholder="Write the explanation, a code-free walkthrough, or a checklist. Blank lines become paragraphs."
                className={`${fieldClass} mt-3 resize-y leading-relaxed`}
              />
            ) : null}

            {block.type === "image" ? (
              <div className="mt-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.url}
                  alt={block.caption || "Lesson note image"}
                  className="max-h-[28rem] w-full rounded-xl border border-line object-contain"
                />
                <label className="mt-3 block">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Caption (optional)
                  </span>
                  <input
                    type="text"
                    value={block.caption ?? ""}
                    onChange={(event) =>
                      updateBlock(block.id, { caption: event.target.value })
                    }
                    placeholder="What should the reader notice?"
                    className={fieldClass}
                  />
                </label>
              </div>
            ) : null}

            {block.type === "pdf" ? (
              <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-paper/60 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rust/10 text-rust">
                  <FileText className="h-5 w-5" />
                </span>
                <label className="min-w-[12rem] flex-1">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    PDF title
                  </span>
                  <input
                    type="text"
                    value={block.title}
                    onChange={(event) =>
                      updateBlock(block.id, { title: event.target.value })
                    }
                    className={fieldClass}
                  />
                </label>
                <a
                  href={block.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12.5px] text-rust underline underline-offset-4"
                >
                  Open PDF
                </a>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="sticky bottom-4 z-10 mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-paper/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur">
        <p className="text-[12.5px] text-muted">
          {dirty ? (
            <span className="inline-flex items-center gap-2 text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Unsaved changes
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 text-sage">
              <Check className="h-3.5 w-3.5" />
              Everything is saved
            </span>
          )}
        </p>

        <button
          type="button"
          onClick={save}
          disabled={busy || !dirty}
          className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving…" : "Save notes"}
        </button>
      </div>
    </div>
  );
}
