import type { Metadata } from "next";
import { AccountClient } from "@/components/account-client";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in or create your student profile.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  const supabaseUrl = process.env.SUPABASE_URL?.trim() ?? "";
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  return (
    <section className="shell pb-20 pt-12 md:pt-16">
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow">
          <span className="tick" />
          Student area
        </p>
        <h1 className="mt-4 text-[clamp(2.2rem,1.7rem+2.4vw,3.6rem)] leading-[0.98] tracking-[-0.03em]">
          Your <span className="text-rust">profile.</span>
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          Sign in or create a free account to personalize your learning
          experience.
        </p>
      </div>

      <AccountClient supabaseUrl={supabaseUrl} supabaseKey={supabaseKey} />
    </section>
  );
}
