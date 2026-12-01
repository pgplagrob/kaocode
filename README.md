# Weraphat Pankab — Editorial Portfolio

Personal portfolio for Weraphat Pankab, a full-stack developer. The site uses an editorial-style layout to present capabilities, selected work, and contact links in a responsive single-page experience.

## What is included

- Responsive hero, about, capabilities, selected work, and contact sections.
- Animated navigation, typed role text, scroll reveal effects, progress indicator, and reduced-motion support.
- Project presentation for Excel Data Standardization and Validation and Pocky ERP.
- Direct links to GitHub, email, and the Excel Converter source repository.
- Accessible navigation behavior, including keyboard support and menu focus handling.
- Local preview through Vinext and Cloudflare Wrangler.

The portfolio content currently describes projects that are still in development. Project status and claims should be updated in the source when the underlying work changes.

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4 and shadcn/ui components
- Vinext with Vite for the local framework runtime
- Cloudflare Workers / Wrangler for the Sites preview and deployment target
- Drizzle ORM for the optional Cloudflare D1 integration
- Bun 1.3.8 and Node.js 22.13+

## Requirements

- Node.js `22.13.0` or newer
- Bun `1.3.8` for the standard development workflow

The repository also contains an npm lockfile. Use one package manager consistently for a checkout; Bun is the declared package manager in `package.json`.

## Getting started

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

Open the local URL printed in the terminal. The development command runs the project through `scripts/run-framework.mjs` and uses the configured Sites/Vinext runtime.

## Available commands

| Command                 | Purpose                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| `bun run dev`         | Start the local development server.                                                                  |
| `bun run build`       | Build the production bundle with the verified Vinext build script.                                   |
| `bun run start`       | Start the built Worker locally through Wrangler. Run `bun run build` first.                        |
| `bun run lint`        | Run ESLint, excluding generated build output.                                                        |
| `bun run db:generate` | Generate Drizzle migration files after changing the database schema.                                 |
| `bun run install:ci`  | Install dependencies with the repository's CI installer when a reproducible npm install is required. |

For an npm-based environment, replace `bun run` with `npm run` where the script is available. The repository's normal workflow remains Bun-based.

## Project structure

```text
app/
  page.tsx             Portfolio sections and project data
  layout.tsx           Metadata, fonts, and root layout
  globals.css          Global theme and utility styles
  editorial.css        Editorial layout, responsive styles, and animations
components/
  site-navigation.tsx  Responsive navigation and menu behavior
  typed-role.tsx       Animated role text
  scroll-effects.tsx   Scroll and reveal effects
  ui/                  Reusable shadcn/ui components
public/assets/         Portrait and project presentation images
db/                    Optional Drizzle schema and D1 access helper
worker/index.ts        Cloudflare Worker entry point
scripts/               Development, build, install, and runtime helpers
```

## Editing the portfolio

Most content changes belong in [`app/page.tsx`](app/page.tsx):

- Edit `stack` to change the technology marquee.
- Edit `capabilities` to change the three capability cards.
- Edit `projects` to add or update project descriptions, highlights, technologies, and source links.
- Update contact links and the footer in the contact section.

Use [`app/editorial.css`](app/editorial.css) for the visual system and responsive layout. Use [`app/globals.css`](app/globals.css) for shared theme tokens and Tailwind/shadcn styles. Add or replace images in [`public/assets`](public/assets) and update the corresponding `Image` path and alt text in the page component.

## Local production preview

Build the site, then start the generated Worker locally:

```bash
bun run build
bun run start
```

The `start` script uses Wrangler with local persistence under `.wrangler/state`. Generated folders such as `.next`, `dist`, and `.wrangler` are runtime output and should not be edited manually.

## Database note

The D1/Drizzle integration is optional and currently has no application tables enabled by default. `db/index.ts` expects a Cloudflare D1 binding named `DB` when database-backed code is used. Do not add database setup or migrations unless the portfolio needs persistent application data.

## Deployment note

The deployment target is Cloudflare Workers through the Sites/Vinext adapter. A production deployment requires the project's hosting configuration and Cloudflare bindings to be supplied by the deployment environment. Local development and the local Wrangler preview do not replace production configuration.

## Verification checklist

Before sharing a change, run:

```bash
bun run lint
bun run build
```

Then check the page at desktop and mobile widths, open and close the navigation with a keyboard, verify the contact/source links, and confirm that project images have useful alt text.

## Related documentation

- [`UX_AUDIT.md`](UX_AUDIT.md) — accessibility and interaction audit notes.
- [`CHANGELOG.md`](CHANGELOG.md) — tracked implementation changes.

test
