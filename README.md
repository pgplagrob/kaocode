# Weraphat Pankab — portfolio

The editorial portfolio is written in Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui components. It keeps the visual design of the first version while making the content and interactions editable in source code.

## Run locally with Bun

Requires Bun 1.3.8 and Node.js 22.13 or newer. The Sites hosting adapter uses Node.js internally to start Vinext and Wrangler; Bun runs the project scripts.

```bash
bun install
bun run dev
```

Open the local URL printed by the dev command. To verify the production bundle, run `bun run build`. The deployment target is Cloudflare Workers through the Sites Vinext adapter.

## Edit the site

- `app/page.tsx`: portfolio sections, capabilities, and project data.
- `app/editorial.css`: visual styles and responsive layout.
- `app/globals.css`: Tailwind and shadcn/ui theme tokens.
- `components/site-navigation.tsx`: the interactive menu.
- `components/typed-role.tsx` and `components/scroll-effects.tsx`: motion and scroll behavior.
- `components/ui/`: shadcn/ui components.
- `public/assets/`: Weraphat's portrait and project image from the supplied profile.

The original `my-profile` project was read as the source of Weraphat's profile details. This project is a separate implementation, so edits here do not modify that original folder.
