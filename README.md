# Abdallah Thyab · Engineering portfolio

A Next.js 16 App Router site built with React 19 and TypeScript. The home page connects six engineering disciplines to four case studies, community experience, notes and contact channels. Netlify serves the generated static files.

## Local workflow

Use Node.js 22 to match Netlify. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Before submitting changes, run `npm run typecheck` and `npm run build`. The build generates `out/`, including the sitemap and HTML for every project. Use a static host with clean URLs when testing the export. Netlify maps the project paths to their exported HTML files. Keep the publish directory, Node version and plugin settings in `netlify.toml` in sync with the export configuration in `next.config.ts`.

## Editing the site

- **Home and navigation** — `app/page.tsx` contains the introduction, profile, education, experience and notes. `app/navigation.tsx` owns the section links and mobile menu. Keep the legacy `#skills` and `#work` targets.
- **Engineering** — `app/engineering.tsx` pairs each native control with a circuit board layer, a description and a project or experience link. The illustration uses SVG and CSS transforms.
- **Projects** — `app/projects.ts` supplies the gallery, static parameters, case studies and sitemap. Check each project against its source before updating the text. `app/project-gallery.tsx` renders the previews. NextStep and StoreMaster screenshots in `public/projects/` were captured from the project sources. StoreMaster displays demo data. Mihnati is a concept diagram. School Database System illustrates the relationships in the full SQL schema.
- **Archive** — `app/archive.tsx` keeps additional work accessible without a network request. Opening the archive loads recent public repositories through the GitHub API. Rate limits or network failures leave a link to GitHub.
- **Contact** — `app/contact.tsx` holds the shared links and brand SVGs. Discord copying uses the Clipboard API on HTTPS or localhost and selects the username for manual copying if access fails.
- **Visual system** — see `DESIGN.md`, the tokens and hero rules in `app/globals.css`, and section styles in `app/portfolio.css`. Local development skills live in `.agents/skills/` and are independent of the site build.

## Media and verification

`public/hero/` contains both 12-second H.264 loops, the WebP poster, Manrope and its license. `app/hero-film.tsx` chooses the mobile crop at up to 600 CSS pixels, pauses offscreen and honors reduced motion before requesting a video. No Cloudinary account, API key or rendering software is required.

Check the home page and each route under `/projects/` on desktop and a narrow phone. Test keyboard navigation, Escape in the mobile menu, all six discipline selectors, archive loading and fallback, pause and resume, reduced motion, and both clipboard outcomes. Confirm each case study has a unique title, canonical URL and a route in `/sitemap.xml`.
