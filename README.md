# FILMFORGE — Made to Make an Impact.

Cinematic landing page for FILMFORGE, an AI-powered video production studio.
Built with React 19, Vite, Framer Motion, Lenis smooth scrolling and Lucide icons.
No paid APIs or subscriptions are needed.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel).

## Where to edit things

| What | File |
|---|---|
| Phone, email, location, role, social links | `src/config/site.js` → `contact`, `social` |
| Enquiry form endpoint | `src/config/site.js` → `enquiry.endpoint` |
| Showreel video + poster | `src/config/site.js` → `showreel` |
| Portfolio projects, categories, videos, posters | `src/data/projects.js` |
| Services, differentiators, process, industries, form dropdowns | `src/data/content.js` |
| Colours, type, spacing (design tokens) | `src/styles/global.css` (`:root`) |
| SEO title / description / social preview | `index.html` |

Empty values (`''`) are **hidden** on the site. No placeholder phone number, email or social link is ever shown.

## Logo

- The original artwork lives at `brand-source/filmforge-logo-original.png`. It is not deployed.
- `npm run brand` generates the web versions in `public/brand/`: full logo, emblem, wordmark, favicons and OG image. It only crops and resizes. Nothing is redrawn.
- If you get a higher-resolution or transparent PNG of the same logo, replace the source file and run `npm run brand` again.

## Adding real videos

1. Put files in `public/media/` (e.g. `public/media/showreel.mp4`, `public/media/skyline.jpg`) or use hosted MP4 URLs.
2. Showreel: set `showreel.src: 'media/showreel.mp4'` and optionally `showreel.poster`.
3. Portfolio: in `src/data/projects.js`, set each project's `video`, `poster`, `title`, `summary`, and set `demo: false`.
   Delete the demo entries you don't need. Filter counts update automatically, and empty categories are disabled.

Until a `video` is set, the player shows a generated animation clearly labelled **"Demo placeholder · not client work"**.
If a video path is wrong, the player says so instead of failing silently.

## Connecting the enquiry form

The form validates every field. Until an endpoint is configured it shows
**"Your enquiry has not been sent"** and never shows a fake success message.

To go live, for example with Formspree (free tier):

1. Create a form at formspree.io and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Set `enquiry.endpoint` in `src/config/site.js` to that URL.
3. Rebuild and deploy, then send a test enquiry.

Any service that accepts a JSON `POST` works, such as Getform, Basin or your own API.
Success is shown only when the server returns a 2xx response.
Don't put secret API keys in frontend code. Use a service with a public form endpoint, or your own serverless function.
A hidden honeypot field filters basic spam bots.

## Accessibility & performance

- Respects `prefers-reduced-motion`: shorter intro, no smooth-scroll hijack, no particles or ambient motion.
- The custom cursor and magnetic buttons apply only to mouse users. Touch devices use native scrolling.
- Keyboard-accessible navigation, filters, accordions and the modal (focus trap, Esc to close). Includes a skip link.
- Canvas effects pause when off-screen or in a background tab. Device pixel ratio is capped at 1.5.
- Fonts are self-hosted with Fontsource. The video modal is lazy-loaded.
