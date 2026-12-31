# pluang.com: page brief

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

- Links to Pluang pages that are not in this app, login and app stores go to the real sites. `links.ts` holds the base URLs.
- Prices are a snapshot from 31 December 2026 and do not update.
- The newsletter form validates the address and says that nothing is sent.
- `robots: noindex` is set in `src/app/layout.tsx`.
- Animations honour `prefers-reduced-motion`.

## Evidence

Comparison sheets (source on top, local below) are in `docs/design-references/pluang/`. Source URLs for every asset are in `ASSETS.md`.

## Menu pages

The 41 pages behind the header menus, captured 31 December 2026 at 1440x900 and 390x844. Each keeps the path it has on pluang.com: `src/app/<path>/page.tsx` → `src/components/sites/pluang/pages/<path with dashes>/index.tsx`. `cloned-routes.ts` lists the paths that open locally; every other path opens on pluang.com.

| Path | Interactions built |
| --- | --- |
| `/produk/saham-indonesia` | Article slider, FAQ |
| `/produk/pluang-us-stocks` | Two feature tab sets, FAQ |
| `/produk/options-trading` | Profit simulator, article slider, FAQ |
| `/produk/pluang-crypto` | Feature tabs, testimonials, FAQ |
| `/produk/futures-kripto` | Simulator, article slider, FAQ |
| `/produk/pluang-emas` | Price chart with 7 ranges, calculator, FAQ |
| `/produk/pluang-reksa-dana` | Comparison of up to 82 funds, FAQ |
| `/produk/komoditas` | Simulator, steps, FAQ |
| `/explore` | Rows open the asset on pluang.com; market mood details |
| `/fitur/usd-yield` | Timed steps, FAQ |
| `/fitur/staking` | Timed steps, article slider, FAQ |
| `/fitur/idr-reward` | Reward simulator, timed steps, FAQ |
| `/fitur/usdt-earn` | Reward simulator, timed steps, FAQ |
| `/fitur/fitur-pro` | Links, menus and dialogs only |
| `/fitur/pluang-web-trading` | Feature tabs, article slider, FAQ |
| `/fitur/leverage` | Simulation dialog, article slider, FAQ |
| `/fitur/aura-ai` | FAQ |
| `/fitur/24-hour-market` | FAQ |
| `/fitur/agentic-trading` | Setup steps by app, FAQ |
| `/fitur/recurring` | FAQ |
| `/fitur/pocket` | Collection tabs, FAQ |
| `/biaya` | Links, menus and dialogs only |
| `/keamanan` | Section menu follows the scroll position |
| `/pluang-plus` | Hero slider, galleries, testimonials |
| `/akademi` | Banner slider, glossary |
| `/akademi/berita-analisis` | Banner slider, news list |
| `/akademi/pelajari` | Topic list |
| `/akademi/blog` | Banner slider, article list |
| `/akademi/kamus` | Letter filter and pages |
| `/news-feed` | Category filter; first batch of news only |
| `/tools` | Links, menus and dialogs only |
| `/compare` | Asset picker with search; the result opens on pluang.com |
| `/promo-referral/promo` | Category filter and search |
| `/reports/impact-report` | Tabs, flip cards, share dialog, testimonials |
| `/help` | Announcement slider, live chat link |
| `/hubungi-pluang` | Mail, app and phone links |
| `/faq` | Topics, accordion, search within the listed questions |
| `/panduan-pelaporan-pajak` | Report tabs |
| `/tentang-pluang` | Referral banner can be closed |
| `/career` | Section menu follows the scroll position, office gallery, dialogs, FAQ |
| `/daily-digest` | Edition and category |

Shared parts are in `src/components/sites/pluang/shared/`: page shell, carousel (Splide, as on the source), modal, FAQ list, pager, simulator chart.

### Known differences

- Prices, news, promos, digests, funds and gold history are snapshots of 31 December 2026.
- The gold chart and the moving hero backgrounds are re-creations, not the source's code.
- `/news-feed` has no endless scroll. Page 2 and later of blog and news lists open on pluang.com.
- QRIS Pay is marked "Segera hadir" on the source and has no page there either.
- Some asset icons in the `/compare` picker load from Pluang's CDN.
- The first table heading on `/explore` is slightly darker than on the source.
