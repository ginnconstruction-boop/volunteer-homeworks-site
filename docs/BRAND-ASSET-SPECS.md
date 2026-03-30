# Volunteer Homeworks Brand Asset Specs

This is the current image brief for the website. These sizes are chosen to fit the existing Next.js layouts cleanly and keep images sharp on desktop and mobile.

## Core brand files

- `public/logo.png`
  - Purpose: header logo, footer logo, icon-style branding, app icon fallback
  - Recommended master size: `1024 x 1024`
  - Aspect ratio: `1:1`
  - Format: `PNG` with clean background or transparent background
  - Safe content area: keep the full logo inside the center `80%` of the canvas

- `public/banner.png`
  - Purpose: homepage hero background, social preview image, CTA branded panel
  - Recommended master size: `1600 x 900`
  - Minimum acceptable size: `1536 x 1024`
  - Aspect ratio: `16:9` preferred
  - Format: `PNG` or high-quality `JPG`
  - Notes: leave a darker or cleaner area on the left side for headline readability

- `public/services.png`
  - Purpose: homepage services section, services page hero visual
  - Recommended master size: `1600 x 1067`
  - Minimum acceptable size: `1536 x 1024`
  - Aspect ratio: `3:2`
  - Format: `PNG` or high-quality `JPG`
  - Notes: should visually communicate multiple service types, not just one tool

## Strongly recommended next images

- `public/about-owner.jpg`
  - Purpose: About page hero/support image
  - Recommended size: `1200 x 1500`
  - Aspect ratio: `4:5`
  - Content: owner or branded working portrait

- `public/team-at-work.jpg`
  - Purpose: trust / why choose us / reviews support image
  - Recommended size: `1600 x 1067`
  - Aspect ratio: `3:2`
  - Content: branded shirt, truck, tools, or in-home working shot

- `public/gallery/project-1.jpg`
- `public/gallery/project-2.jpg`
- `public/gallery/project-3.jpg`
- `public/gallery/project-4.jpg`
  - Purpose: Gallery page project cards
  - Recommended size: `1600 x 1200`
  - Aspect ratio: `4:3`
  - Format: `JPG` or `PNG`
  - Content: real completed jobs, before/after, trim work, fixture install, repair details

- `public/blog/blog-1.jpg`
- `public/blog/blog-2.jpg`
- `public/blog/blog-3.jpg`
  - Purpose: blog card thumbnails and article hero images if we add them later
  - Recommended size: `1600 x 900`
  - Aspect ratio: `16:9`

## Optional but useful

- `public/og-image.png`
  - Purpose: custom Open Graph image separate from the hero banner
  - Recommended size: `1200 x 630`
  - Aspect ratio: `1.91:1`

- `public/favicon-512.png`
  - Purpose: app icon / pinned icon / future PWA support
  - Recommended size: `512 x 512`
  - Aspect ratio: `1:1`

## What the site is currently using

- `logo.png`
  - Current usage: header, footer, metadata icons

- `banner.png`
  - Current usage: homepage hero, CTA panel, social share preview, gallery placeholder

- `services.png`
  - Current usage: services section, services page, gallery placeholder

- `public/branding/ws-bg.png`
  - Current usage: gallery placeholder

- `public/branding/fb-cover-photo.png`
  - Current usage: gallery placeholder

## Current placeholder recommendations already in use

Until custom photos are delivered, the site now reuses these branded images where real project photos are still missing:

- Gallery uses existing branded images instead of the old SVG stand-ins
- Hero uses `banner.png`
- Services visuals use `services.png`

## Delivery notes

- Keep filenames lowercase with hyphens
- Export images in `sRGB`
- Avoid putting small text near the outer edges
- For photography, leave some negative space when possible so future text overlays are easier
