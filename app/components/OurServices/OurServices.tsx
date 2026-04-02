'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '../SectionTitle/SectionTitle'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: 1,
    image: '/images/services/corporate-events.png',
    title: 'Corporate Events & Business Programs',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 2,
    image: '/images/services/birthdays.png',
    title: 'Birthdays, Private Parties & Family Hosting',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 3,
    image: '/images/services/weddings.png',
    title: 'Weddings & Destination Celebrations',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 4,
    image: '/images/services/live-counter.png',
    title: 'Live Counters & On-Site Service',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
]

const OurServices = () => {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const section = sectionRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    section.classList.add('os-enhanced')

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          desktop: '(min-width: 1025px)',
          tablet: '(min-width: 769px) and (max-width: 1024px)',
          mobile: '(max-width: 768px)',
        },
        (context) => {
          const { desktop, tablet, mobile } = context.conditions as {
            desktop?: boolean
            tablet?: boolean
            mobile?: boolean
          }

          const startScale = desktop ? 0.42 : tablet ? 0.58 : 0.84
          const startY = desktop ? 280 : tablet ? 180 : 64
          const cardTitleY = desktop ? 54 : tablet ? 34 : 20
          const cardBodyY = desktop ? 44 : tablet ? 28 : 16
          const titleExitY = desktop ? -110 : tablet ? -72 : -28
          const pinDistance = desktop
            ? `+=${window.innerHeight * 8.2}`
            : tablet
              ? `+=${window.innerHeight * 7.2}`
              : `+=${window.innerHeight * 8.6}`
          const stageClip = desktop
            ? 'inset(16% 14% 14% 14% round 28px)'
            : tablet
              ? 'inset(11% 10% 11% 10% round 20px)'
              : 'inset(6% 4% 10% 4% round 18px)'
          const stageScale = desktop ? 1.22 : tablet ? 1.12 : 1.08
          const stageFilter = desktop ? 'brightness(0.72) saturate(1.04)' : mobile ? 'brightness(0.8) saturate(1.02)' : 'brightness(0.74) saturate(1.03)'
          const titleLayerExitDuration = mobile ? 0.12 : 0.18
          const cardEnterDuration = mobile ? 0.2 : 0.16
          const cardRevealDuration = mobile ? 0.1 : 0.08
          const cardBodyRevealDuration = mobile ? 0.1 : 0.08
          const cardHoldDuration = mobile ? 0.2 : 0.12
          const cardReleaseDuration = mobile ? 0.16 : 0.12
          const cardReleaseY = desktop ? -48 : tablet ? -30 : -22
          const cardReleaseScale = desktop ? 0.92 : tablet ? 0.94 : 0.955

          gsap.set('.os-title-layer .st-eyebrow', {
            y: 16,
            opacity: 0,
          })
          gsap.set('.os-title-layer .st-heading', {
            y: desktop ? 88 : tablet ? 56 : 24,
            opacity: 0,
            clipPath: 'inset(0% 0% 100% 0%)',
          })
          gsap.set('.os-title-layer .st-btn', {
            y: mobile ? 16 : 22,
            opacity: 0,
            scale: 0.92,
            clipPath: 'inset(0% 0% 100% 0% round 999px)',
          })
          gsap.set('.os-title-layer .st-subtext', {
            y: desktop ? 42 : tablet ? 24 : 18,
            opacity: 0,
            clipPath: 'inset(0% 0% 100% 0%)',
          })

          gsap.set('.os-stage-card', {
            y: startY,
            scale: startScale,
            opacity: 0,
            transformOrigin: '50% 100%',
          })
          gsap.set('.os-stage-card-shell', {
            clipPath: stageClip,
            borderRadius: desktop ? '1.75rem' : tablet ? '1.25rem' : '0.75rem',
          })
          gsap.set('.os-stage-card-image img', {
            scale: stageScale,
            filter: stageFilter,
          })
          gsap.set('.os-stage-card-title', {
            y: cardTitleY,
            opacity: 0,
          })
          gsap.set('.os-stage-card-desc, .os-stage-card-btn', {
            y: cardBodyY,
            opacity: 0,
          })

          const introTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: {
              trigger: section,
              start: desktop ? 'top 82%' : mobile ? 'top 90%' : 'top 88%',
              once: true,
            },
          })

          introTl
            .to('.os-title-layer .st-eyebrow', {
              y: 0,
              opacity: 1,
              duration: 0.5,
            }, 0)
            .to('.os-title-layer .st-heading', {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.95,
              ease: 'expo.out',
            }, 0.08)
            .to('.os-title-layer .st-btn', {
              y: 0,
              opacity: 1,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0% round 999px)',
              duration: 0.7,
              ease: 'back.out(1.45)',
            }, 0.24)
            .to('.os-title-layer .st-subtext', {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.72,
            }, 0.3)

          const masterTl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: pinDistance,
              pin: '.os-pin-shell',
              scrub: desktop ? 0.22 : tablet ? 0.18 : 0.12,
              anticipatePin: 1,
              fastScrollEnd: mobile,
              invalidateOnRefresh: true,
            },
          })

          masterTl.to('.os-title-layer', {
            y: titleExitY,
            opacity: 0,
            duration: titleLayerExitDuration,
          }, 0.02)

          const buildCardSequence = (cardNumber: number, start: number, withRelease: boolean) => {
            masterTl
              .set(`.os-stage-card--${cardNumber}`, {
                visibility: 'visible',
              }, start)
              .to(`.os-stage-card--${cardNumber}`, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: cardEnterDuration,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-shell`, {
                clipPath: 'inset(0%)',
                borderRadius: 0,
                duration: cardEnterDuration,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-image img`, {
                scale: 1,
                filter: 'brightness(1) saturate(1)',
                duration: cardEnterDuration,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-title`, {
                y: 0,
                opacity: 1,
                duration: cardRevealDuration,
              }, start + (mobile ? 0.1 : 0.08))
              .to(`.os-stage-card--${cardNumber} .os-stage-card-desc, .os-stage-card--${cardNumber} .os-stage-card-btn`, {
                y: 0,
                opacity: 1,
                duration: cardBodyRevealDuration,
                stagger: 0.02,
              }, start + (mobile ? 0.16 : 0.1))
              .to(`.os-stage-card--${cardNumber}`, {
                scale: 1,
                duration: cardHoldDuration,
              }, start + (mobile ? 0.24 : 0.18))

            if (withRelease) {
              masterTl
                .to(`.os-stage-card--${cardNumber}`, {
                  y: cardReleaseY,
                  scale: cardReleaseScale,
                  opacity: 0,
                  duration: cardReleaseDuration,
                }, start + (mobile ? 0.52 : 0.34))
                .to(`.os-stage-card--${cardNumber} .os-stage-card-title, .os-stage-card--${cardNumber} .os-stage-card-desc, .os-stage-card--${cardNumber} .os-stage-card-btn`, {
                  opacity: 0,
                  duration: 0.08,
                }, start + (mobile ? 0.5 : 0.34))
                .set(`.os-stage-card--${cardNumber}`, {
                  visibility: 'hidden',
                }, start + (mobile ? 0.72 : 0.48))
            }
          }

          if (mobile) {
            buildCardSequence(1, 0.1, true)
            buildCardSequence(2, 0.9, true)
            buildCardSequence(3, 1.7, true)
            buildCardSequence(4, 2.5, false)
          } else {
            buildCardSequence(1, 0.08, true)
            buildCardSequence(2, 0.58, true)
            buildCardSequence(3, 1.08, true)
            buildCardSequence(4, 1.58, false)
          }
        }
      )
    }, sectionRef)

    return () => {
      section.classList.remove('os-enhanced')
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="os-section" aria-label="Our Services">
      <div className="os-pin-shell">
        <div className="os-title-layer">
          <SectionTitle
            eyebrow="OUR SERVICES"
            heading="For Every Kind of Moments"
            buttonLabel="Connect With Us"
            subtext="Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish."
          />
        </div>

        <div className="os-stage-stack">
          {services.map((service, index) => (
            <article
              className={`os-stage-card os-stage-card--${index + 1}`}
              key={service.id}
              aria-label={service.title}
              style={{ zIndex: services.length - index }}
            >
              <div className="os-stage-card-shell">
                <div className="os-stage-card-image">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    sizes="100vw"
                  />
                </div>

                <div className="os-stage-card-overlay" />

                <div className="os-stage-card-content">
                  <div className="os-stage-card-left">
                    <h3 className="os-stage-card-title">{service.title}</h3>
                  </div>

                  <div className="os-stage-card-right">
                    <p className="os-stage-card-desc">{service.description}</p>
                    <button className="os-stage-card-btn" aria-label={service.buttonLabel}>
                      {service.buttonLabel}
                      <Image
                        src="/images/right-arrow-icon.png"
                        alt=""
                        width={17}
                        height={17}
                        style={{ objectFit: 'contain' }}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurServices
