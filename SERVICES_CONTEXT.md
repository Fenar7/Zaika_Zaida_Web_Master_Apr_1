# Zaika Zaida Web - Services Section Context

## Overview
This document captures the recent changes and context for the "Our Services" section on the Zaika Zaida website homepage.

## Components & Structure
- **Component Path:** `app/components/OurServices/OurServices.tsx`
- **Style Path:** `app/components/OurServices/style.scss`
- **Assets Directory:** `public/images/services/`

## Content Configuration
The section now features **4 service cards** with the following details:

1. **Corporate Events & Business Programs**
   - Image: `/images/services/corporate-events.png`
   - Description: Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.

2. **Birthdays, Private Parties & Family Hosting**
   - Image: `/images/services/birthdays.png`
   - Description: Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.

3. **Weddings & Destination Celebrations**
   - Image: `/images/services/weddings.png`
   - Description: Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.

4. **Live Counters & On-Site Service**
   - Image: `/images/services/live-counter.png`
   - Description: Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.

## Technical Details

### Animations (GSAP)
- The section uses `gsap` and `ScrollTrigger` for a pinned, stackable card animation.
- **Pin Distance:** Adjusted to `+=${window.innerHeight * 8.2}` (desktop) to provide ample scroll time for 4 cards.
- **Sequence:** Each card sequence is built using `buildCardSequence(cardNumber, startTime, withRelease)`.
  - Cards 1, 2, and 3 have `withRelease: true` to animate out.
  - Card 4 has `withRelease: false` to remain visible at the end of the scroll.

### Styling Enhancements
- **Overlay:** The black gradient overlay on service cards has been optimized:
  - **Height:** 40% from the bottom.
  - **Opacity:** Fades from 0.8 at the bottom to 0 at the top of the overlay area.
- **Responsive Design:** Includes specific font sizes and padding adjustments for Desktop, Tablet, and Mobile breakpoints.

## Recent Task History (April 1, 2026)
1. Updated `OurServices` component to use 4 cards instead of 3.
2. Sourced and applied specific service titles and images from provided design screenshots.
3. Synchronized `SectionTitle` button labels with card labels ("Connect With Us").
4. Refined the card overlay CSS to improve image visibility while maintaining text legibility.
