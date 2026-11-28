# Ali Hasan — Portfolio

Next.js 16 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · Three.js · Lenis

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit content

All text (bio, services, projects, experience, skills, contact details) lives in `src/lib/data.ts`.
The resume download is `public/Ali_Hasan_Resume.pdf`.

## Before deploying

Set your real domain so canonical URLs, sitemap and social previews are correct:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

(on Vercel: Project → Settings → Environment Variables). Then submit `https://your-domain.com/sitemap.xml` in Google Search Console.

## SEO included

- Full metadata (title template, description, keywords, canonical, Open Graph, Twitter card, robots)
- Generated Open Graph image (`src/app/opengraph-image.tsx`)
- JSON-LD structured data: `Person`, `WebSite`, `ProfilePage`
- `sitemap.xml`, `robots.txt`, web manifest, SVG favicon
- All content server-rendered (statically prerendered), semantic headings with a single `h1`, skip link, reduced-motion support

## Contact form (Resend)

Submissions POST to `src/app/api/contact/route.ts`, which validates the input server-side and emails it to
`CONTACT_TO_EMAIL` via Resend (Reply-To is set to the visitor, so you can just hit reply).
Includes a honeypot spam trap and a basic per-IP rate limit (5 per 10 min).

Required environment variables (see `.env.example`; real values live in the git-ignored `.env`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (server-only) |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered |
| `RESEND_FROM` | Sender. `onboarding@resend.dev` works until you verify your own domain in Resend |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO |

`.env` is not deployed with your code — add the same variables in your hosting provider's settings.
