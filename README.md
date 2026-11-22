# Wessel Studios

The public Wessel Studios website: https://www.wesselstudios.com.

## Development

Use Node 24 or newer. From the repository root:

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Content

- Project summaries and palettes: `src/content/projects.ts`.
- Case-study narratives: `src/content/journeys.ts`.
- Gallery artifacts: `src/content/artifacts.ts`.
- Pages and shared components: `src/app` and `src/components`.
- Public artwork and brand downloads: `public/`.

Preserve individual contribution credits for historical professional work.
Explanatory diagrams are not historical product screenshots.
The approved company-page LinkedIn cover is
`public/brand/linkedin/wessel-studios-linkedin-cover-02.png`.
See `AGENTS.md` for editorial and brand conventions.

## Deployment

The existing Vercel project `wessel-studios` uses this repository, branch `main`,
with the repository root as its Root Directory and the Next.js framework preset.
Production deployments come only from committed and pushed Git code.
Never deploy production from a local checkout or promote a local preview.
Verify the deployed commit and public URL after publishing.

No runtime secrets or backend services are required. Indexing is enabled only
when both `INDEX_SITE=true` and `VERCEL_ENV=production` are set.
Keep existing domain redirects and indexing settings when changing deployment configuration.
The public domains remain accessible; preview deployment protection is separate.

## Ownership

The `wessel-studios` GitHub organization hosts public repositories only.
Private repositories remain under `ryanjwessel`.
This repository contains only the website's source, public assets and operating
instructions, with an independent history.
