'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const ContactCtaSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const section = sectionRef.current
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) return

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
                    }

                    gsap.set('.cta-card', {
                        y: desktop ? 56 : tablet ? 34 : 18,
                        scale: desktop ? 0.97 : 0.985,
                        opacity: 0,
                    })
                    gsap.set('.cta-bg-img img', {
                        scale: desktop ? 1.16 : 1.1,
                        filter: 'brightness(0.72) saturate(0.96)',
                    })
                    gsap.set('.cta-overlay', {
                        opacity: desktop ? 0.88 : 0.92,
                    })
                    gsap.set('.cta-eyebrow', {
                        y: 14,
                        opacity: 0,
                    })
                    gsap.set('.cta-title-line', {
                        yPercent: 115,
                        opacity: 0,
                        rotateX: -68,
                        transformOrigin: '0% 100%',
                    })
                    gsap.set('.cta-subtext', {
                        y: desktop ? 26 : 16,
                        opacity: 0,
                        filter: 'blur(8px)',
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.cta-btn', {
                        y: desktop ? 22 : 14,
                        opacity: 0,
                        scale: 0.92,
                        filter: 'blur(8px)',
                        clipPath: 'inset(0% 0% 100% 0% round 999px)',
                    })

                    const introTl = gsap.timeline({
                        defaults: { ease: 'power3.out' },
                        scrollTrigger: {
                            trigger: section,
                            start: desktop ? 'top 82%' : 'top 88%',
                            toggleActions: 'play none none reset',
                        },
                    })

                    introTl
                        .to('.cta-card', {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                            duration: 1.05,
                            ease: 'expo.out',
                        }, 0)
                        .to('.cta-bg-img img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            duration: 1.4,
                            ease: 'expo.out',
                        }, 0.05)
                        .to('.cta-overlay', {
                            opacity: 1,
                            duration: 1,
                        }, 0.08)
                        .to('.cta-eyebrow', {
                            y: 0,
                            opacity: 1,
                            duration: 0.45,
                        }, 0.32)
                        .to('.cta-title-line', {
                            yPercent: 0,
                            opacity: 1,
                            rotateX: 0,
                            duration: 0.95,
                            stagger: 0.08,
                            ease: 'expo.out',
                        }, 0.4)
                        .to('.cta-subtext', {
                            y: 0,
                            opacity: 1,
                            filter: 'blur(0px)',
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.75,
                        }, 0.64)
                        .to('.cta-btn', {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            filter: 'blur(0px)',
                            clipPath: 'inset(0% 0% 0% 0% round 999px)',
                            duration: 0.78,
                            stagger: 0.08,
                            ease: 'back.out(1.45)',
                        }, 0.8)

                    ScrollTrigger.create({
                        trigger: section,
                        start: desktop ? 'top bottom' : 'top 95%',
                        end: desktop ? 'bottom top' : 'bottom 20%',
                        scrub: desktop ? 0.45 : 0.25,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            const progress = self.progress

                            gsap.to('.cta-bg-img img', {
                                yPercent: -5 + (progress * 10),
                                duration: 0.35,
                                ease: 'power2.out',
                                overwrite: 'auto',
                            })

                            if (desktop || tablet) {
                                gsap.to('.cta-content', {
                                    y: progress * -10,
                                    duration: 0.35,
                                    ease: 'power2.out',
                                    overwrite: 'auto',
                                })
                            }
                        },
                    })
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="contact" ref={sectionRef} className="cta-outer" aria-label="Contact CTA">
            <div className="cta-card">
                <div className="cta-bg-img">
                    <Image
                        src="/images/bottom-setion-image.png"
                        alt=""
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        sizes="100vw"
                        priority={false}
                    />
                </div>

                <div className="cta-overlay" />

                <div className="cta-content">
                    <div className="cta-left">
                        <span className="cta-eyebrow">Get in Touch</span>
                        <h2 className="cta-title">
                            <span className="cta-title-line-wrap">
                                <span className="cta-title-line">Ready to have the</span>
                            </span>
                            <span className="cta-title-line-wrap">
                                <span className="cta-title-line">Zaika Experience</span>
                            </span>
                        </h2>
                    </div>

                    <div className="cta-right">
                        <p className="cta-subtext">
                            Explore the dishes we&apos;re known for, or reach out to plan your next visit or event.
                        </p>

                        <div className="cta-buttons">
                            <button className="cta-btn cta-btn--outline" aria-label="Menu">
                                Menu
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="M3 6h18M3 12h18M3 18h18" />
                                </svg>
                            </button>

                            <button className="cta-btn cta-btn--filled" aria-label="Contact us">
                                Contact us
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.25h3a2 2 0 012 1.72c.13 1 .36 1.97.7 2.9a2 2 0 01-.45 2.11L6.09 8.26a16 16 0 006.65 6.65l1.27-1.28a2 2 0 012.11-.45c.93.34 1.9.57 2.9.7A2 2 0 0122 16.92z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactCtaSection
