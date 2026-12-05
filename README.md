# Masitha Bandara — Advanced IT

A modern home for a YouTube education channel: structured video series, lesson
pages, long-form notes, downloadable resources and a contact page.

Built with **Next.js 16 (App Router, Cache Components)**, **React 19**,
**TypeScript**, **Tailwind CSS 4** and **motion-free CSS**. No neon, no heavy
animation library — warm paper tones, editorial serif headings and quiet
micro-interactions.

---

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### One-click start (Windows)

Double-click **`start-site.cmd`** in this folder (or the **Masitha Bandara
Website** shortcut on the desktop). It starts the server and opens the site.
Keep the window open while you use it; close it to stop the server.

If the browser ever shows `ERR_CONNECTION_REFUSED`, the server is simply not
running — start it again with the launcher.

Production build:

```bash
npm run build
npm start
```

---

## 1. Connect the YouTube channel

The home page automatically shows your latest uploads. It works with the public
YouTube RSS feed — **no API key needed** — as long as it knows your channel.

Copy `.env.example` to `.env.local` and set one of these:

```env
# Recommended: just the handle
YOUTUBE_HANDLE=@yourhandle

# Or the channel ID (takes priority)
YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxxxxxxxx

# Optional: use the YouTube Data API (falls back to RSS if it fails)
YOUTUBE_API_KEY=...
```

The feed is cached for a few hours (`cacheLife("hours")` in
`lib/youtube.ts`), so it stays fast without hammering YouTube.

Unconnected, the site shows a designed **preview** instead of broken cards.

## 2. Add or edit series and lessons

All editorial content lives in **`lib/content.ts`**:

- `site` — name, tagline, email, YouTube URL, socials, education, stats
- `series` — every series, level, category, accent and its lessons
- `resources` — downloadable files

The About portrait lives at **`public/images/masitha-bandara.jpg`** — replace
that file to update the photo (a 4:5 portrait works best).

A lesson looks like this:

```ts
{
  slug: "variables-types-input",
  number: 2,
  title: "Variables, types & input",
  summary: "One sentence about the lesson.",
  duration: "18:05",
  takeaways: ["Point one", "Point two"],
  videoId: "dQw4w9WgXcQ",  // optional — embeds the video on the lesson page
  code: { language: "python", label: "example.py", body: "..." },
}
```

- Without `videoId`, the lesson page shows a styled “Watch on YouTube” panel
  that links to the channel.
- Series with `featured: true` appear in the home page bento grid.
- Status is `Completed`, `Ongoing` or `Upcoming`.

## 3. Resources

Drop files into **`public/resources/`** and register them in the `resources`
array. Links use the `download` attribute, so the browser saves the file.

## 4. Lesson notes (Supabase + admin)

Each lesson can have its own notes — plain text, images and PDFs — stored in
Supabase and rendered under the video on the public lesson page.

**Data:** table `public.lesson_notes` (`lesson_key` primary key, `blocks` JSONB,
`updated_at`). **Files:** storage bucket `lesson-notes` (public read, 25 MB
limit; PNG/JPG/WebP/GIF/PDF only). Visitors can read; only an admin can write.

Environment (server-only — do not prefix these with `NEXT_PUBLIC_`):

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_PUBLISHABLE_KEY=...
SUPABASE_SECRET_KEY=...
SUPABASE_STORAGE_BUCKET=lesson-notes

ADMIN_USERNAME=masitha
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
```

- Admin sign-in: **`/admin/login`** — username + passcode, no email and no
  visitor accounts. The session is an HttpOnly, HMAC-signed cookie.
- Admin dashboard: **`/admin`** — every lesson, with an editor at
  `/admin/notes/[series]/[lesson]`.
- Uploads go straight from the browser to Supabase Storage using short-lived
  signed upload URLs, so file size is not limited by the Next.js server action
  body limit.
- Saving a note calls `updateTag()` so the public lesson refreshes immediately.

The admin passcode and session secret must be changed before deploying. Generate
a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 5. Contact form

The form opens the visitor’s email app with a pre-filled message (`mailto:`).
Nothing is stored on the server, and no third-party service is required. Change
the address in `site.email` inside `lib/content.ts`.

If you later want server-side delivery, add a `resend` key and a server action —
the form component is isolated in `components/contact-form.tsx`.

## 6. Design system

- Tokens are CSS variables in `app/globals.css` (light + dark).
- `--rust`, `--sage`, `--gold`, `--plum`, `--ocean`, `--slate` are the only
  accents — muted, never neon.
- Headings use **Newsreader** (upright, no script/italic styling), body uses
  **Inter**, code uses **JetBrains Mono**, and Sinhala copy falls back to
  **Noto Sans Sinhala** (all self-hosted via `next/font`).
- `.art` gradients + grain, `.card`, `.pill`, `.reveal` and the marquee are
  defined once and reused.
- Dark mode is class-based and remembered in `localStorage`.
- Reduced-motion preferences are respected everywhere.

## 7. Deploy

Any host that runs Next.js works (Vercel is the simplest). Set the same
environment variables in the host dashboard. The public origin
(`https://masithabandara.vercel.app`) is used for canonical URLs, Open Graph,
`sitemap.xml` and `robots.txt`.

---

## Project structure

```text
app/
  page.tsx                     home
  series/page.tsx              all series (search + filter)
  series/[slug]/page.tsx       series + curriculum + progress
  series/[slug]/[lesson]/      lesson page (video, notes, code, prev/next)
  admin/login/page.tsx         admin sign-in (username + passcode)
  admin/(protected)/           admin dashboard + note editor
  resources/page.tsx           downloads
  about/page.tsx
  contact/page.tsx
  layout.tsx                   fonts, header, footer, metadata, JSON-LD
  globals.css                  design tokens + components
  opengraph-image.tsx          generated social card
  sitemap.ts / robots.ts       SEO
components/
  admin/                       login form + note block editor
  lesson-notes.tsx             public note renderer
  ...                          header, cards, progress, code block
lib/
  content.ts                   all series, lessons, resources
  youtube.ts                   YouTube API / RSS with graceful fallback
  supabase.ts                  server-only Supabase clients + bucket config
  notes.ts                     note block types + validation
  notes-server.ts              cached note reads
  admin-auth.ts                signed admin session + credentials
  format.ts                    dates, durations
public/resources/              downloadable starter files
```

## Progress tracking

Lesson progress is stored in `localStorage` under `mb:progress:v1` and shared
across components with a custom event. No account, no backend, no tracking —
and it resets if the visitor clears site data.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
