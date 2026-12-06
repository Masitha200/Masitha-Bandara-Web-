"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient, type User } from "@supabase/supabase-js";
import { ArrowRight, Check } from "@/components/icons";

type AccountClientProps = {
  supabaseUrl: string;
  supabaseKey: string;
};

export function AccountClient({ supabaseUrl, supabaseKey }: AccountClientProps) {
  const supabase = useMemo(() => {
    if (!supabaseUrl || !supabaseKey) return null;
    return createClient(supabaseUrl, supabaseKey);
  }, [supabaseUrl, supabaseKey]);

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;

    setError(null);
    setMessage(null);
    setSubmitting(true);

    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name.trim() || "Student" },
          },
        });
        if (signUpError) {
          setError(signUpError.message);
        } else {
          setMessage(
            "Account created! Check your email to confirm, or sign in if confirmation is disabled.",
          );
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) {
          setError(signInError.message);
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    if (!supabase) return;
    setError(null);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/account`,
      },
    });
    if (oauthError) setError(oauthError.message);
  }

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
  }

  if (!supabase) {
    return (
      <div className="card p-6 text-[14.5px] text-muted">
        Supabase is not configured on the server yet.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="card p-8 text-[14.5px] text-muted">
        Loading your profile...
      </div>
    );
  }

  if (user) {
    const fullName =
      (user.user_metadata?.full_name as string | undefined) ||
      (user.user_metadata?.name as string | undefined) ||
      user.email?.split("@")[0] ||
      "Student";
    const avatarUrl =
      (user.user_metadata?.avatar_url as string | undefined) ||
      (user.user_metadata?.picture as string | undefined);

    return (
      <div className="space-y-6">
        <div className="card p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={fullName}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-rust/30"
                />
              ) : (
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-rust/15 font-display text-[26px] text-rust ring-2 ring-rust/20">
                  {fullName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Student Profile
                </p>
                <h2 className="mt-1 text-[1.6rem] leading-tight">{fullName}</h2>
                <p className="text-[13.5px] text-muted">{user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="btn btn-outline text-[13px]"
            >
              Sign out
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/series" className="card card-hover group p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-rust">
              Continue learning
            </p>
            <h3 className="mt-2 text-[1.25rem]">Browse Video Series</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              Pick up where you left off, read lesson notes, and mark episodes
              complete.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
              Go to series
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link href="/resources" className="card card-hover group p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
              Study materials
            </p>
            <h3 className="mt-2 text-[1.25rem]">Cheatsheets &amp; Resources</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              Downloadable PDFs, notebooks, and reference guides for every
              topic.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
              Open resources
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card mx-auto max-w-md p-6 md:p-8">
      <div className="flex gap-2 rounded-full border border-line bg-paper-deep p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
            setMessage(null);
          }}
          className={`flex-1 rounded-full py-2 text-[13px] font-medium transition-colors ${
            mode === "login"
              ? "bg-surface text-ink shadow-sm"
              : "text-muted hover:text-ink"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError(null);
            setMessage(null);
          }}
          className={`flex-1 rounded-full py-2 text-[13px] font-medium transition-colors ${
            mode === "signup"
              ? "bg-surface text-ink shadow-sm"
              : "text-muted hover:text-ink"
          }`}
        >
          Create account
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masitha Bandara"
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-base outline-none focus:border-rust sm:text-[14px]"
            />
          </div>
        )}

        <div>
          <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-base outline-none focus:border-rust sm:text-[14px]"
          />
        </div>

        <div>
          <label className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-base outline-none focus:border-rust sm:text-[14px]"
          />
        </div>

        {error && (
          <p className="rounded-xl border border-rust/30 bg-rust/10 px-3.5 py-2.5 text-[13px] text-rust">
            {error}
          </p>
        )}

        {message && (
          <p className="flex items-start gap-2 rounded-xl border border-sage/30 bg-sage/10 px-3.5 py-2.5 text-[13px] text-sage">
            <Check className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{message}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full justify-center"
        >
          {submitting
            ? "Please wait..."
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-line" />
          <span className="mx-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            or
          </span>
          <div className="flex-grow border-t border-line" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn btn-outline w-full justify-center gap-2.5"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Continue with Google
        </button>
      </form>
    </div>
  );
}
