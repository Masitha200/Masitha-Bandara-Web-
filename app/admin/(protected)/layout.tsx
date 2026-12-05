import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LogOut, Shield } from "@/components/icons";
import { logoutAction } from "@/app/admin/actions";
import { adminLoginName, requireAdmin } from "@/lib/admin-auth";

export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-paper-deep/30">
      <header className="border-b border-line bg-paper/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-ink text-paper">
              <Shield className="h-4.5 w-4.5" />
            </span>
            <div className="leading-tight">
              <p className="text-[14px] font-medium">Lesson notes admin</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Signed in as {adminLoginName()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted transition-colors hover:border-ink hover:text-ink sm:inline-flex"
            >
              View site
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted transition-colors hover:border-rust hover:text-rust"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="shell py-10 md:py-14">{children}</main>
    </div>
  );
}
