# Plan: Rocky Mountain Revels website in Astro

Status: proposed, not started (2026-12-29).

## Context

The repo holds only a README and CLAUDE.md. The [design canvas](https://claude.ai/code/artifact/1db8a5a7-1336-4757-b6a3-6ae55c612036) (two home pages, header, footer, pattern band, dancers illustration, three styleguide boards) is to become a static Astro site, replacing the current WordPress site and eventually served from S3 + CloudFront. The stack follows the Universal Palaeography site (`adamgibbons/universal-paleography`), called "the reference" below.

Decisions made:
- **Scope:** home, Shows, Join in, Our story, 404.
- **Home page:** both versions built, chosen by one `season` setting, starting at "after the show".
- **AWS:** no deploy tooling this round, but the output must suit it.
- **Old URLs:** decided at cutover; documented in the README only.

## Stack

- Astro 7, strict TypeScript, npm, `.nvmrc` 22.23.5 (as in the reference; installed). Site at the repo root.
- Plain CSS: tokens and shared classes in global CSS, scoped `<style>` in components. No Tailwind, no UI framework.
- Fonts self-hosted through `@fontsource/amarante` and `@fontsource/alegreya-sans` (400, 400 italic, 700, 800), replacing the design's Google Fonts link.
- `site: 'https://rockymountainrevels.org'`, default directory-style output (`/shows/index.html`), internal links with trailing slashes. This matches the reference's CloudFront index-rewrite function.
- Photos in `src/assets/`, through Astro's `<Picture>`/`<Image>` for responsive WebP.

## Files

```
package.json  astro.config.mjs  tsconfig.json  .nvmrc  .gitignore
public/favicon.svg                 jester's cap
src/assets/logo/                   open green, reversed white
src/assets/photos/                 7 show photos, descriptive names
src/styles/global.css              tokens, base, .wrap, .display, focus ring
src/data/site.ts                   season setting, per-season header button, nav, contact, external links
src/data/shows.ts                  2026 show and its performances; 2025 show and video
src/layouts/Base.astro             head, header, main, footer
src/components/  SiteHeader  SiteFooter  Button  PatternBand  Dancers  Ornament
                 PerformanceList  FramedCard  JoinBand  PageTitle
src/components/home/  HomeShowSeason.astro  HomeAfterShow.astro
src/pages/  index  shows  join-in  our-story  404
src/pages/preview/[season].astro   dev only; getStaticPaths returns [] in production
```

## Design translation

- **Values are copied from the design files**, not approximated: `clamp()` sizes, padding, 3px ink borders, square corners. Tokens: green `#0E522D`, gold `#F5C52B`, madder `#C0272D`, lapis `#1C3D70`, ink `#231F20`, leaf `#EAF1E8`.
- **SiteHeader:** the design swaps layouts by script at 860px; use a CSS media query instead. Keep the 124px/86px heights, with the logo's V dropping below. "Menu"/"Close" is a real button with `aria-expanded`. As in the reference's `Base.astro`, the menu collapses only once script runs, so links work without JS. A red diamond marks the current section.
- **Button:** gold and framed variants; hover/pressed is green with white text; focus is a 4px lapis outline offset 4px (white or gold on dark grounds).
- **PatternBand:** all nine patterns, with a `pattern` prop; the footer uses `motley` at 56px. Pattern IDs are unique per use.
- **Dancers:** inline SVG with the `winter`/`spring` palettes.
- **PerformanceList:** states `open`, `few`, `soldOut`, `past`, always written in words. `past` shows no ticket link.
- **Season setting:** `season: 'show' | 'after'` drives the home page, the header button (label, short label, link) and whether Shows sells tickets. The other two seasons in the styleguide aren't drawn, so they aren't built.

## Pages beyond the drawn home

They use styleguide components and "Page order" guidance, with facts only from the design or the current public site. Unknown facts are omitted, not shown as placeholders, and listed for follow-up when the build is done.

- **Shows:** the 2026 show, performance list, the story (from the ticket announcement), then past shows with the 2025 video.
- **Join in:** auditions (next date to be announced; 2026's were May 9 at Trinity Lutheran), the shape of the year, volunteering by email.
- **Our story:** opens with the great initial E, then how ours began (2000), where Revels comes from (Cambridge, 1971), contact.

The home pages' `#` links go to `/join-in/`. Donate goes straight to PayPal, as drawn.

## Docs

- **README:** commands, how to change the season and performances, and a "Before moving the domain" list: `/program2026/` must keep working because printed QR codes point to it; redirect old URLs (`/ticket/`, `/tickets/`, `/contact/`, `/about-rocky-mountain-revels/`, posts); decide on the cast page; adapt the reference's `setup-aws.sh`, `deploy.sh` and `aws-policy.json`.
- **CLAUDE.md:** replace the placeholder Status section with commands, architecture and design rules.

## Steps

1. Scaffold and install.
2. Save the design's images (photos already save to disk through the asset tool), check them against the listed SHA-256 values, and rename.
3. Tokens, layout, header, footer, shared components.
4. Both home pages, then Shows, Join in, Our story, 404.
5. Verify, fix, write docs. No commit unless asked.

## Verification

- `npm run build` and `npx astro check` pass; `dist/` has only the five intended pages, with no `/preview/`.
- In Chrome, compare both home pages with the design at 1440px, then check every page at 860, 768, 390 and 320px: no horizontal overflow, header switches correctly, menu opens, closes and works by keyboard.
- Build with `season` set to each value; confirm the header button and performance list change, then leave it at `after`.
- Check every internal link and anchor in `dist/` resolves, external links match the design, and no request goes to Google Fonts.
