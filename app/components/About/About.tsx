'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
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
                    const { desktop, mobile } = context.conditions as { desktop?: boolean; mobile?: boolean }
                    const introEnd = desktop ? 'top 46%' : 'top 68%'
                    const imageEnd = desktop ? 'bottom 38%' : 'bottom 60%'

                    gsap.set('.about-title-word', {
                        yPercent: mobile ? 88 : 105,
                        xPercent: (index) => (index % 2 === 0 ? (mobile ? -6 : -10) : (mobile ? 6 : 10)),
                        rotateX: mobile ? -36 : -58,
                        skewX: (index) => (index % 2 === 0 ? (mobile ? -5 : -8) : (mobile ? 5 : 8)),
                        opacity: 0,
                        filter: 'brightness(1.45)',
                        transformOrigin: '50% 100%',
                    })
                    gsap.set('.pill-image', {
                        scaleX: mobile ? 0.86 : 0.72,
                        scaleY: mobile ? 0.94 : 0.88,
                        x: (index) => (index === 0 ? (desktop ? 44 : 10) : (desktop ? -44 : -10)),
                        y: desktop ? 18 : 4,
                        rotate: (index) => (index === 0 ? (mobile ? -5 : -10) : (mobile ? 5 : 10)),
                        opacity: 0,
                        filter: 'brightness(1.15)',
                    })
                    gsap.set('.description-container p', {
                        y: desktop ? 28 : 18,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.about-image-shell', {
                        clipPath: desktop
                            ? 'inset(18% 12% 16% 10% round 24px)'
                            : 'inset(12% 8% 12% 8% round 20px)',
                    })
                    gsap.set('.about-image-shell img', {
                        scale: desktop ? 1.24 : 1.16,
                        yPercent: desktop ? 8 : 4,
                        filter: 'brightness(0.72) saturate(1.02)',
                    })
                    gsap.set('.left-image .about-image-shell', {
                        y: desktop ? 120 : 56,
                        rotate: desktop ? -2.5 : -1.25,
                    })
                    gsap.set('.right-image .about-image-shell', {
                        y: desktop ? 160 : 72,
                        rotate: desktop ? 3 : 1.5,
                    })
                    gsap.set('.title-line--first .title-line-accent', {
                        scaleX: 0,
                        transformOrigin: '100% 50%',
                        opacity: 0.45,
                    })
                    gsap.set('.title-line--second .title-line-accent', {
                        scaleX: 0,
                        transformOrigin: '0% 50%',
                        opacity: 0.45,
                    })

                    const introTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: desktop ? 'top 82%' : 'top 90%',
                            end: introEnd,
                            scrub: desktop ? 0.65 : 0.4,
                            invalidateOnRefresh: true,
                        },
                    })

                    introTl.to('.title-line-accent', {
                        scaleX: 1,
                        opacity: 1,
                        duration: 0.55,
                        stagger: 0.08,
                    }, 0)
                        .to('.about-title-word', {
                        yPercent: 0,
                        xPercent: 0,
                        rotateX: 0,
                        skewX: 0,
                        opacity: 1,
                        filter: 'brightness(1)',
                        stagger: {
                            each: 0.04,
                            from: 'start',
                        },
                        duration: 0.75,
                    }, 0)
                        .to('.pill-image', {
                            scaleX: 1,
                            scaleY: 1,
                            x: 0,
                            y: 0,
                            rotate: 0,
                            opacity: 1,
                            filter: 'brightness(1)',
                            stagger: 0.12,
                            duration: 0.58,
                        }, 0.08)
                        .to('.description-container p', {
                            y: 0,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.5,
                        }, 0.22)

                    const imageTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: desktop ? 'top 76%' : 'top 78%',
                            end: imageEnd,
                            scrub: desktop ? 0.95 : 0.55,
                            invalidateOnRefresh: true,
                        },
                    })

                    imageTl.to('.left-image .about-image-shell', {
                            y: 0,
                            rotate: 0,
                            duration: 1.05,
                        }, 0)
                        .to('.right-image .about-image-shell', {
                            y: 0,
                            rotate: 0,
                            duration: 1.05,
                        }, 0.08)
                        .to('.about-image-shell', {
                            clipPath: 'inset(0% 0% 0% 0% round 12px)',
                            duration: 1.1,
                        }, 0.12)
                        .to('.about-image-shell img', {
                            scale: 1,
                            yPercent: 0,
                            filter: 'brightness(1) saturate(1)',
                            stagger: 0.1,
                            duration: 1.15,
                        }, 0.12)
                }
            )

            return () => mm.revert()
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div id="about" ref={sectionRef} className='flex items-center justify-center about-section-container'>
            <div className="about-section container">

                {/* ── Heading Section ── */}
                <div className="heading-section-container">

                    <div className="title-container">
                        {/* Line 1: text + pill image right */}
                        <div className="title-line title-line--first">
                            <span className="title-line-accent" aria-hidden="true" />
                            <span className="title-regular">
                                <span className="title-word-mask"><span className="about-title-word">Flavours,</span></span>
                                <span className="title-word-mask"><span className="about-title-word">&nbsp;you</span></span>
                                <span className="title-word-mask"><span className="about-title-word">&nbsp;won&apos;t</span></span>
                                <span className="title-word-mask"><span className="about-title-word">&nbsp;forget,</span></span>
                            </span>
                            <span className="pill-image pill-right">
                                <Image
                                    src="/images/pill-image-1.png"
                                    alt="Food pill"
                                    width={160}
                                    height={55}
                                    style={{ objectFit: 'cover' }}
                                />
                            </span>
                        </div>

                        {/* Line 2: pill image left + text */}
                        <div className="title-line title-line--second">
                            <span className="pill-image pill-left">
                                <Image
                                    src="/images/pill-image-2.png"
                                    alt="Food pill"
                                    width={160}
                                    height={55}
                                    style={{ objectFit: 'cover' }}
                                />
                            </span>
                            <span className="title-mixed">
                                <span className="title-word-mask"><span className="about-title-word">the</span></span>
                                <em>
                                    <span className="title-word-mask"><span className="about-title-word">&nbsp;place</span></span>
                                    <span className="title-word-mask"><span className="about-title-word">&nbsp;you</span></span>
                                    <span className="title-word-mask"><span className="about-title-word">&nbsp;return</span></span>
                                    <span className="title-word-mask"><span className="about-title-word">&nbsp;to..</span></span>
                                </em>
                            </span>
                            <span className="title-line-accent" aria-hidden="true" />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="description-container">
                        <p>
                            Zaika Zaida brings authentic Malabar flavour with a premium finish. Signature
                            chicken specials, timeless favourites, and elevated catering for weddings and events.
                        </p>
                    </div>
                </div>

                {/* ── Image Section ── */}
                <div className="image-section-container">
                    <div className="left-image">
                        <div className="about-image-shell">
                            <Image
                                src="/images/about-image-1.png"
                                alt="Zaika Zaida restaurant interior"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                    </div>

                    <div className="right-image">
                        <div className="about-image-shell">
                            <Image
                                src="/images/about-image-2.png"
                                alt="Zaika Zaida reception area"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About
