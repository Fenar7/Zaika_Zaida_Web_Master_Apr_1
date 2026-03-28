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
    image: '/images/about-image-1.png',
    title: 'Weddings & Destination Celebrations',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 2,
    image: '/images/about-image-1.png',
    title: 'Private Dining & Signature Hosting',
    description:
      'Curated menus, elevated plating, and controlled service rhythm built for intimate gatherings with a premium finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 3,
    image: '/images/about-image-1.png',
    title: 'Corporate Events & Premium Catering',
    description:
      'Large-format catering with disciplined consistency, richer flavour, and event-ready execution from first plate to last.',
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
          const { desktop, tablet } = context.conditions as {
            desktop?: boolean
            tablet?: boolean
            mobile?: boolean
          }

          const startScale = desktop ? 0.42 : tablet ? 0.58 : 0.82
          const startY = desktop ? 280 : tablet ? 180 : 70
          const cardTitleY = desktop ? 54 : tablet ? 34 : 18
          const cardBodyY = desktop ? 44 : tablet ? 28 : 14
          const titleExitY = desktop ? -110 : tablet ? -72 : -34
          const pinDistance = desktop
            ? `+=${window.innerHeight * 6.2}`
            : tablet
              ? `+=${window.innerHeight * 5.2}`
              : `+=${window.innerHeight * 4.2}`

          gsap.set('.os-title-layer .st-eyebrow', {
            y: 16,
            opacity: 0,
          })
          gsap.set('.os-title-layer .st-heading', {
            y: desktop ? 88 : tablet ? 56 : 30,
            opacity: 0,
            clipPath: 'inset(0% 0% 100% 0%)',
          })
          gsap.set('.os-title-layer .st-btn', {
            y: 22,
            opacity: 0,
            scale: 0.92,
            clipPath: 'inset(0% 0% 100% 0% round 999px)',
          })
          gsap.set('.os-title-layer .st-subtext', {
            y: desktop ? 42 : 24,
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
            clipPath: desktop
              ? 'inset(16% 14% 14% 14% round 28px)'
              : tablet
                ? 'inset(11% 10% 11% 10% round 20px)'
                : 'inset(6% 6% 6% 6% round 16px)',
            borderRadius: desktop ? '1.75rem' : tablet ? '1.25rem' : '1rem',
          })
          gsap.set('.os-stage-card-image img', {
            scale: desktop ? 1.22 : 1.12,
            filter: 'brightness(0.72) saturate(1.04)',
          })
          gsap.set('.os-stage-card-overlay', {
            opacity: desktop ? 0.72 : 0.78,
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
              start: desktop ? 'top 82%' : 'top 88%',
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
              scrub: desktop ? 0.22 : tablet ? 0.18 : 0.14,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          masterTl.to('.os-title-layer', {
            y: titleExitY,
            opacity: 0,
            duration: 0.18,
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
                duration: 0.16,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-shell`, {
                clipPath: 'inset(0% 0% 0% 0% round 0px)',
                borderRadius: 0,
                duration: 0.16,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-image img`, {
                scale: 1,
                filter: 'brightness(1) saturate(1)',
                duration: 0.16,
              }, start)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-overlay`, {
                opacity: desktop ? 0.34 : 0.42,
                duration: 0.14,
              }, start + 0.02)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-title`, {
                y: 0,
                opacity: 1,
                duration: 0.08,
              }, start + 0.08)
              .to(`.os-stage-card--${cardNumber} .os-stage-card-desc, .os-stage-card--${cardNumber} .os-stage-card-btn`, {
                y: 0,
                opacity: 1,
                duration: 0.08,
                stagger: 0.02,
              }, start + 0.1)
              .to(`.os-stage-card--${cardNumber}`, {
                scale: 1,
                duration: 0.12,
              }, start + 0.18)

            if (withRelease) {
              masterTl
                .to(`.os-stage-card--${cardNumber}`, {
                  y: desktop ? -48 : tablet ? -30 : -16,
                  scale: desktop ? 0.92 : tablet ? 0.94 : 0.965,
                  opacity: 0,
                  duration: 0.12,
                }, start + 0.34)
                .to(`.os-stage-card--${cardNumber} .os-stage-card-overlay`, {
                  opacity: desktop ? 0.78 : 0.82,
                  duration: 0.1,
                }, start + 0.34)
                .to(`.os-stage-card--${cardNumber} .os-stage-card-title, .os-stage-card--${cardNumber} .os-stage-card-desc, .os-stage-card--${cardNumber} .os-stage-card-btn`, {
                  opacity: 0,
                  duration: 0.08,
                }, start + 0.34)
                .set(`.os-stage-card--${cardNumber}`, {
                  visibility: 'hidden',
                }, start + 0.48)
            }
          }

          buildCardSequence(1, 0.08, true)
          buildCardSequence(2, 0.58, true)
          buildCardSequence(3, 1.08, false)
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
            buttonLabel="Book Now"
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
