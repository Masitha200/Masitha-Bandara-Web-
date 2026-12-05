import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { socialIcons } from "@/components/icons";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about lessons, series suggestions, collaborations or workshops.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-16">
        <p className="eyebrow">
          <span className="tick" />
          Contact
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,1.9rem+3.4vw,4.6rem)] leading-[0.98] tracking-[-0.03em]">
          Say <span className="text-rust">hello.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
          Lesson questions, series suggestions, collaboration ideas — all of it
          is welcome. A real person reads these, so keep it specific.
        </p>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="card p-6 md:p-8">
            <p className="eyebrow">
              <span className="tick" />
              Send a message
            </p>
            <div className="mt-6">
              <ContactForm email={site.email} />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card p-6">
              <h2 className="text-[1.35rem] leading-tight">What to expect</h2>
              <ul className="mt-4 space-y-4 text-[13.5px] leading-relaxed text-muted">
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-rust">01</span>
                  <span>
                    <span className="block font-medium text-ink">
                      Lesson questions
                    </span>
                    I read every one. If it is useful to others, it may become a
                    note or a pinned comment.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-rust">02</span>
                  <span>
                    <span className="block font-medium text-ink">
                      Series suggestions
                    </span>
                    Tell me what you are stuck on and what you have already
                    tried. That is how the next series gets picked.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-rust">03</span>
                  <span>
                    <span className="block font-medium text-ink">
                      Replies
                    </span>
                    Usually within a few working days. For quick questions, a
                    YouTube comment is often faster.
                  </span>
                </li>
              </ul>
            </div>

            <div className="card bg-paper-deep/50 p-6">
              <p className="eyebrow">
                <span className="tick" />
                Direct
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium transition-colors hover:text-rust"
              >
                <Mail className="h-4 w-4 text-rust" />
                {site.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-4">
                {site.socials.map((social) => {
                  const Icon =
                    socialIcons[social.label as keyof typeof socialIcons];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
                    >
                      {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
