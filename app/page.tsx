import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Play,
  Sparkle,
  YouTube,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SeriesCard } from "@/components/series-card";
import { VideoCard } from "@/components/video-card";
import { formatDate } from "@/lib/format";
import { getAllSyncedSeries, getChannelStats, getLatestVideos } from "@/lib/youtube";
import { resources, site } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: "Masitha Bandara | Machine Learning, Python & IT in Sinhala",
  },
  description:
    "Masitha Bandara teaches machine learning, Python, web development and computer science through free Sinhala and English lessons, code examples and downloadable resources.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Masitha Bandara | Machine Learning, Python & IT in Sinhala",
    description:
      "Masitha Bandara teaches machine learning, Python and computer science through free Sinhala and English lessons.",
    type: "website",
    url: "/",
  },
};

const topics = [
  "Machine learning",
  "Artificial intelligence",
  "Deep learning",
  "Python",
  "Google Colab",
  "Data science",
  "Sinhala + English",
];

const method = [
  {
    title: "Intuition before syntax",
    body: "You should be able to explain a concept in plain language before you write a line of code. Every lesson starts with the mental model, then the implementation.",
  },
  {
    title: "Real work, actually finished",
    body: "Every series is built around doing, not just watching. Pause the video, open a notebook and finish the task before moving to the next episode.",
  },
  {
    title: "Honest trade-offs",
    body: "No “best language” arguments. We talk about when a tool fits, what it costs, and what you give up. That is the part that survives outside the classroom.",
  },
];

