import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Sinhala, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ChristmasEffects } from "@/components/christmas-effects";
import { site } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  weight: ["400", "500", "600"],
  subsets: ["sinhala"],
  variable: "--font-sinhala",
  display: "swap",
});

const baseUrl = "https://masithabandara.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: baseUrl }],
  creator: site.name,
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ??
      "YfemsE8oWOHgztOMZhXp3tVXa79I2PNkZV2Ci4zXRFc",
  },
  keywords: [
    "Masitha Bandara",
    "advanced IT",
    "machine learning",
    "Python",
    "web development",
    "computer science",
    "Sinhala tech",
    "programming Sinhala",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#101113" },
  ],
};

const themeScript = `(function(){try{var stored=localStorage.getItem("theme");var dark=stored?stored==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(dark){document.documentElement.classList.add("dark");}}catch(e){}})();`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: baseUrl,
  jobTitle: "Technology educator",
  description: site.description,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: site.education.university,
  },
  sameAs: site.socials.map((social) => social.href),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: baseUrl,
  description: site.description,
  inLanguage: "en",
  author: { "@type": "Person", name: site.name },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${baseUrl}/series?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrains.variable} ${sinhala.variable} h-full`}
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ChristmasEffects />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader
          supabaseUrl={process.env.SUPABASE_URL?.trim() ?? ""}
          supabaseKey={process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ?? ""}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
      </body>
    </html>
  );
}
