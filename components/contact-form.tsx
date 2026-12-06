"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "@/components/icons";

type ContactFormProps = {
  email: string;
};

const fieldClass =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink sm:text-[15px]";

const labelClass =
  "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted";

export function ContactForm({ email }: ContactFormProps) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "General question");
    const message = String(data.get("message") ?? "").trim();

    if (!name || !from || !message) {
      setError("Please fill in your name, email and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
      setError("That email address does not look quite right.");
      return;
    }

    setError(null);

    const subject = `[Website] ${topic} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${from}`,
      `Topic: ${topic}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${email}`}
          className="inline-flex max-w-full items-center gap-2 break-all rounded-full border border-line px-3.5 py-2 text-sm transition-colors hover:border-ink sm:break-normal"
        >
          <Mail className="h-4 w-4 text-rust" />
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink"
          aria-label="Copy email address"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Your name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Nimal Perera"
              className={fieldClass}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={fieldClass}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="topic" className={labelClass}>
            What is this about?
          </label>
          <select id="topic" name="topic" className={fieldClass} defaultValue="General question">
            <option>General question</option>
            <option>Series suggestion</option>
            <option>Collaboration</option>
            <option>Speaking / workshop</option>
            <option>Something about a lesson</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell me what you are working on, or what you would like covered."
            className={`${fieldClass} resize-y`}
            required
          />
        </div>

        {error ? (
          <p className="rounded-xl border border-rust/30 bg-rust/5 px-3.5 py-2.5 text-sm text-rust">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-primary">
            Send message
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <p className="max-w-xs text-[12.5px] leading-relaxed text-muted">
            This opens your email app with the message ready to send. Nothing is
            stored on this server.
          </p>
        </div>

        {sent ? (
          <p className="rounded-xl border border-sage/30 bg-sage/5 px-3.5 py-2.5 text-sm text-sage">
            Your email app should have opened. If it did not, email me directly
            at {email}.
          </p>
        ) : null}
      </form>
    </div>
  );
}
