import { cacheLife } from "next/cache";
import { series, type Lesson, type Series } from "@/lib/content";

export type Video = {
  id: string;
  title: string;
  url: string;
  published: string;
  thumbnail?: string;
  description?: string;
  duration?: string;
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

  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  if (apiKey) {
    try {
      const apiUrl = new URL("https://www.googleapis.com/youtube/v3/channels");
      apiUrl.searchParams.set("part", "id");
      apiUrl.searchParams.set("forHandle", handle);
      apiUrl.searchParams.set("key", apiKey);
      const res = await fetch(apiUrl);
      if (res.ok) {
        const data = (await res.json()) as { items?: Array<{ id?: string }> };
        const id = data.items?.[0]?.id;
        if (id) return id;
      }
    } catch {
      // Fall through to HTML lookup.
    }
  }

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

function parseRssXml(xml: string, limit: number): Video[] {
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

async function fetchFromRss(channelId: string, limit: number): Promise<Video[]> {
  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
  );
  if (!response.ok) return [];

  return parseRssXml(await response.text(), limit);
}

export async function getLatestVideos(
  limit = 6,
): Promise<{ videos: Video[]; live: boolean }> {
  "use cache";
  cacheLife({ revalidate: 300 });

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

function slugifyTitle(title: string, fallbackId: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || `video-${fallbackId}`;
}

function formatIsoDuration(iso: string): string | undefined {
  const match = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return undefined;
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  const totalMinutes = hours * 60 + minutes;
  return `${totalMinutes}:${String(seconds).padStart(2, "0")}`;
}

async function fetchPlaylistFromApi(
  playlistId: string,
  apiKey: string,
): Promise<Video[]> {
  const listUrl = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
  listUrl.searchParams.set("part", "snippet,contentDetails");
  listUrl.searchParams.set("playlistId", playlistId);
  listUrl.searchParams.set("maxResults", "50");
  listUrl.searchParams.set("key", apiKey);

  const listRes = await fetch(listUrl);
  if (!listRes.ok) return [];

  const listData = (await listRes.json()) as {
    items?: Array<{
      contentDetails?: { videoId?: string; videoPublishedAt?: string };
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
      };
    }>;
  };

  const items = (listData.items ?? []).filter((i) => i.contentDetails?.videoId);
  if (items.length === 0) return [];

  const ids = items.map((i) => i.contentDetails!.videoId!).join(",");
  const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
  videosUrl.searchParams.set("part", "contentDetails");
  videosUrl.searchParams.set("id", ids);
  videosUrl.searchParams.set("key", apiKey);

  const durations = new Map<string, string>();
  const videosRes = await fetch(videosUrl);
  if (videosRes.ok) {
    const videosData = (await videosRes.json()) as {
      items?: Array<{ id?: string; contentDetails?: { duration?: string } }>;
    };
    for (const v of videosData.items ?? []) {
      const formatted = v.contentDetails?.duration
        ? formatIsoDuration(v.contentDetails.duration)
        : undefined;
      if (v.id && formatted) durations.set(v.id, formatted);
    }
  }

  return items.map((item) => {
    const id = item.contentDetails!.videoId!;
    const snippet = item.snippet ?? {};
    return {
      id,
      title: snippet.title ?? "Untitled video",
      url: `https://www.youtube.com/watch?v=${id}`,
      published:
        item.contentDetails?.videoPublishedAt ??
        snippet.publishedAt ??
        new Date().toISOString(),
      thumbnail:
        snippet.thumbnails?.high?.url ??
        snippet.thumbnails?.medium?.url ??
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      description: snippet.description,
      duration: durations.get(id),
      demo: false,
    } satisfies Video;
  });
}

export async function getPlaylistVideos(playlistId: string): Promise<Video[]> {
  "use cache";
  cacheLife({ revalidate: 300 });

  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  if (apiKey) {
    try {
      const fromApi = await fetchPlaylistFromApi(playlistId, apiKey);
      if (fromApi.length > 0) return fromApi;
    } catch {
      // Fall back to RSS if API fails.
    }
  }

  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(playlistId)}`,
    );
    if (!response.ok) return [];
    return parseRssXml(await response.text(), 50);
  } catch {
    return [];
  }
}

export async function syncSeriesLessons(item: Series): Promise<Series> {
  if (!item.playlistId) return item;

  const playlistVideos = await getPlaylistVideos(item.playlistId);
  if (playlistVideos.length === 0) return item;

  const knownIds = new Set(
    item.lessons.map((lesson) => lesson.videoId).filter(Boolean),
  );

  // Append newly uploaded playlist videos in chronological order.
  const newLessons: Lesson[] = playlistVideos
    .filter((video) => !knownIds.has(video.id))
    .reverse()
    .map((video, idx) => ({
      slug: slugifyTitle(video.title, video.id),
      number: item.lessons.length + idx + 1,
      title: video.title,
      summary:
        video.description?.split("\n")[0]?.slice(0, 180) ||
        "New lesson from the YouTube playlist.",
      duration: video.duration ?? "Video",
      takeaways: ["Watch the full lesson on YouTube."],
      videoId: video.id,
      published: video.published,
    }));

  if (newLessons.length === 0) return item;

  return {
    ...item,
    lessons: [...item.lessons, ...newLessons],
  };
}

export async function getAllSyncedSeries(): Promise<Series[]> {
  return Promise.all(series.map((item) => syncSeriesLessons(item)));
}

export async function getChannelStats(): Promise<{
  subscribers?: string;
} | null> {
  "use cache";
  cacheLife({ revalidate: 300 });

  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  if (!apiKey) return null;

  try {
    const explicitId = process.env.YOUTUBE_CHANNEL_ID?.trim();
    const handle = (process.env.YOUTUBE_HANDLE ?? "")
      .trim()
      .replace(/^@/, "")
      .replace(/^https?:\/\/(www\.)?youtube\.com\/@?/i, "")
      .replace(/\/.*$/, "");

    const url = new URL("https://www.googleapis.com/youtube/v3/channels");
    url.searchParams.set("part", "statistics");
    if (explicitId) {
      url.searchParams.set("id", explicitId);
    } else if (handle) {
      url.searchParams.set("forHandle", handle);
    } else {
      const channelId = await resolveChannelId();
      if (!channelId) return null;
      url.searchParams.set("id", channelId);
    }
    url.searchParams.set("key", apiKey);

    const res = await fetch(url);
    if (!res.ok) return null;

    const data = (await res.json()) as {
      items?: Array<{ statistics?: { subscriberCount?: string } }>;
    };
    const raw = data.items?.[0]?.statistics?.subscriberCount;
    if (!raw) return null;

    const count = Number(raw);
    if (Number.isNaN(count)) return null;

    const formatted =
      count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, "")}K` : String(count);

    return { subscribers: formatted };
  } catch {
    return null;
  }
}
