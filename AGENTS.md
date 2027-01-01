# joshuaogle.com

Personal portfolio site. Next.js App Router, fully static, deployed on
Netlify (with `@netlify/plugin-nextjs`) behind Cloudflare. Production is
`main`; the 2027 redesign happens on the `2027` branch.

## Commands

- `npm run dev`: local dev server
- `npm run check`: lint + typecheck + tests (CI also runs `npm run build`)
- `npm test`: Vitest unit tests (`*.test.ts` next to the code they cover)
- `npm run build`: production build; every route is prerendered

Node 22 (`.nvmrc`). Builds use webpack (`--webpack`) because SVGs are
imported as React components through SVGR, configured in `next.config.js`.

## Layout

- `app/`: routes. `layout.tsx` holds site metadata, the theme script, fonts,
  header/footer. There's no analytics script; traffic comes from Cloudflare.
  `sitemap.ts` and `robots.ts` are generated.
- `app/work/<slug>/page.tsx`: one page per case study, with the copy inline in JSX.
- `lib/case-studies.ts`: case study data (title, meta, theme colors, preview
  image) and metadata. `/work` lists them all,
  newest first; the home page shows the three in `homeCaseStudies`. `dek` is the
  one-line summary under the title, `result` what came of it, and `colorSecondary` its title color on light paper
  when the primary doesn't read there.
- `_articles/*.md`: articles; frontmatter typed by `interfaces/article.ts`,
  loaded by `lib/api.ts`, rendered with remark.
- `TODO.md`: what's left to do. `_drafts/`: article ideas and drafts, never published.
- `components/`: server components by default; files starting with
  `'use client'` are the interactive pieces.
- `styles/`: global CSS plus CSS modules in `styles/components/`.
- `lib/pencil/`: the pencil drawing library. `geometry.ts` is pure, tested math
  (construction lines, tapered strokes, arrows, loops); `draw.ts` animates it into
  SVG. `components/sketch-layer.tsx` wraps a section: give it a `plan(measure)`
  function (defined at module level) that returns guides (graphite construction
  lines with tapered ends), hatches (brand-colored skeletons, drawn as HTML and CSS
  so they stay cheap to animate) and notes, and mark elements with `data-sketch-id`
  (to measure) and `data-sketch-reveal` (to wipe in). The whole sequence, from the
  first guide drawn to the last drawn back out, is 2 seconds; the timings are the
  constants at the top of the file. `components/case-studies-sketch.tsx` is the one
  plan so far. Keep SVG filters and animated masks out of anything that moves:
  Safari repaints them every frame.
- `DESIGN.md`: design reasoning and inspiration for the redesign. Full-size
  captures live in the JoshuaOgle.com Figma file, not in the repo.

## Conventions

- Theme: `lib/color-scheme.ts` is the only place that reads or writes it. An
  inline script sets `data-prefers-color-scheme` on `<html>` before first paint;
  CSS keys off that attribute, so don't drive theme visuals from React state.
- Browser-only values (time, media queries, theme) use `useSyncExternalStore`
  hooks (`lib/use-is-client.ts`, `lib/use-prefers-reduced-motion.ts`) rather
  than `setState` in an effect, which the lint config rejects.
- Images: use `next/image`. Case study `<Example>` images take a filename under
  `public/images/` and read their dimensions at build time (`lib/images.ts`),
  so a missing file fails the build.
- Motion (autoplay video, pencil drawing, hover lifts) is skipped for `prefers-reduced-motion`.
- Case study images and videos go through `<Example>` (`components/example.tsx`), shown
  plainly with a hairline edge; company and product logos come from
  `lib/case-studies.ts` and render through `components/logo-stack.tsx`.
- Text in a brand color on a project's colors goes through `readableOn()` in
  `lib/color.ts`, which lightens it just enough to pass WCAG contrast.
- Type sizes: text other than headings is sized in rem (or the `--*-font-size`
  tokens, which are rem multiples), so it all keeps the same proportions as the root
  size grows and caps at 18px. Headings are sized in `--heading-unit`, which grows a
  little further on big screens. Don't use `--base-font-size` outside `<html>`.
- Kebab-case file names; component names match the file.
- The paper's dots are `--dot-spacing` apart (the page padding), and `--page-width` is a
  whole number of them, so dots land on both edges of the text. Nothing else has to sit on
  a dot. `components/dot-ripple.tsx` draws on the same points; change them together.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
