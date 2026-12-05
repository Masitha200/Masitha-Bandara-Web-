import { cacheLife } from "next/cache";

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function lessonCountLabel(count: number): string {
  return `${count} ${count === 1 ? "lesson" : "lessons"}`;
}

export function totalDurationLabel(durations: string[]): string {
  const totalSeconds = durations.reduce((sum, value) => {
    const [minutes, seconds] = value.split(":").map(Number);
    if (Number.isNaN(minutes) || Number.isNaN(seconds)) return sum;
    return sum + minutes * 60 + seconds;
  }, 0);

  if (totalSeconds === 0) return "—";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.round((totalSeconds % 3600) / 60);

  if (hours === 0) return `${minutes} min`;
  return minutes === 0 ? `${hours} hr` : `${hours} hr ${minutes} min`;
}
