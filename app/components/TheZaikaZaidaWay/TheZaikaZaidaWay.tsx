'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const headingLines = [
    'Chosen Among Highly',
    'Recommended',
    'Restaurants',
]

const TheZaikaZaidaWay = () => {
    const sectionRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) return

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia()

            mm.add(
                {
                    desktop: '(min-width: 769px)',
                    mobile: '(max-width: 768px)',
                },
                (context) => {
                    const { desktop } = context.conditions as { desktop?: boolean; mobile?: boolean }
                    const xTravel = desktop ? 220 : 80
                    const yTravel = desktop ? 110 : 46

                    gsap.set('.zzw-marquee-line--top', {
                        x: -xTravel,
                        opacity: 0.15,
                        color: '#ffffff',
                        WebkitTextStrokeColor: '#ffffff',
                    })
                    gsap.set('.zzw-marquee-line--middle', {
                        y: -yTravel,
                        scale: desktop ? 0.9 : 0.96,
                        opacity: 0.18,
                        color: '#ffffff',
                        WebkitTextStrokeColor: '#ffffff',
                    })
                    gsap.set('.zzw-marquee-line--bottom', {
                        x: xTravel,
                        opacity: 0.15,
                        color: '#ffffff',
                        WebkitTextStrokeColor: '#ffffff',
                    })
                    gsap.set('.img-card', {
                        clipPath: desktop
                            ? 'inset(18% 10% 16% 10% round 24px)'
                            : 'inset(10% 8% 10% 8% round 20px)',
                    })
                    gsap.set('.img-card img', {
                        scale: desktop ? 1.28 : 1.14,
                        filter: 'brightness(0.72) saturate(1.04)',
                    })
                    gsap.set('.img-card--top', {
                        y: desktop ? 110 : 36,
                        rotate: desktop ? -3 : -1.5,
                    })
                    gsap.set('.img-card--bottom', {
                        y: desktop ? 150 : 54,
                        rotate: desktop ? 3.8 : 1.8,
                    })
                    gsap.set('.right-content-section', {
                        y: desktop ? 56 : 24,
                    })
                    gsap.set('.zzw-title, .zzw-description, .zzw-btn', {
                        opacity: 0,
                    })
                    gsap.set('.zzw-title', {
                        y: desktop ? 34 : 20,
                    })
                    gsap.set('.zzw-divider', {
                        scaleX: 0,
                        transformOrigin: '0% 50%',
                        opacity: 0.4,
                    })
                    gsap.set('.zzw-description', {
                        y: desktop ? 42 : 24,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.zzw-btn', {
                        y: desktop ? 26 : 18,
                        scale: 0.92,
                        clipPath: 'inset(0% 0% 100% 0% round 999px)',
                    })

                    const titleTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: desktop ? 'top 92%' : 'top 95%',
                            end: desktop ? 'top 52%' : 'top 66%',
                            scrub: 0.45,
                            invalidateOnRefresh: true,
                        },
                    })

                    titleTl.to('.zzw-marquee-line--top', {
                        x: 0,
                        opacity: 1,
                        color: 'transparent',
                        WebkitTextStrokeColor: '#EE5631',
                        duration: 1,
                    }, 0)
                        .to('.zzw-marquee-line--middle', {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                            color: 'transparent',
                            WebkitTextStrokeColor: '#EE5631',
                            duration: 1,
                        }, 0.08)
                        .to('.zzw-marquee-line--bottom', {
                            x: 0,
                            opacity: 1,
                            color: 'transparent',
                            WebkitTextStrokeColor: '#EE5631',
                            duration: 1,
                        }, 0.16)

                    const contentTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: '.main-container',
                            start: desktop ? 'top 96%' : 'top 96%',
                            end: desktop ? 'top 68%' : 'top 74%',
                            scrub: desktop ? 0.28 : 0.24,
                            invalidateOnRefresh: true,
                        },
                    })

                    contentTl.to('.img-card--top', {
                        y: 0,
                        rotate: 0,
                        duration: 1.05,
                    }, 0)
                        .to('.img-card--bottom', {
                            y: 0,
                            rotate: 0,
                            duration: 1.05,
                        }, 0.08)
                        .to('.img-card', {
                            clipPath: 'inset(0% 0% 0% 0% round 10px)',
                            duration: 1.05,
                        }, 0.1)
                        .to('.img-card img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            stagger: 0.12,
                            duration: 1.05,
                        }, 0.1)
                        .to('.right-content-section', {
                            y: 0,
                            duration: 0.9,
                        }, 0.18)
                        .to('.zzw-title', {
                            y: 0,
                            opacity: 1,
                            duration: 0.55,
                        }, 0.22)
                        .to('.zzw-divider', {
                            scaleX: 1,
                            opacity: 1,
                            duration: 0.55,
                        }, 0.3)
                        .to('.zzw-description', {
                            y: 0,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.6,
                        }, 0.38)
                        .to('.zzw-btn', {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0% round 999px)',
                            duration: 0.55,
                        }, 0.5)
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={sectionRef} className='zaika-zaida-way-container-main flex items-center justify-center'>
            <div className="zaika-zaida-way-container container">

                {/* ── Top Outlined Title ── */}
                <div className="top-title-container-section">
                    <div className="row1">
                        {headingLines.map((line, index) => (
                            <h2
                                key={line}
                                className={`zzw-marquee-line ${index === 0
                                    ? 'zzw-marquee-line--top'
                                    : index === 1
                                        ? 'zzw-marquee-line--middle'
                                        : 'zzw-marquee-line--bottom'
                                    }`}
                            >
                                {line}
                            </h2>
                        ))}
                    </div>
                </div>

                {/* ── Main Content: Images + Right Panel ── */}
                <div className="main-container">

                    {/* Left: staggered images */}
                    <div className="left-image-section">
                        <div className="img-card img-card--top">
                            <Image
                                src="/images/zaika-zaida-way-1.png"
                                alt="Zaika Zaida signature dish"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                        <div className="img-card img-card--bottom">
                            <Image
                                src="/images/zaika-zaida-way-2.png"
                                alt="Zaika Zaida restaurant table"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                    </div>

                    {/* Right: content panel */}
                    <div className="right-content-section">
                        <h2 className="zzw-title">The Zaika Zaida Way</h2>
                        <span className="zzw-divider" aria-hidden="true" />
                        <p className="zzw-description">
                            Zaika Zaida is a premium Malabar kitchen built for people who take taste
                            seriously. We stay true to the recipes, then refine the execution with deeper
                            marination, better ingredients, and tight consistency. From signature chicken
                            specials to elevated catering for weddings and events, every dish is made to
                            deliver richer flavour and a cleaner finish, every time.
                        </p>
                        <button className="zzw-btn" aria-label="Know More">
                            Know More
                            <Image
                                src="/images/right-arrow-icon.png"
                                alt=""
                                width={19}
                                height={19}
                                style={{ objectFit: 'contain' }}
                            />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default TheZaikaZaidaWay
