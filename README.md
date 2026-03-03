# BerrySkin Next.js Website

This repository now contains a complete **Next.js App Router scaffold** for the BerrySkin website strategy.

## What is included

- Modern homepage (`/`) with:
  - Hero + dual CTAs
  - 4-step routine section
  - Differentiator grid
  - Skin concern cards
  - Testimonials + education teaser
  - Final conversion CTA
- Full route structure for:
  - `shop` (`all-products`, `bundles`, `by-concern`, `by-routine`)
  - `product` (all 4 core products)
  - `bundles` (glow routine + two duos)
  - `skin-quiz`
  - `ingredients` + ingredient detail pages
  - `blog` + category pages
  - `about`, `our-story`, `why-berryskin`
  - `help` + support pages

## Key files

- `app/page.tsx` – homepage implementation
- `app/layout.tsx` – global layout + top navigation
- `app/globals.css` – global modern minimal styling
- `components/GenericPage.tsx` – reusable section page shell
- `components/SectionCard.tsx` – reusable card component

## Route map

```text
/
/shop
/shop/all-products
/shop/bundles
/shop/by-concern
/shop/by-routine
/product/berryclear-cleanser
/product/berryglass-serum
/product/berryhydrate-moisturizer
/product/berrydefence-spf
/bundles
/bundles/glow-routine
/bundles/bright-protect-duo
/bundles/barrier-repair-duo
/skin-quiz
/ingredients
/ingredients/niacinamide
/ingredients/alpha-arbutin
/ingredients/vitamin-c
/ingredients/zinc-oxide
/ingredients/ceramide
/ingredients/hyaluronic-acid
/blog
/blog/category/skin-science
/blog/category/korean-skincare
/blog/category/ingredients
/blog/category/routines
/about
/our-story
/why-berryskin
/help
/help/faq
/help/shipping
/help/returns
/help/contact
```

## Run locally

```bash
npm install
npm run dev
```

Then open: `http://localhost:3000`
