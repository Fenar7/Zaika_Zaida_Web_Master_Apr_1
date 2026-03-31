# Codex Context

Last updated: 2026-03-30

## Product

Zaika Zaida is a premium Malabar restaurant and catering brand.

Homepage positioning:
- premium Malabar kitchen
- signature chicken and house specials
- authentic flavour refined through better execution
- weddings, private dining, and corporate catering

Visual direction:
- dark cinematic look
- deep maroon / brown base
- orange-red accents
- premium typography
- motion-heavy homepage with GSAP

## Current App State

Tech stack:
- Next.js 16 app router
- React 19
- SCSS
- Tailwind container utility usage
- GSAP + ScrollTrigger
- Embla for the menu slider

Route state:
- only `/` exists
- no real `/about`, `/menu`, `/blog` pages yet
- current nav/footer behavior is mostly homepage anchor-based

Project health:
- `npm run lint` passes cleanly
- git worktree is clean

## What Has Been Done

Homepage experience:
- added a branded first-visit loader in `HomeExperience`
- loader now starts from the red logo, compresses into the monogram, and lands on the shirt logo target in the hero
- loader is session-gated and skipped after first visit per session
- hero intro is deferred until the loader completes

Hero section:
- reduced unnecessary darkening and removed entrance animation on the hero image itself
- optimized intro motion to be lighter and smoother
- added / tuned watermark visibility and entrance
- added hidden shirt target geometry for the loader handoff
- mobile hero was reworked for readability:
  - stronger overlay
  - better portrait image framing
  - larger title / subtext
  - larger CTA buttons
  - natural text wrapping on mobile instead of forced line breaks

Homepage sections:
- `About` has animated heading + image reveal
- `TheZaikaZaidaWay` is animated and responsive
- `MenuSection` uses Embla + GSAP and was lint-fixed
- `OurServices` has staged GSAP interaction
- `ChefSection` has pinned cinematic reveal
- `SpecialDishes` was rebuilt with centered staged-card interaction and animated title stroke treatment
- `BlogSection` was rebuilt with GSAP reveal, depth, shine, and parallax
- `ContactCtaSection` was rebuilt, then restored to the original design with animation only
- blog and bottom CTA intros now replay when scrolled away from and re-entered

Navigation / footer:
- header was rebuilt with a new full-screen responsive menu overlay
- menu now uses a cleaner GSAP open/close sequence with escape / backdrop close
- header background was put back on the shared brand color after menu redesign drift
- added a new footer component matching the homepage aesthetic
- footer links jump to homepage anchors
- added smooth scroll behavior globally

Mobile polish:
- global mobile container side padding added in `app/globals.scss`
- broader mobile readability pass completed across shared section titles and several sections
- mobile type scale was increased in `SectionTitle`, `About`, `TheZaikaZaidaWay`, `MenuSection`, `OurServices`, and `Hero`

## Current Important Files

Core composition:
- `app/page.tsx`
- `app/components/HomeExperience/HomeExperience.tsx`
- `app/components/HomeExperience/style.scss`

Hero / navigation:
- `app/components/Hero/Hero.tsx`
- `app/components/Hero/style.scss`
- `app/components/Header/Header.tsx`
- `app/components/Header/style.scss`
- `app/components/Footer/Footer.tsx`
- `app/components/Footer/style.scss`

Major animated sections:
- `app/components/About/About.tsx`
- `app/components/About/style.scss`
- `app/components/TheZaikaZaidaWay/TheZaikaZaidaWay.tsx`
- `app/components/TheZaikaZaidaWay/style.scss`
- `app/components/MenuSection/MenuSection.tsx`
- `app/components/MenuSection/style.scss`
- `app/components/OurServices/OurServices.tsx`
- `app/components/OurServices/style.scss`
- `app/components/ChefSection/ChefSection.tsx`
- `app/components/ChefSection/style.scss`
- `app/components/SpecialDishes/SpecialDishes.tsx`
- `app/components/SpecialDishes/style.scss`
- `app/components/BlogSection/BlogSection.tsx`
- `app/components/BlogSection/style.scss`
- `app/components/ContactCtaSection/ContactCtaSection.tsx`
- `app/components/ContactCtaSection/style.scss`
- `app/components/SectionTitle/SectionTitle.tsx`
- `app/components/SectionTitle/style.scss`

Global styles / app shell:
- `app/globals.scss`
- `app/layout.tsx`
- `app/styles/_variables.scss`

## Current Homepage Anchor Targets

These ids exist and are currently used by header/footer links:
- `#hero`
- `#about`
- `#menu`
- `#contact`

Current nav is homepage-anchor-first because the standalone pages do not exist yet.

## Known Gaps

Still unfinished / placeholder:
- `app/layout.tsx` metadata is still default boilerplate
- README is still boilerplate
- blog content and some imagery are placeholder / repeated
- several CTA buttons are visually styled but still need final destination behavior
- missing `/about`, `/menu`, `/blog` routes

Potential next polish areas:
- more visual tuning for the new header menu overlay on desktop/mobile
- final mobile spacing / rhythm pass after the font-size increases
- content replacement pass for repeated placeholder text and images

## Suggested Next Steps

Best next work items:
1. Replace placeholder content and repeated imagery in blog, menu, specials, and CTA sections.
2. Add real routes for `/about`, `/menu`, and `/blog`, then decide whether header/footer should stay anchor-based or become route-based.
3. Update `app/layout.tsx` metadata and README for the real product.
4. Do a final consistency pass on homepage motion, spacing, and mobile rhythm.

## How To Resume

In the next Codex session, ask it to:
- read `CODEX_CONTEXT.md`
- inspect current git status
- continue from the Zaika Zaida homepage work

At the moment, the repo is in a clean state with lint passing, so it is a good checkpoint to resume from.
