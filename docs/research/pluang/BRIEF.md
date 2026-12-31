# pluang.com homepage: page brief

Source: `https://pluang.com/` (Indonesian), captured 31 December 2026 in Chrome at 1440x900, 1920x1080, 820x1180 and 390x844.
Local route: `/` → `src/app/page.tsx` → `src/components/sites/pluang/pluang-home.tsx`.

## Sections

| Order | Section | Component | Behaviour |
| --- | --- | --- | --- |
| 0 | Header | `site-header.tsx`, `nav-content.ts` | Mega menus and QR card on hover from 1024px; drawer with accordions below |
| 1 | Hero, licences | `hero-banner.tsx`, `shaders.ts`, `shader-canvas.tsx` | WebGL bands; logos loop below 900px |
| 2 | Mulai dari investasi | `invest-beyond.tsx` | Board pins mid-viewport; second set of cards slides over the first while scrolling. Plain lists up to 1024px |
| 3 | 2.000+ Aset Investasi | `investment-assets.tsx`, `price-chart.tsx`, `prices.json` | 4 assets x 7 ranges, SVG chart |
| 4 | Fitur Lengkap | `start-trading.tsx` | 5s autoplay, paused on hover and offscreen; arrows up to 900px |
| 5 | Trading lebih fleksibel | `anytime-anywhere.tsx` | Hovered card widens; stacked up to 1024px |
| 6-8 | Pluang+, Biaya, Berizin | `trust-sections.tsx` | WebGL threads behind Biaya |
| 9 | Kabar terbaru | `discover-updates.tsx` | Arrows scroll 280px |
| 10 | Testimonials | `testimonials.tsx` | Drifts at about 60px/s, pauses on hover, draggable |
| 11 | Media, Mitra | `awards-partners.tsx` | Logos loop below 900px |
| 12 | Super App | `super-app.tsx` | Download dialog; direct app link up to 600px |
| 13 | Footer | `site-footer.tsx`, `footer-content.ts`, `newsletter-form.tsx` | Email validation only |
| - | Download sheet | `download-widget.tsx` | Up to 600px; hides on close and at the footer |

## Decisions

- Links to other Pluang pages, login and app stores go to the real sites. `links.ts` holds the base URLs.
- Prices are a snapshot from 31 December 2026 and do not update.
- The newsletter form validates the address and says that nothing is sent.
- `robots: noindex` is set in `src/app/layout.tsx`.
- Animations honour `prefers-reduced-motion`.

## Evidence

Comparison sheets (source on top, local below) are in `docs/design-references/pluang/`. Source URLs for every asset are in `ASSETS.md`.
