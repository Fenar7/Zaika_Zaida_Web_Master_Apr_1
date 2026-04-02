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
                    const { desktop, tablet, mobile } = context.conditions as {
                        desktop?: boolean
                        tablet?: boolean
                        mobile?: boolean
                    }

                    const startScale = desktop ? 0.36 : tablet ? 0.5 : 0.82
                    const startY = 0
                    const stageTint = desktop ? 0.28 : tablet ? 0.22 : 0.12
                    const titleY = desktop ? 42 : tablet ? 28 : 10
                    const bodyY = desktop ? 32 : tablet ? 22 : 10
                    const pinDistance = desktop
                        ? `+=${window.innerHeight * 2.15}`
                        : tablet
                            ? `+=${window.innerHeight * 1.7}`
                            : `+=${window.innerHeight * 1.02}`
                    const startInset = desktop
                        ? 'inset(16% 17% 16% 17% round 34px)'
                        : tablet
                            ? 'inset(12% 13% 12% 13% round 28px)'
                            : 'inset(3% 3% 3% 3% round 14px)'
                    const endStart = 'top top'

                    gsap.set('.cs-stage-fill', {
                        opacity: 0,
                    })
                    gsap.set('.cs-card-shell', {
                        scale: startScale,
                        y: startY,
                        clipPath: startInset,
                        borderRadius: desktop ? '2rem' : tablet ? '1.4rem' : '1rem',
                        transformOrigin: '50% 50%',
                    })
                    gsap.set('.cs-image-wrap img', {
                        scale: desktop ? 1.18 : tablet ? 1.12 : 1.08,
                        filter: `brightness(${1 - stageTint}) saturate(0.98)`,
                    })
                    gsap.set('.cs-card-shell, .cs-stage-base', {
                        backgroundColor: '#050505',
                    })
                    gsap.set('.cs-title', {
                        y: titleY,
                        opacity: 0,
                    })
                    gsap.set('.cs-subtext, .cs-btn, .cs-chef-info', {
                        y: bodyY,
                        opacity: 0,
                    })

                    const masterTl = gsap.timeline({
                        defaults: { ease: 'none' },
                        scrollTrigger: {
                            trigger: section,
                            start: endStart,
                            end: pinDistance,
                            pin: '.cs-pin-shell',
                            scrub: desktop ? 0.28 : tablet ? 0.22 : 0.12,
                            anticipatePin: 1,
                            fastScrollEnd: mobile,
                            invalidateOnRefresh: true,
                        },
                    })

                    masterTl
                        .addLabel('compact-preview', 0)
                        .to({}, {
                            duration: desktop ? 0.1 : tablet ? 0.08 : 0.06,
                        }, 'compact-preview')
                        .addLabel('stage-enter', 0.1)
                        .to('.cs-stage-fill', {
                            opacity: 1,
                            duration: desktop ? 0.2 : 0.18,
                        }, 'stage-enter')
                        .to('.cs-stage-base, .cs-card-shell', {
                            backgroundColor: '#410907',
                            duration: desktop ? 0.24 : 0.2,
                        }, 'stage-enter')
                        .addLabel('card-settle', 0.14)
                        .to('.cs-card-shell', {
                            scale: 1,
                            y: 0,
                            clipPath: 'inset(0% 0% 0% 0% round 0px)',
                            borderRadius: 0,
                            duration: desktop ? 0.4 : tablet ? 0.34 : 0.28,
                        }, 'card-settle')
                        .to('.cs-image-wrap img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            duration: desktop ? 0.4 : tablet ? 0.34 : 0.28,
                        }, 'card-settle')
                        .addLabel('content-reveal', mobile ? 0.42 : 0.5)
                        .to('.cs-title', {
                            y: 0,
                            opacity: 1,
                            duration: mobile ? 0.1 : 0.08,
                        }, 'content-reveal')
                        .to('.cs-subtext', {
                            y: 0,
                            opacity: 1,
                            duration: mobile ? 0.12 : 0.08,
                        }, mobile ? 'content-reveal+=0.08' : 'content-reveal+=0.05')
                        .to('.cs-btn', {
                            y: 0,
                            opacity: 1,
                            duration: mobile ? 0.12 : 0.08,
                        }, mobile ? 'content-reveal+=0.16' : 'content-reveal+=0.1')
                        .to('.cs-chef-info', {
                            y: 0,
                            opacity: 1,
                            duration: mobile ? 0.12 : 0.08,
                        }, mobile ? 'content-reveal+=0.22' : 'content-reveal+=0.14')
                        .to('.cs-title', {
                            WebkitTextStrokeColor: '#ffffff',
                            backgroundSize: '100% 100%',
                            duration: mobile ? 0.18 : 0.22,
                            ease: 'power2.out',
                        }, mobile ? 'content-reveal+=0.12' : 'content-reveal+=0.2')
                        .addLabel('hold', mobile ? 0.74 : 0.66)
                        .to({}, {
                            duration: desktop ? 0.34 : tablet ? 0.3 : 0.24,
                        }, 'hold')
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
                <div className="cs-stage-base" aria-hidden="true" />
                <div className="cs-stage-fill" aria-hidden="true" />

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
