import Link from "next/link";
import { ArrowUpRight, socialIcons } from "@/components/icons";
import { getCurrentYear } from "@/lib/format";
import { site } from "@/lib/content";

const wordmarkMask = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 160" preserveAspectRatio="none"><text x="0" y="140" fill="#fff" font-family="Georgia, Times New Roman, serif" font-size="158" letter-spacing="-6">Masitha Bandara</text></svg>',
)}")`;

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/series", label: "Video series" },
      { href: "/series/machine-learning", label: "Lesson notes" },
      { href: "/resources", label: "Free resources" },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/about", label: "About Masitha" },
      { href: "/contact", label: "Contact" },
      { href: "/#method", label: "How I teach" },
      { href: "/admin", label: "Admin" },
    ],
  },
];

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-24 border-t border-line">
      <div className="shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-ink text-paper">
                <span className="font-serif text-[17px] leading-none">M</span>
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rust ring-2 ring-paper" />
              </span>
              <span className="text-[15px] font-medium tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              New videos every other week
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink/80 transition-colors hover:text-rust"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              Follow
            </h3>
            <ul className="mt-4 space-y-2.5">
              {site.socials.map((social) => {
                const Icon =
                  socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-ink/80 transition-colors hover:text-rust"
                    >
                      {Icon ? <Icon className="h-4 w-4 text-muted" /> : null}
                      {social.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All lessons, one idea at a
            time.
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em]">
            Built with Next.js · Tailwind CSS · TypeScript
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 h-[clamp(3rem,12vw,10rem)] w-full select-none bg-ink/10"
          style={{
            maskImage: wordmarkMask,
            WebkitMaskImage: wordmarkMask,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </div>
    </footer>
  );
}
