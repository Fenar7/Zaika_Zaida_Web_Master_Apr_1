'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const ChefSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const section = sectionRef.current
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) return

        section.classList.add('cs-enhanced')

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

                    const startScale = desktop ? 0.62 : tablet ? 0.76 : 0.9
                    const startY = desktop ? 82 : tablet ? 56 : 24
                    const pinDistance = desktop
                        ? `+=${window.innerHeight * 2.3}`
                        : tablet
                            ? `+=${window.innerHeight * 1.95}`
                            : `+=${window.innerHeight * 1.55}`
                    const titleY = desktop ? 42 : tablet ? 28 : 16
                    const bodyY = desktop ? 34 : tablet ? 22 : 12
                    const startInset = desktop
                        ? 'inset(12% 11% 12% 11% round 28px)'
                        : tablet
                            ? 'inset(9% 8% 9% 8% round 22px)'
                            : 'inset(4% 4% 4% 4% round 16px)'

                    gsap.set('.cs-stage-bg', {
                        opacity: 0,
                    })
                    gsap.set('.cs-card-shell', {
                        scale: startScale,
                        y: startY,
                        clipPath: startInset,
                        borderRadius: desktop ? '1.6rem' : tablet ? '1.25rem' : '1rem',
                        transformOrigin: '50% 50%',
                        opacity: 1,
                    })
                    gsap.set('.cs-image-wrap img', {
                        scale: desktop ? 1.14 : 1.1,
                        filter: 'brightness(0.86) saturate(1.01)',
                    })
                    gsap.set('.cs-title', {
                        y: titleY,
                        opacity: 0,
                    })
                    gsap.set('.cs-subtext, .cs-btn, .cs-chef-info', {
                        y: bodyY,
                        opacity: 0,
                    })

                    gsap.timeline({
                        defaults: { ease: 'power2.out' },
                        scrollTrigger: {
                            trigger: section,
                            start: desktop ? 'top 86%' : 'top 90%',
                            once: true,
                        },
                    }).to('.cs-stage-bg', {
                        opacity: 1,
                        duration: 0.4,
                    }, 0)

                    const masterTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: section,
                            start: 'top top',
                            end: pinDistance,
                            pin: '.cs-pin-shell',
                            scrub: desktop ? 0.24 : tablet ? 0.2 : 0.16,
                            anticipatePin: 1,
                            invalidateOnRefresh: true,
                        },
                    })

                    masterTl
                        .addLabel('expand', 0)
                        .to('.cs-card-shell', {
                            scale: 1,
                            y: 0,
                            clipPath: 'inset(0% 0% 0% 0% round 0px)',
                            borderRadius: 0,
                            duration: 0.24,
                        }, 'expand')
                        .to('.cs-image-wrap img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            duration: 0.24,
                        }, 'expand+=0.01')
                        .addLabel('reveal', 0.18)
                        .to('.cs-title', {
                            y: 0,
                            opacity: 1,
                            duration: 0.08,
                        }, 'reveal')
                        .to('.cs-subtext', {
                            y: 0,
                            opacity: 1,
                            duration: 0.08,
                        }, 'reveal+=0.04')
                        .to('.cs-btn', {
                            y: 0,
                            opacity: 1,
                            duration: 0.08,
                        }, 'reveal+=0.08')
                        .to('.cs-chef-info', {
                            y: 0,
                            opacity: 1,
                            duration: 0.08,
                        }, 'reveal+=0.11')
                        .addLabel('hold', 0.34)
                        .to({}, { duration: desktop ? 0.36 : tablet ? 0.32 : 0.28 }, 'hold')
                        .addLabel('release', desktop ? 0.82 : tablet ? 0.8 : 0.78)
                        .to('.cs-title, .cs-subtext, .cs-btn, .cs-chef-info', {
                            opacity: 0,
                            y: desktop ? -16 : tablet ? -12 : -8,
                            duration: 0.08,
                        }, 'release')
                        .to('.cs-card-shell', {
                            scale: desktop ? 0.985 : 0.99,
                            y: desktop ? -34 : tablet ? -22 : -12,
                            opacity: 0,
                            duration: 0.12,
                        }, 'release')
                }
            )
        }, sectionRef)

        return () => {
            section.classList.remove('cs-enhanced')
            ctx.revert()
        }
    }, [])

    return (
        <section ref={sectionRef} className="cs-outer" aria-label="Chef Section">
            <div className="cs-pin-shell">
                <div className="cs-stage-bg" aria-hidden="true" />

                <div className="cs-card-shell">
                    <div className="cs-inner">
                        <div className="cs-image-wrap">
                            <Image
                                src="/images/chef-image.png"
                                alt="Chef Ayaan Rahman"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                                sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                        </div>

                        <div className="cs-content">
                            <div className="cs-main">
                                <h2 className="cs-title">
                                    The Standard Starts Here.
                                </h2>
                                <p className="cs-subtext">
                                    Chef Ayaan Rahman runs Zaika Zaida on one rule: taste must be consistent, not lucky. Malabar recipes stay true at the core, then get refined through deeper marination, better ingredients, and strict control at every step. From signature chicken specials to continental plates, each dish is finished for balance, aroma, and a clean premium bite. That same discipline carries into events, so the first plate and the last plate land the same way.
                                </p>
                                <button className="cs-btn" aria-label="Read Our Story">
                                    Read Our Story
                                    <Image
                                        src="/images/right-arrow-icon.png"
                                        alt=""
                                        width={17}
                                        height={17}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </button>
                            </div>

                            <div className="cs-chef-info">
                                <p className="cs-chef-name">Ayaan Rahman</p>
                                <p className="cs-chef-role">Chef de cuisine</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ChefSection
