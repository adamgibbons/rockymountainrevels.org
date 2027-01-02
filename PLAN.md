# Plan: Rocky Mountain Revels website in Astro

Status: in progress. Steps 1 to 4 (scaffold, images, shared components, pages) done 2026-12-29.

## Context

The repo started with only a README and CLAUDE.md. The [design canvas](https://claude.ai/code/artifact/1db8a5a7-1336-4757-b6a3-6ae55c612036) (two home pages, header, footer, pattern band, dancers illustration, three styleguide boards) is to become a static Astro site, replacing the current WordPress site and eventually served from S3 + CloudFront. The stack follows the Universal Palaeography site (`adamgibbons/universal-paleography`), called "the reference" below.

Decisions made:
- **Scope:** home, Shows, Join in, Our story, 404.
- **Home page:** both versions built, chosen by one `season` setting, starting at "after the show".
- **AWS:** deploy scripts added 2026-12-30, following the reference. The domain moves later.
- **Photos:** kept out of git and uploaded to S3 separately from the site.
- **Old URLs:** decided at cutover; documented in the README only.

## Stack

- Astro 7, strict TypeScript, npm, `.nvmrc` 24.14.0 (the reference uses 22.23.5). Site at the repo root.
- **SCSS** through `sass-embedded` (dev dependency; Astro compiles it with no plugin or config). This is a deliberate difference from the reference, which uses plain CSS. No Tailwind, no UI framework.
  - Components keep scoped styles, written as `<style lang="scss">`, with `@use '../styles/abstracts' as *;` where they need shared values.
  - Shared values live once in `src/styles/abstracts/`, which outputs no CSS: colors, ink border, page width and breakpoints as variables; `display-type`, `wrap`, `focus-ring` and `below($breakpoint)` as mixins.
  - `global.scss` also emits the colors as CSS custom properties, so inline SVG (dancers, pattern bands, ornaments) uses the same palette.
  - Modules use `@use`/`@forward`, never the deprecated `@import`. Nesting stays shallow: states, modifiers and media queries.
- Fonts self-hosted through `@fontsource/amarante` and `@fontsource/alegreya-sans` (400, 400 italic, 700, 800), replacing the design's Google Fonts link.
- `site: 'https://rockymountainrevels.org'`, default directory-style output (`/shows/index.html`), internal links with trailing slashes. This matches the reference's CloudFront index-rewrite function.
- **Photos are not in git.** They live in a gitignored `images/` folder that mirrors S3, as in the reference, so a photo has the same path locally, in the bucket and on the site: `images/photos/2026/young-players-768.webp`.
  - `images/originals/` holds the originals, `images/photos/` the WebP sizes that `npm run images` makes from them. Only `images/photos/` is ever published.
  - `src/data/photos.ts` (in git) lists each photo's name, dimensions and alt text, and `Photo.astro` builds the responsive `<img>` from it. The site builds without the files, so `npm run images:check` must pass before a deploy.
  - To replace a photo, give the new one a new name.
  - Logos and the favicon stay in git.

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Local dev server with live reload, at `http://localhost:4321`. Both home pages can be viewed at `/preview/show/` and `/preview/after/`, whatever the `season` setting. |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Serves the built `dist/` locally. Photos don't show, since they aren't part of the build. |
| `npm run images` | Makes any missing or out-of-date photo sizes. For a new original, prints the entry to add to `photos.ts`. |
| `npm run images:check` | Fails if a photo the site uses is missing |
| `npm run check` | Type-checks with `astro check` (needs `@astrojs/check` and `typescript` as dev dependencies) |

Run `nvm use` first, since Astro 7 refuses older Node versions.

## Files

```
package.json  astro.config.mjs  tsconfig.json  .nvmrc  .gitignore
public/favicon.svg                 jester's cap
src/assets/logo/                   green horizontal, green stacked, reversed white
images/                            photos, gitignored: originals/<year>/ and photos/<year>/
scripts/images.mjs                 makes the photo sizes, and checks they are all there
src/lib/photo-widths.ts            the widths and file names, shared by the script and Photo.astro
src/data/photos.ts                 every photo's dimensions and alt text
src/styles/abstracts/              _tokens.scss, _mixins.scss, _index.scss (forwards both)
src/styles/global.scss             color custom properties, base elements, links, focus ring
src/data/site.ts                   season setting, per-season header button, nav, contact, external links
src/data/shows.ts                  2026 show and its performances; past shows, each with its videos and photos
src/data/patterns.ts               the nine border patterns' artwork
src/layouts/Base.astro             head, header, main, footer
src/components/  SiteHeader  SiteFooter  Button  Photo  PatternBand  Dancers  Ornament
                 PerformanceList  FramedCard  JoinBand  PageTitle
                 RevelsYear  GreatInitial
src/components/home/  Home.astro  HomeShowSeason.astro  HomeAfterShow.astro
src/pages/  index  shows  join  our-story  donate  404
src/pages/shows/[year].astro       a page for each past show, and the current one once it is over
src/pages/preview/[season].astro   dev only; getStaticPaths returns [] in production
src/pages/styleguide/[...page].astro   dev only, in the same way
```

## Design translation

- **Values are copied from the design files**, not approximated: `clamp()` sizes, padding, 3px ink borders, square corners. Tokens: green `#0E522D`, gold `#F4BC16`, madder `#A31621`, lapis `#16315F`, ink `#231F20`, leaf `#EAF1E8`.
- **SiteHeader:** the design swaps layouts by script at 860px; use a CSS media query instead. The logo is the horizontal one (added 2026-12-30), so the header is shorter than drawn; phones under 375px wide keep the stacked logo. "Menu"/"Close" is a real button with `aria-expanded`. As in the reference's `Base.astro`, the menu collapses only once script runs, so links work without JS. A red diamond marks the current section.
- **Button:** gold and framed variants; hover/pressed is green with white text; focus is a 4px lapis outline offset 4px (white or gold on dark grounds).
- **PatternBand:** all nine patterns, with a `pattern` prop; none is used on the site's pages now, only in the styleguide (the footer's was removed 2026-12-30). Pattern IDs are unique per use.
- **Dancers:** inline SVG with the `winter`/`spring` palettes.
- **PerformanceList:** states `open`, `few`, `soldOut`, `past`, always written in words. `past` shows no ticket link.
- **Season setting:** `season: 'show' | 'after'` drives the home page, the header button (label, short label, link) and whether Shows sells tickets. The other two seasons in the styleguide aren't drawn, so they aren't built.

