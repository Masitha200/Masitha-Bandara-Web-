"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { createClient, type User } from "@supabase/supabase-js";
import { ArrowUpRight, Close, Menu, YouTube } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/content";

const nav = [
  { href: "/series", label: "Series" },
  { href: "/notes", label: "Notes" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type SiteHeaderProps = {
  supabaseUrl?: string;
  supabaseKey?: string;
};

export function SiteHeader({ supabaseUrl = "", supabaseKey = "" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const supabase = useMemo(() => {
    if (!supabaseUrl || !supabaseKey) return null;
    return createClient(supabaseUrl, supabaseKey);
  }, [supabaseUrl, supabaseKey]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-ink text-paper transition-transform duration-300 group-hover:-rotate-3"
          >
            <span className="font-serif text-[17px] leading-none">M</span>
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rust ring-2 ring-paper" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-medium tracking-tight">
              Masitha Bandara
            </span>
            <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
              Advanced IT
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-[13.5px] transition-colors ${
                isActive(item.href)
                  ? "text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
              {isActive(item.href) ? (
                <span className="absolute inset-x-3.5 -bottom-px h-px bg-rust" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link
              href="/account"
              className="hidden items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-[13px] transition-colors hover:border-rust sm:inline-flex"
            >
              {(user.user_metadata?.avatar_url as string | undefined) ||
              (user.user_metadata?.picture as string | undefined) ? (
                <img
                  src={
                    (user.user_metadata?.avatar_url as string | undefined) ||
                    (user.user_metadata?.picture as string | undefined)
                  }
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-6 w-6 rounded-full object-cover"
                />
              ) : (
                <span className="grid h-6 w-6 place-items-center rounded-full bg-rust/15 font-mono text-[11px] font-semibold text-rust">
                  {(
                    (user.user_metadata?.full_name as string | undefined) ||
                    user.email ||
                    "S"
                  )
                    .slice(0, 1)
                    .toUpperCase()}
                </span>
              )}
              <span className="max-w-[7rem] truncate font-medium">
                {(
                  (user.user_metadata?.full_name as string | undefined) ||
                  (user.user_metadata?.name as string | undefined) ||
                  user.email?.split("@")[0] ||
                  "Profile"
                ).split(" ")[0]}
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/account"
                className="hidden rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors hover:text-ink sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                href="/account?mode=signup"
                className="btn btn-outline btn-sm hidden sm:inline-flex"
              >
                Sign up
              </Link>
            </>
          )}
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            <YouTube className="h-4 w-4" />
            Subscribe
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink md:hidden"
          >
            {open ? <Close className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper md:hidden"
        >
          <nav className="shell flex flex-col py-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-line/70 py-3.5 text-[15px] last:border-0 ${
                  isActive(item.href) ? "text-rust" : "text-ink"
                }`}
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
            ))}
            <a
              href={site.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-4"
            >
              <YouTube className="h-4 w-4" />
              Subscribe on YouTube
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {user ? (
              <Link
                href="/account"
                onClick={() => setOpen(false)}
                className="btn btn-outline btn-sm mt-2 justify-center"
              >
                Open your account
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="btn btn-outline btn-sm justify-center"
                >
                  Sign in
                </Link>
                <Link
                  href="/account?mode=signup"
                  onClick={() => setOpen(false)}
                  className="btn btn-outline btn-sm justify-center"
                >
                  Sign up
                </Link>
              </div>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
