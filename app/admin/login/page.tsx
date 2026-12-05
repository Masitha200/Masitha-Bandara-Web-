import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "@/components/icons";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { adminCredentialsConfigured } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="shell flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
      <div className="w-full max-w-md">
        <p className="eyebrow">
          <span className="tick" />
          Private area
        </p>
        <h1 className="mt-4 text-[clamp(2.1rem,1.7rem+2vw,3rem)] leading-[1] tracking-[-0.03em]">
          Admin <span className="text-rust">access.</span>
        </h1>
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
          Sign in to add text, images and PDFs to any lesson. Public visitors can
          read the notes without an account.
        </p>

        <div className="card mt-7 p-6 md:p-7">
          {adminCredentialsConfigured() ? (
            <AdminLoginForm />
          ) : (
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-[14px] font-medium">
                  Admin access is not configured yet.
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  Add <code className="font-mono text-[12px]">ADMIN_USERNAME</code>,{" "}
                  <code className="font-mono text-[12px]">ADMIN_PASSWORD</code> and{" "}
                  <code className="font-mono text-[12px]">ADMIN_SESSION_SECRET</code>{" "}
                  to <code className="font-mono text-[12px]">.env.local</code>, then
                  restart the server.
                </p>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to the site
        </Link>
      </div>
    </section>
  );
}
