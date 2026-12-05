import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  noteAssetPrefix,
  getNoteReadClient,
} from "@/lib/supabase";
import { parseNoteBlocks, type NoteBlock } from "@/lib/notes";

export type LessonNotes = {
  blocks: NoteBlock[];
  updatedAt: string | null;
};

const EMPTY_NOTES: LessonNotes = { blocks: [], updatedAt: null };

export async function getLessonNotes(
  lessonKey: string,
): Promise<LessonNotes> {
  "use cache";
  cacheTag("lesson-notes", `lesson-notes:${lessonKey}`);
  cacheLife("minutes");

  const client = getNoteReadClient();
  if (!client) return EMPTY_NOTES;

  const { data, error } = await client
    .from("lesson_notes")
    .select("blocks, updated_at")
    .eq("lesson_key", lessonKey)
    .maybeSingle();

  if (error || !data) return EMPTY_NOTES;

  const blocks = parseNoteBlocks(data.blocks, noteAssetPrefix());

  return {
    blocks: blocks ?? [],
    updatedAt: typeof data.updated_at === "string" ? data.updated_at : null,
  };
}

export async function getLessonNoteSummaries(): Promise<
  Record<string, number>
> {
  "use cache";
  cacheTag("lesson-notes");
  cacheLife("minutes");

  const client = getNoteReadClient();
  if (!client) return {};

  const { data, error } = await client
    .from("lesson_notes")
    .select("lesson_key, blocks");

  if (error || !data) return {};

  const summaries: Record<string, number> = {};
  for (const row of data) {
    if (typeof row.lesson_key !== "string") continue;
    const blocks = parseNoteBlocks(row.blocks, noteAssetPrefix());
    summaries[row.lesson_key] = blocks?.length ?? 0;
  }

  return summaries;
}