## Pages beyond the drawn home

They use styleguide components and "Page order" guidance, with facts only from the design or the current public site. Unknown facts are omitted, not shown as placeholders, and listed for follow-up when the build is done.

- **Shows:** the 2026 show, performance list, then past shows with the 2025 video.
- **Join in:** auditions (next date to be announced; 2026's were May 9 at Trinity Lutheran) and the shape of the year. The volunteering section was removed 2026-12-30.
- **Our story:** opens with the great initial E, then how ours began (2000), where Revels comes from (Cambridge, 1971), contact.

The home pages' `#` links go to `/join/`. Donate goes to `/donate/` (added 2026-12-31), whose button opens the online donation page.

## Docs

- **README:** commands, how to change the season and performances, and a "Before moving the domain" list: `/program2026/` must keep working because printed QR codes point to it; redirect old URLs (`/ticket/`, `/tickets/`, `/contact/`, `/about-rocky-mountain-revels/`, posts); decide on the cast page; adapt the reference's `setup-aws.sh`, `deploy.sh` and `aws-policy.json`.
- **CLAUDE.md:** replace the placeholder Status section with commands, architecture and design rules.

## Steps

No commits unless asked.

### 1. Scaffold

- [x] Astro 7 project with strict TypeScript, on Node 24.14.0
- [x] Install SCSS (`sass-embedded`), the two fonts and the type-checker
- [x] `npm run dev`, `build`, `preview` and `check` scripts
- [x] Placeholder home page, confirming SCSS compiles

### 2. Images

- [x] Save the 7 photos to `images/originals/2026/` with descriptive names
- [x] Save the open green and reversed white logos to `src/assets/logo/`
- [x] Save the jester's cap as `public/favicon.svg`
- [x] Check each file against the design's listed SHA-256
- [x] Keep photos out of git: `images/`, `npm run images`, `images:check`, `photos.ts` and `Photo.astro`

### 3. Foundations and shared components

- [x] SCSS abstracts (tokens, mixins) and `global.scss`, with the fonts loaded
- [x] Data files: `site.ts` (including `season`) and `shows.ts`
- [x] `Base.astro` layout
- [x] `SiteHeader`, including the phone menu
- [x] `PatternBand` and `SiteFooter`
- [x] `Dancers` and `Ornament`
- [x] `Button`, `PerformanceList`, `FramedCard`, `JoinBand`, `PageTitle`

### 4. Pages

- [x] Home, after the show
- [x] Home, show season
- [x] `index.astro` picks the home page by `season`, plus the dev-only `/preview/` pages
- [x] Shows
- [x] Join in
- [x] Our story
- [x] 404
- [x] Dev-only `/styleguide/`: the real components with the design's rules beside them

### 5. Verify

- [ ] `npm run dev` reloads on an SCSS edit and serves both `/preview/` home pages
- [x] `npm run build` and `npm run check` pass on the finished site, with no Sass deprecation warnings
- [x] `dist/` has only the five intended pages, with no `/preview/` or `/styleguide/`
- [ ] Both home pages match the design at 1440px in Chrome
- [x] Every page at 860, 768, 390 and 320px: no horizontal overflow, and the header switches correctly
- [x] The menu opens, closes and works by keyboard
- [x] Build with `season` set to each value: the header button and performance list change. Leave it at `after`.
- [x] Every internal link and anchor in `dist/` resolves, and external links match the design
- [x] No request goes to Google Fonts

### 6. Docs

- [ ] README: commands, changing the season and performances, and "Before moving the domain"
- [ ] CLAUDE.md: replace the placeholder Status section
- [ ] List the facts still missing from the inner pages

## Deploy to S3 and CloudFront

- [x] `scripts/setup-aws.sh`: private bucket, CloudFront distribution, index-rewrite function, 404 page
- [x] `scripts/deploy.sh`: `deploy`, `deploy:images` (which also backs up the originals) and `images:download`.
- [x] Choose the AWS account and fill in `.env.local`
- [x] Run `setup:aws`, `deploy:images` and `deploy`, then check the site at its cloudfront.net address: https://d2cx5pfd6y0xs.cloudfront.net/ (2026-12-30)
- [x] Fill in the 2024 and 2023 shows in `src/data/shows.ts`
- [x] Add photos to the past shows' galleries

Later, to move rockymountainrevels.org over: a certificate in us-east-1, the domain on the distribution, and DNS. The domain's DNS is at r4l.com, and its email records must keep working. Take the `rockymountainrevels-preview-noindex` headers policy off the distribution at the same time, or search engines will skip the real site.
