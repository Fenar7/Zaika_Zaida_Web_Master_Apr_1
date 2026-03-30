# Codex Context

Last updated: 2026-03-29

## Product

Zaika Zaida is positioned as a premium Malabar restaurant / catering brand.

Homepage message:
- premium Malabar kitchen
- signature chicken specials
- authentic flavour with refined execution
- weddings, private dining, and corporate catering

Visual direction:
- dark cinematic look
- deep maroon / brown base
- orange-red accents
- premium typography and motion-heavy sections

## Current App State

Tech stack:
- Next.js 16 app router
- React 19
- SCSS
- GSAP + ScrollTrigger
- Embla for menu slider

Current route state:
- only `/` exists
- header still links to `/about`, `/menu`, `/blog` but those routes do not exist yet

## What Was Done In This Session

Reconstructed product context from the codebase and homepage messaging.

Major homepage work completed:
- rebuilt `SpecialDishes` section with a centered staged-card GSAP interaction
- title in `SpecialDishes` now stays transparent fill and animates only the stroke color from white to orange/red
- rebuilt `BlogSection` with stronger GSAP reveal, card depth, shine, and scroll parallax
- rebuilt `ContactCtaSection` with cinematic reveal, image settle, overlay/grid/glow layers, and responsive motion

Cleanup completed:
- fixed lint issues in `MenuSection`
- replaced remaining `img` tags in `Header` with `next/image`
- removed unused import from `next.config.ts`
- `npm run lint` passes cleanly

## Files Touched

- `app/components/SpecialDishes/SpecialDishes.tsx`
- `app/components/SpecialDishes/style.scss`
- `app/components/BlogSection/BlogSection.tsx`
- `app/components/BlogSection/style.scss`
- `app/components/ContactCtaSection/ContactCtaSection.tsx`
- `app/components/ContactCtaSection/style.scss`
- `app/components/MenuSection/MenuSection.tsx`
- `app/components/Header/Header.tsx`
- `next.config.ts`

There were already user edits in:
- `app/components/ChefSection/ChefSection.tsx`
- `app/components/ChefSection/style.scss`

Do not overwrite those casually.

## Known Gaps

Still unfinished / placeholder:
- README is still boilerplate
- metadata in `app/layout.tsx` is still default
- blog content and some images are placeholder / repeated
- several CTA buttons and nav links do not yet have real destinations or behaviors
- missing `/about`, `/menu`, `/blog` pages

## Suggested Next Steps

Best next work items:
1. Replace placeholder content and repeated imagery in blog / specials / CTA.
2. Add real routes for `/about`, `/menu`, and `/blog`.
3. Do a final visual polish pass across section spacing, rhythm, and motion consistency.
4. Update `app/layout.tsx` metadata and README for the actual product.

## How To Resume

In the next Codex session, ask it to:
- read `CODEX_CONTEXT.md`
- inspect current git status
- continue from the homepage work on Zaika Zaida

That should restore enough context to continue smoothly.
