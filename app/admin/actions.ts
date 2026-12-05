"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getSeries } from "@/lib/content";
import { syncSeriesLessons } from "@/lib/youtube";
import {
  clearAdminSessionCookie,
  clearFailedAttempts,
  getAdminSession,
  isLoginLocked,
  registerFailedAttempt,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import {
  assetPathFromUrl,
  noteAssetUrls,
  parseNoteBlocks,
} from "@/lib/notes";
import {
  getNoteWriteClient,
  noteAssetPrefix,
  notesBucket,
} from "@/lib/supabase";

export type LoginState = { error?: string };

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Enter your username and passcode." };
  }

  if (isLoginLocked(username)) {
    return {
      error: "Too many attempts. Wait ten minutes, then try again.",
    };
  }

  if (!verifyAdminCredentials(username, password)) {
    registerFailedAttempt(username);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { error: "Wrong username or passcode." };
  }

  clearFailedAttempts(username);
  await setAdminSessionCookie();
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}

export type SaveNotesInput = {
  seriesSlug: string;
  lessonSlug: string;
  blocks: unknown;
};

export type SaveNotesResult =
  | { ok: true; updatedAt: string }
  | { ok: false; error: string };

export async function saveLessonNotes(
  input: SaveNotesInput,
): Promise<SaveNotesResult> {
  if (!(await getAdminSession())) {
    return { ok: false, error: "Your admin session expired. Sign in again." };
  }

  const baseSeries = getSeries(input.seriesSlug);
  const syncedSeries = baseSeries ? await syncSeriesLessons(baseSeries) : undefined;
  const syncedLesson = syncedSeries?.lessons.find(
    (l) => l.slug === input.lessonSlug,
  );
  if (!syncedSeries || !syncedLesson) {
    return { ok: false, error: "That lesson does not exist." };
  }
  const data = { series: syncedSeries, lesson: syncedLesson };

  const prefix = noteAssetPrefix();
  const blocks = parseNoteBlocks(input.blocks, prefix);
  if (!blocks) {
    return {
      ok: false,
      error: "Some note content is invalid. Check the text and media links.",
    };
  }

  const client = getNoteWriteClient();
  if (!client) {
    return { ok: false, error: "Supabase is not configured on the server." };
  }

  const lessonKey = `${data.series.slug}/${data.lesson.slug}`;

  const { data: existing } = await client
    .from("lesson_notes")
    .select("blocks")
    .eq("lesson_key", lessonKey)
    .maybeSingle();

  const nextAssets = new Set(noteAssetUrls(blocks));
  const oldBlocks = parseNoteBlocks(existing?.blocks, prefix);
  const removedPaths = oldBlocks
    ? noteAssetUrls(oldBlocks)
        .filter((url) => !nextAssets.has(url))
        .map((url) => assetPathFromUrl(url, prefix))
        .filter((path): path is string => Boolean(path))
    : [];

  const updatedAt = new Date().toISOString();

  const { error } = await client.from("lesson_notes").upsert(
    {
      lesson_key: lessonKey,
      blocks,
      updated_at: updatedAt,
    },
    { onConflict: "lesson_key" },
  );

  if (error) {
    return { ok: false, error: "Could not save the notes. Try again." };
  }

  // Remove files only after the row no longer references them, so a failed
  // save never leaves the page pointing at deleted media.
  if (removedPaths.length > 0) {
    await client.storage.from(notesBucket).remove(removedPaths);
  }

  updateTag("lesson-notes");
  updateTag(`lesson-notes:${lessonKey}`);

  return { ok: true, updatedAt };
}

export type UploadKind = "image" | "pdf";

export type PrepareUploadInput = {
  kind: UploadKind;
  fileName: string;
  contentType: string;
  size: number;
};

export type PrepareUploadResult =
  | { ok: true; signedUrl: string; publicUrl: string; path: string }
  | { ok: false; error: string };

const imageTypes: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const IMAGE_LIMIT = 10 * 1024 * 1024;
const PDF_LIMIT = 20 * 1024 * 1024;

export async function prepareNoteUpload(
  input: PrepareUploadInput,
): Promise<PrepareUploadResult> {
  if (!(await getAdminSession())) {
    return { ok: false, error: "Your admin session expired. Sign in again." };
  }

  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid upload." };
  }

  const contentType = String(input.contentType ?? "");
  const size = Number(input.size ?? 0);
  const fileName = String(input.fileName ?? "").slice(0, 200);

  if (!fileName) return { ok: false, error: "The file needs a name." };
  if (!Number.isFinite(size) || size <= 0) {
    return { ok: false, error: "The file is empty." };
  }

  let extension: string;
  let limit: number;

  if (input.kind === "image") {
    extension = imageTypes[contentType];
    limit = IMAGE_LIMIT;
  } else if (input.kind === "pdf") {
    if (contentType !== "application/pdf") {
      return { ok: false, error: "Only PDF files are allowed here." };
    }
    extension = "pdf";
    limit = PDF_LIMIT;
  } else {
    return { ok: false, error: "Unknown file type." };
  }

  if (!extension) {
    return {
      ok: false,
      error: "Use a PNG, JPG, WebP or GIF image.",
    };
  }

  if (size > limit) {
    return {
      ok: false,
      error:
        input.kind === "image"
          ? "Images must be 10 MB or smaller."
          : "PDFs must be 20 MB or smaller.",
    };
  }

  const client = getNoteWriteClient();
  if (!client) {
    return { ok: false, error: "Supabase is not configured on the server." };
  }

  const path = `notes/${new Date().getUTCFullYear()}/${randomUUID()}.${extension}`;
  const { data, error } = await client.storage
    .from(notesBucket)
    .createSignedUploadUrl(path);

  if (error || !data?.signedUrl) {
    return { ok: false, error: "Could not prepare the upload. Try again." };
  }

  const publicUrl = client.storage.from(notesBucket).getPublicUrl(path).data
    .publicUrl;

  return {
    ok: true,
    signedUrl: data.signedUrl,
    publicUrl,
    path,
  };
}