export default async function HomePage() {
  const [{ videos, live }, syncedSeries, channelStats] = await Promise.all([
    getLatestVideos(3),
    getAllSyncedSeries(),
    getChannelStats(),
  ]);
  const syncedTotalLessons = syncedSeries.reduce(
    (sum, item) => sum + item.lessons.length,
    0,
  );
  const stats = [
    { value: String(syncedTotalLessons), label: "Episodes published" },
    { value: String(syncedSeries.length), label: "Active series" },
    { value: "2", label: "Languages, one goal" },
  ];
  const featured = syncedSeries.filter((item) => item.featured);
  const others = syncedSeries.filter((item) => !item.featured);
  const hasSmallerSeries = featured.length > 1 || others.length > 0;
  const heroVideo = videos[0];
  const leadSeries = featured[0] ?? syncedSeries[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-rust/10 blur-3xl" />
        <div className="shell grid gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:pb-24">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">
                <span className="tick" />
                New series · Machine Learning
              </p>
              {channelStats?.subscribers && (
                <a
                  href={site.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill border-rust/40 bg-rust/15 px-3 py-1 text-ink transition-colors hover:border-rust hover:bg-rust/25"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff0033]" />
                  <YouTube className="h-3.5 w-3.5 text-[#ff0033]" />
                  <span className="font-semibold">{channelStats.subscribers}</span>
                  <span className="text-muted">subscribers</span>
                </a>
              )}
            </div>

            <h1 className="mt-5 text-[clamp(2.9rem,2rem+4.6vw,5.4rem)] leading-[0.94] tracking-[-0.035em]">
              Learn how it
              <br />
              <span className="text-rust">actually</span> works.
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[17px]">
              Advanced IT, explained from first principles — machine learning,
              Python, the web and computer science. Video series on YouTube,
              deeper notes and code right here.
            </p>

            <p className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="font-display text-[19px] text-ink">
                Deep tech, simple widihata.
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Sinhala + English
              </span>
            </p>

            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <GraduationCap className="h-3.5 w-3.5 text-rust" />
              Computer Science undergraduate · {site.education.university}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/series" className="btn btn-primary">
                Start with a series
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={site.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <YouTube className="h-4 w-4" />
                Watch on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[26px] leading-none">
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Latest video */}
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div className="pointer-events-none absolute -left-10 top-8 hidden h-44 w-44 rounded-full bg-sage/20 blur-3xl sm:block" />
            <div className="pointer-events-none absolute -bottom-8 right-0 hidden h-40 w-40 rounded-full bg-rust/15 blur-3xl sm:block" />

            <a
              href={heroVideo.url}
              target="_blank"
              rel="noreferrer"
              className="card group relative block -rotate-[1.1deg] overflow-hidden shadow-[var(--shadow-soft)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                <Image
                  src={heroVideo.thumbnail ?? `https://i.ytimg.com/vi/${heroVideo.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />

                <div className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-rust">
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                </div>

                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/85">
                  <span className="rounded-full border border-white/25 bg-black/25 px-2.5 py-1 backdrop-blur-sm">
                    Latest video
                  </span>
                  <span>{formatDate(heroVideo.published)}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="line-clamp-2 font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.06] text-white">
                    {heroVideo.title}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/70">
                    {featured[0]?.title} · {featured[0]?.lessons.length} episodes
                  </p>
                </div>

                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-ink shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5" />
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Watch the latest
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    Machine Learning masterclass
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-rust">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>

            <div className="absolute -bottom-6 -left-3 hidden w-[15.5rem] rotate-[1.5deg] rounded-2xl border border-line bg-surface p-3.5 shadow-[var(--shadow-soft)] sm:block">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                <span>Playlist</span>
                <span className="text-rust">Ongoing</span>
              </div>
              <p className="mt-1 font-display text-[1.15rem]">
                {featured[0]?.title}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-rust"
                  style={{
                    width: `${
                      ((featured[0]?.lessons.length ?? 0) /
                        (featured[0]?.totalPlanned ?? 50)) *
                      100
                    }%`,
                  }}
                />
              </div>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                {featured[0]?.lessons.length} of {featured[0]?.totalPlanned}{" "}
                episodes live
              </p>
            </div>

            <div className="absolute -right-2 -top-4 rotate-[2deg] rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted shadow-sm">
              Sinhala + English
            </div>
          </div>
        </div>
      </section>

      {/* Topics marquee */}
      <div className="border-y border-line bg-paper-deep/40 py-4">
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {topics.map((topic) => (
                  <span key={`${copy}-${topic}`} className="flex items-center">
                    <span className="px-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                      {topic}
                    </span>
                    <Sparkle className="h-3 w-3 text-rust/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Series */}
      <section className="shell py-20 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="01 — Video series"
            title={
              <>
                Pick a path, <span className="text-rust">go deep.</span>
              </>
            }
            description="Structured series, not random uploads. Each one builds from the first principle to something you can actually ship."
            href="/series"
            linkLabel="All series"
          />
        </Reveal>

        <div className={`mt-8 grid gap-4 ${hasSmallerSeries ? "lg:grid-cols-12" : ""}`}>
          <Reveal className={hasSmallerSeries ? "lg:col-span-7" : ""}>
            <SeriesCard series={featured[0]} index={0} variant="feature" />
          </Reveal>
          {featured.length > 1 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-2">
              {featured.slice(1).map((item, index) => (
                <Reveal key={item.slug} delay={80 * (index + 1)}>
                  <SeriesCard series={item} index={syncedSeries.indexOf(item)} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>

        {others.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {others.map((item, index) => (
              <Reveal key={item.slug} delay={60 * index}>
                <SeriesCard series={item} index={syncedSeries.indexOf(item)} />
              </Reveal>
            ))}
          </div>
        ) : null}
      </section>

      {/* Latest videos */}
      <section className="border-y border-line bg-paper-deep/40 py-20 md:py-24">
        <div className="shell">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">
                <span className="tick" />
                Fresh from the channel
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,1.4rem+2vw,3rem)] leading-[1.05]">
                Latest on <span className="text-rust">YouTube.</span>
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    live ? "bg-sage" : "bg-gold"
                  }`}
                />
                {live
                  ? "Live from the channel feed — updates automatically."
                  : "Channel feed preview — connect your handle to pull real uploads."}
              </p>
            </div>
            <a
              href={site.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm self-start sm:self-auto"
            >
              <YouTube className="h-4 w-4" />
              Subscribe
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {videos.map((video, index) => (
              <Reveal key={video.id} delay={70 * index}>
                <VideoCard video={video} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Method */}
      <section id="method" className="shell py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">
                <span className="tick" />
                02 — Method
              </p>
              <h2 className="mt-4 text-[clamp(2.2rem,1.6rem+2.6vw,3.5rem)] leading-[0.98]">
                No shortcuts.
                <br />
                <span className="text-rust">No hand-waving.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
                Most tutorials teach you to copy. These series teach you to
                reason — so the next problem you meet is not a new problem.
              </p>
              <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
                <p className="font-display text-[21px] leading-snug text-ink">
                  “If you can explain it simply, you can build it reliably.”
                </p>
                <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                  The rule every lesson starts with
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            {method.map((item, index) => (
              <Reveal key={item.title} delay={60 * index}>
                <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7 last:border-b">
                  <span className="font-mono text-[11px] text-rust">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.35rem] leading-tight">{item.title}</h3>
                    <p className="mt-2 max-w-lg text-[14.5px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lesson notes */}
      <section className="border-t border-line bg-paper-deep/30 py-20 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              03 — Lesson notes
            </p>
            <h2 className="mt-4 text-[clamp(2rem,1.6rem+2vw,3.2rem)] leading-[1.02]">
              The video, <span className="text-rust">then the details.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-muted">
              Every lesson can carry written notes, diagrams and PDFs, published
              right under the video. Read them free — no account, no email gate.
            </p>
            <Link
              href={`/series/${leadSeries.slug}`}
              className="btn btn-outline btn-sm mt-6"
            >
              Open the {leadSeries.title} series
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {leadSeries.lessons.slice(0, 4).map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={`/series/${leadSeries.slug}/${lesson.slug}`}
                  className="group flex items-start gap-4 py-5 sm:gap-5"
                >
                  <span className="mt-0.5 w-8 shrink-0 font-mono text-[11px] text-rust">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15.5px] font-medium leading-snug transition-colors group-hover:text-rust">
                      {lesson.title}
                    </span>
                    <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                      Watch · read the notes · try it yourself
                    </span>
                  </span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Resources */}
      <section className="shell py-20 md:py-24">
        <Reveal>
          <div className="card grain grid gap-8 overflow-hidden p-6 md:grid-cols-[1fr_1.05fr] md:p-10">
            <div className="relative z-10">
              <p className="eyebrow">
                <span className="tick" />
                04 — Free resources
              </p>
              <h2 className="mt-4 text-[clamp(2rem,1.6rem+1.8vw,2.9rem)] leading-[1.02]">
                Take the code <span className="text-rust">with you.</span>
              </h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
                Starter files, checklists and cheat sheets from the lessons. No
                signup, no email gate — download and get on with it.
              </p>
              <Link href="/resources" className="btn btn-outline btn-sm mt-6">
                Browse all resources
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="relative z-10 grid gap-2.5 sm:grid-cols-2">
              {resources.slice(0, 4).map((resource) => (
                <a
                  key={resource.slug}
                  href={resource.file}
                  download
                  className="group flex flex-col justify-between rounded-xl border border-line bg-paper/60 p-3.5 transition-colors hover:border-line-strong hover:bg-paper"
                >
                  <span className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {resource.type}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-4 text-[13.5px] font-medium leading-snug">
                    {resource.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="shell pb-4 md:pb-8">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] bg-[#15161a] px-6 py-14 text-[#f5f1e8] md:px-14 md:py-20">
            <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[#e0835d]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 right-24 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative z-10 max-w-2xl">
              <p className="eyebrow text-white/55">
                <span className="tick bg-[#e0835d]" />
                Start here
              </p>
              <h2 className="mt-4 text-[clamp(2.2rem,1.6rem+3vw,4rem)] leading-[0.98]">
                Build the version of you
                <br />
                that <span className="text-[#e0835d]">ships.</span>
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
                Pick one series, finish one project, and stop collecting
                tutorials. New lessons every other week — in Sinhala and
                English.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={site.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-[#f5f1e8] text-[#15161a] hover:bg-[#e0835d] hover:text-[#15161a]"
                >
                  <YouTube className="h-4 w-4" />
                  Subscribe on YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/series"
                  className="btn border border-white/25 text-[#f5f1e8] hover:border-white/60 hover:bg-white/5"
                >
                  Browse the series
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35">
                Free forever · No signup · Sinhala + English
              </p>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden md:w-[46%]"
            >
              <img
                src="/images/masitha-bandara.jpg"
                alt=""
                className="h-full w-full object-cover object-top opacity-40 mix-blend-luminosity md:opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#15161a] via-[#15161a]/65 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15161a] via-transparent to-[#15161a]/50" />
              <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full border border-white/15 bg-[#15161a]/80 px-3 py-1.5 backdrop-blur-sm">
                <YouTube className="h-4 w-4 text-[#ff0033]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                  YouTube
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
