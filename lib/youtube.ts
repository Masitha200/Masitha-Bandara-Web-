import { cacheLife } from "next/cache";
import { series } from "@/lib/content";

export type Video = {
  id: string;
  title: string;
  url: string;
  published: string;
  thumbnail?: string;
  description?: string;
  demo: boolean;
};

function libraryVideos(): Video[] {
  return series
    .flatMap((item) =>
      item.lessons.flatMap((lesson) => {
        if (!lesson.videoId) return [];

        return [
          {
            id: lesson.videoId,
            title: lesson.title,
            url: `https://www.youtube.com/watch?v=${lesson.videoId}`,
            published: lesson.published ?? "2026-01-01T00:00:00.000Z",
            thumbnail: `https://i.ytimg.com/vi/${lesson.videoId}/hqdefault.jpg`,
            description: lesson.summary,
            demo: false,
          } satisfies Video,
        ];
      }),
    )
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}

function decodeEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    );
}

async function resolveChannelId(): Promise<string | null> {
  const explicit = process.env.YOUTUBE_CHANNEL_ID?.trim();
  if (explicit) return explicit;

  const handle = (process.env.YOUTUBE_HANDLE ?? "")
    .trim()
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?youtube\.com\/@?/i, "")
    .replace(/\/.*$/, "");

  if (!handle) return null;

  try {
    const response = await fetch(`https://www.youtube.com/@${handle}`, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    if (!response.ok) return null;

    const html = await response.text();
    const match =
      html.match(/"channelId":"(UC[\w-]{20,})"/) ??
      html.match(/channel\/(UC[\w-]{20,})/);

    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

async function fetchFromApi(channelId: string, limit: number): Promise<Video[]> {
  const key = process.env.YOUTUBE_API_KEY?.trim();
  if (!key) return [];

  const endpoint = new URL("https://www.googleapis.com/youtube/v3/search");
  endpoint.searchParams.set("part", "snippet");
  endpoint.searchParams.set("channelId", channelId);
  endpoint.searchParams.set("order", "date");
  endpoint.searchParams.set("maxResults", String(limit));
  endpoint.searchParams.set("type", "video");
  endpoint.searchParams.set("key", key);

  const response = await fetch(endpoint);
  if (!response.ok) return [];

  const data = (await response.json()) as {
    items?: Array<{
      id?: { videoId?: string };
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: Record<string, { url?: string }>;
      };
    }>;
  };

  return (data.items ?? [])
    .filter((item) => item.id?.videoId)
    .map((item) => {
      const id = item.id!.videoId!;
      const snippet = item.snippet ?? {};
      return {
        id,
        title: snippet.title ?? "Untitled video",
        url: `https://www.youtube.com/watch?v=${id}`,
        published: snippet.publishedAt ?? new Date().toISOString(),
        thumbnail:
          snippet.thumbnails?.high?.url ??
          snippet.thumbnails?.medium?.url ??
          `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        description: snippet.description,
        demo: false,
      } satisfies Video;
    });
}

async function fetchFromRss(channelId: string, limit: number): Promise<Video[]> {
  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
  );
  if (!response.ok) return [];

  const xml = await response.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(
    (match) => match[1],
  );

  return entries.slice(0, limit).flatMap((entry) => {
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    if (!id) return [];

    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    const thumbnail = entry.match(/<media:thumbnail url="([^"]+)"/)?.[1];
    const description = entry.match(
      /<media:description>([\s\S]*?)<\/media:description>/,
    )?.[1];

    return [
      {
        id,
        title: title ? decodeEntities(title) : "Untitled video",
        url: `https://www.youtube.com/watch?v=${id}`,
        published: published ?? new Date().toISOString(),
        thumbnail: thumbnail ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        description: description ? decodeEntities(description) : undefined,
        demo: false,
      } satisfies Video,
    ];
  });
}

export async function getLatestVideos(
  limit = 6,
): Promise<{ videos: Video[]; live: boolean }> {
  "use cache";
  cacheLife("hours");

  try {
    const channelId = await resolveChannelId();
    if (!channelId) {
      return { videos: libraryVideos().slice(0, limit), live: false };
    }

    const fromApi = await fetchFromApi(channelId, limit);
    if (fromApi.length > 0) {
      return { videos: fromApi, live: true };
    }

    const fromRss = await fetchFromRss(channelId, limit);
    if (fromRss.length > 0) {
      return { videos: fromRss, live: true };
    }
  } catch {
    // Network unavailable or the feed shape changed — fall through to the preview.
  }

  return { videos: libraryVideos().slice(0, limit), live: false };
}
