import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL?.trim() ?? "";
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
const secretKey = process.env.SUPABASE_SECRET_KEY?.trim() ?? "";

export const notesBucket =
  process.env.SUPABASE_STORAGE_BUCKET?.trim() || "lesson-notes";

let readClient: SupabaseClient | null = null;
let writeClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && publishableKey);
}

export function supabaseUrl(): string {
  return url;
}

export function noteAssetPrefix(): string {
  if (!url) return "";
  return `${url}/storage/v1/object/public/${notesBucket}/`;
}

export function getNoteReadClient(): SupabaseClient | null {
  if (!url || !publishableKey) return null;
  readClient ??= createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return readClient;
}

export function getNoteWriteClient(): SupabaseClient | null {
  if (!url || !secretKey) return null;
  writeClient ??= createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return writeClient;
}
