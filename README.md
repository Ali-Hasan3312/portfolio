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

## Contact form

The two-step form opens the visitor's email app with the message pre-filled (no backend needed).
To receive submissions directly, wire `submit()` in `src/components/Contact.tsx` to a service such as Resend or Formspree.
