<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev`. Verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Deployment rules

- Keep `wesselstudios.com` and `ryanjwessel.com` public as root/marketing sites.
- This organization hosts public repositories only. Private repositories remain under `ryanjwessel`.
- Keep private research, credentials, local environment files and unrelated repository history out of this public repository.
- Private applications require protection. Authentication changes are a separate owner-access task.
- Production deploys only through the commit-and-push Git workflow.
- Never deploy production directly from local files or staging directories.
- CLI deployments are permitted only for explicitly selected preview environments.
- Verify production is built from the pushed commit.

## Studio editorial rules

- Use Ryan Wessel and Hannah Sawhney as their full names. Hannah's surname is
  Sawhney. Use full names for About profiles and first names for contact links.
- The portfolio represents collective capabilities through work from employed
  roles and Wessel Studios projects. Preserve individual contribution credits
  within case studies and do not attribute historical employed work to the studio.
- Studio cover artwork uses overlapping circles, following the animated brand
  guide specimen. Preserve its layered circle geometry. Do not substitute
  diamonds, squares, ribbons, or concentric rainbow bands in cover designs.
  Use 70% to 90% opacity for cover circles. Beet and deep teal are primary,
  using 90%; supporting circles use lower opacity. Keep lettering fully opaque.
  Each cover has exactly five circles, one each in beet, deep teal, forest green,
  eucalyptus, and dusty blue. The top-right circle is the only beet circle.
  Parchment is the background, not an additional circle.
  Eucalyptus is a restrained background layer behind the other circles,
  never a prominent foreground shape.
  Vary circle radii and center positions to avoid uniform, concentric-looking layers.
- The approved LinkedIn company-page cover is version 02:
  `public/brand/linkedin/wessel-studios-linkedin-cover-02.png` (1512x256).
  Ryan approved the updated default on 2026-11-22 in Slack thread
  `1795394938.150869`: the tagline is deep teal (`#0E4B4A`) and matches
  the wordmark's full 450px width. Preserve this alignment and mobile legibility.
  Use it for the brand-guide preview and download. It has a large off-canvas
  beet circle creating a shallow curve across the top-right corner.

- Never use em dashes (Unicode U+2014) anywhere on the Wessel Studios website.
  This includes visible copy, metadata, titles, accessibility labels, captions,
  and published text assets. Do not use HTML entities or Unicode escapes to
  introduce them. Rewrite with commas or separate sentences instead.
- Apply this rule to all new and edited content. Before deploying, check source
  and public text assets, plus rendered page text and metadata, for violations.
- Runtime Leadership's logo and branding assets belong together in chapter 4.
  Its current LinkedIn cover is `public/images/runtime-linkedin-cover-20261124.webp`,
  using the saved default artwork with a prominent tagline and periwinkle circuit paths.
  Keep its promise section focused on editorial copy, without the explanatory diagram.
- Do not add generic captions beneath diagrams, such as "Explanatory diagram"
  or "Interpretive map." Let the section copy and diagram labels provide context.
- Give each case-study chapter a distinct narrative purpose. Avoid repeating
  assets and their captions across chapters. Captions should add concise visual
  context rather than repeat the surrounding narrative.
