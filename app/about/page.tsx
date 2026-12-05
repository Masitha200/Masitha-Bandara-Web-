import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code,
  GraduationCap,
  Layers,
  Terminal,
} from "@/components/icons";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Masitha Bandara is a Computer Science undergraduate at London Metropolitan University and teaches advanced IT through structured video series — machine learning, Python, web engineering and computer science, in Sinhala and English.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Depth over hype",
    body: "New tools are interesting, but fundamentals compound. We learn the idea behind the tool so the next framework is a variation, not a restart.",
  },
  {
    title: "Build to understand",
    body: "Reading and watching feel productive. Building exposes what you actually know. Every series ends with something running.",
  },
  {
    title: "No gatekeeping",
    body: "Good explanations should not be hidden behind jargon or a paywall. Lessons are free, notes are free, and the code is yours.",
  },
];

const stack = [
  "Python",
  "NumPy",
  "pandas",
  "scikit-learn",
  "FastAPI",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Git",
  "GitHub Actions",
  "Linux",
  "PostgreSQL",
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              About
            </p>
            <h1 className="mt-4 text-[clamp(2.6rem,1.9rem+3.4vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
              I teach the part
              <br />
              that usually gets <span className="text-rust">skipped.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted">
              I’m Masitha Bandara, a Computer Science undergraduate at{" "}
              <span className="text-ink">London Metropolitan University</span>{" "}
              and a technology educator. I make video series about advanced IT —
              the material that sits between “hello world” and doing the job for
              real. Machine learning, Python, web engineering, computer science.
            </p>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
              This site is the home base for those series: lesson notes, code,
              downloadable resources and longer articles for the ideas that do
              not fit in a video.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 rounded-full bg-rust/15 blur-3xl" />
            <figure className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-paper-deep shadow-[var(--shadow-soft)]">
              <Image
                src="/images/masitha-bandara.jpg"
                alt="Masitha Bandara, Computer Science undergraduate at London Metropolitan University"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 92vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/50" />
              <figcaption className="absolute inset-0 z-10 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                  <span>Masitha Bandara</span>
                  <span>Sri Lanka</span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <p className="font-display text-[1.5rem] leading-tight text-white">
                    Advanced IT,
                    <br />
                    taught properly.
                  </p>
                  <span className="text-right font-mono text-[9px] uppercase tracking-[0.14em] text-white/75">
                    Sinhala
                    <br />+ English
                  </span>
                </div>
              </figcaption>
            </figure>

            <div className="relative z-10 mx-5 -mt-7 rounded-2xl border border-line bg-paper/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rust/10 text-rust">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {site.education.status}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-medium leading-snug">
                    {site.education.degree}
                  </p>
                  <p className="text-[12.5px] text-muted">
                    {site.education.university}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              How I think about teaching
            </p>
            <h2 className="mt-4 text-[clamp(2rem,1.6rem+2vw,3rem)] leading-[1]">
              Three rules,
              <br />
              <span className="text-rust">every lesson.</span>
            </h2>
          </div>
          <div>
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7 last:border-b"
              >
                <span className="font-mono text-[11px] text-rust">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.35rem] leading-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/40 py-20 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              The toolbox
            </p>
            <h2 className="mt-4 text-[clamp(2rem,1.6rem+2vw,3rem)] leading-[1]">
              What we build
              <br />
              <span className="text-rust">with.</span>
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
              Tools change. These are the ones worth knowing deeply — chosen
              because they teach a durable idea, not because they are trending.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                icon: Code,
                title: "Programming",
                items: ["Python", "JavaScript", "TypeScript"],
              },
              {
                icon: Layers,
                title: "Machine learning",
                items: ["NumPy", "pandas", "scikit-learn"],
              },
              {
                icon: Terminal,
                title: "Web & APIs",
                items: ["HTML & CSS", "React", "Next.js", "FastAPI"],
              },
              {
                icon: BookOpen,
                title: "Engineering",
                items: ["Git", "GitHub Actions", "Linux", "PostgreSQL"],
              },
            ].map((group) => (
              <div key={group.title} className="card p-5">
                <div className="flex items-center gap-2 text-rust">
                  <group.icon className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    {group.title}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-[13.5px] text-ink/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="flex flex-col gap-5 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">
              <span className="tick" />
              Work with me
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,1.5rem+1.8vw,2.8rem)] leading-[1.02]">
              Questions, ideas, <span className="text-rust">collaborations.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/contact" className="btn btn-primary btn-sm">
              Get in touch
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={site.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              YouTube
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span key={item} className="pill">
              {item}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
