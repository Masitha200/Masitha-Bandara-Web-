export type NoteTextBlock = {
  id: string;
  type: "text";
  body: string;
};

export type NoteImageBlock = {
  id: string;
  type: "image";
  url: string;
  caption?: string;
};

export type NotePdfBlock = {
  id: string;
  type: "pdf";
  url: string;
  title: string;
};

export type NoteBlock = NoteTextBlock | NoteImageBlock | NotePdfBlock;

export const NOTE_BLOCK_LIMIT = 100;
export const NOTE_TEXT_LIMIT = 20_000;
export const NOTE_CAPTION_LIMIT = 300;
export const NOTE_PDF_TITLE_LIMIT = 200;
export const NOTE_ASSET_URL_LIMIT = 2_048;

const idPattern = /^[A-Za-z0-9_-]{1,80}$/;

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isAllowedAssetUrl(url: string, assetPrefix: string): boolean {
  return Boolean(
    assetPrefix &&
      url.length <= NOTE_ASSET_URL_LIMIT &&
      url.startsWith(assetPrefix),
  );
}

export function assetPathFromUrl(
  url: string,
  assetPrefix: string,
): string | null {
  if (!isAllowedAssetUrl(url, assetPrefix)) return null;

  try {
    return decodeURIComponent(url.slice(assetPrefix.length));
  } catch {
    return null;
  }
}

/**
 * Validates note blocks coming from the admin editor before they are written to
 * Supabase. Text blocks stay plain text; media blocks must point at files inside
 * our own public storage bucket.
 */
export function parseNoteBlocks(
  input: unknown,
  assetPrefix: string,
): NoteBlock[] | null {
  if (!Array.isArray(input) || input.length > NOTE_BLOCK_LIMIT) return null;

  const blocks: NoteBlock[] = [];

  for (const raw of input) {
    if (!raw || typeof raw !== "object") return null;

    const block = raw as Record<string, unknown>;
    const id = isString(block.id) && idPattern.test(block.id) ? block.id : null;
    if (!id) return null;

    if (block.type === "text") {
      const body = isString(block.body) ? block.body : "";
      if (body.length > NOTE_TEXT_LIMIT) return null;
      blocks.push({ id, type: "text", body });
      continue;
    }

    if (block.type === "image") {
      const url = isString(block.url) ? block.url.trim() : "";
      if (!isAllowedAssetUrl(url, assetPrefix)) return null;

      const caption = isString(block.caption)
        ? block.caption.trim().slice(0, NOTE_CAPTION_LIMIT)
        : "";

      blocks.push({
        id,
        type: "image",
        url,
        ...(caption ? { caption } : {}),
      });
      continue;
    }

    if (block.type === "pdf") {
      const url = isString(block.url) ? block.url.trim() : "";
      if (!isAllowedAssetUrl(url, assetPrefix)) return null;

      const title = isString(block.title)
        ? block.title.trim().slice(0, NOTE_PDF_TITLE_LIMIT)
        : "";

      blocks.push({ id, type: "pdf", url, title: title || "PDF notes" });
      continue;
    }

    return null;
  }

  return blocks;
}

export function noteAssetUrls(blocks: NoteBlock[]): string[] {
  return blocks.flatMap((block) =>
    block.type === "text" ? [] : [block.url],
  );
}
