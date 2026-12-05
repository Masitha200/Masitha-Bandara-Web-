"use client";

import { useActionState } from "react";
import { Lock } from "@/components/icons";
import { loginAction, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = {};

const fieldClass =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

const labelClass =
  "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted";

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="admin-username" className={labelClass}>
          Username
        </label>
        <input
          id="admin-username"
          name="username"
          type="text"
          autoComplete="username"
          defaultValue="masitha"
          className={fieldClass}
          required
        />
      </div>

      <div>
        <label htmlFor="admin-passcode" className={labelClass}>
          Passcode
        </label>
        <input
          id="admin-passcode"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Your admin passcode"
          className={fieldClass}
          required
        />
      </div>

      {state.error ? (
        <p
          role="alert"
          className="rounded-xl border border-rust/30 bg-rust/5 px-3.5 py-2.5 text-sm text-rust"
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Lock className="h-4 w-4" />
        {pending ? "Checking…" : "Sign in to admin"}
      </button>

      <p className="text-[12px] leading-relaxed text-muted">
        No email or account. One username and one passcode, stored only on the
        server. Visitors never need to sign in to read your notes.
      </p>
    </form>
  );
}
