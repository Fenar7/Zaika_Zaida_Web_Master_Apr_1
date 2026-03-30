'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const dishes = [
    {
        id: 1,
        image: '/images/about-image-1.png',
        title: 'Salt Chicken',
        subtitle: 'Salt crust chicken fried chicken premium plating dark background',
    },
    {
        id: 2,
        image: '/images/about-image-1.png',
        title: 'Infused Chicken',
        subtitle: 'Spice marinated roasted chicken premium plating moody lighting',
    },
    {
        id: 3,
        image: '/images/about-image-1.png',
        title: 'Malabar Biryani',
        subtitle: 'Layered saffron rice slow-cooked with spiced chicken and caramelised onion',
    },
    {
        id: 4,
        image: '/images/about-image-1.png',
        title: 'Pepper Roast',
        subtitle: 'Black pepper gloss, roasted aromatics, and a deep smoky finish',
    },
    {
        id: 5,
        image: '/images/about-image-1.png',
        title: 'Signature Grill',
        subtitle: 'Fire-finished cuts with infused spice oils and a cleaner premium bite',
    },
]

const titleLines = ['The', 'Zaika Zaida', 'Picks']

const SpecialDishes = () => {
    const sectionRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const section = sectionRef.current
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (reduceMotion) return

        section.classList.add('sd-enhanced')

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>('.sd-card')
            const titleEls = gsap.utils.toArray<HTMLElement>('.sd-title-line')
            const titleRoot = section.querySelector('.sd-title')
            const subtitleEl = section.querySelector('.sd-subtext')
            const buttonEl = section.querySelector('.sd-btn')
            const stageEl = section.querySelector('.sd-right')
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

                    const hasStage = Boolean(desktop || tablet)

                    gsap.set(titleEls, {
                        yPercent: 132,
                        opacity: 0,
                        rotateX: -72,
                        transformOrigin: '0% 100%',
                    })
                    gsap.set(titleRoot, {
                        color: 'transparent',
                        WebkitTextStrokeColor: '#ffffff',
                    })
                    gsap.set(subtitleEl, {
                        y: 34,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                        filter: 'blur(10px)',
                    })
                    gsap.set(buttonEl, {
                        y: 28,
                        opacity: 0,
                        scale: 0.88,
                        clipPath: 'inset(0% 0% 100% 0% round 999px)',
                        filter: 'blur(10px)',
                    })

                    if (!hasStage) {
                        gsap.set(cards, {
                            y: 56,
                            opacity: 0,
                            rotateX: -8,
                        })
                        gsap.set('.sd-card-img img', {
                            scale: 1.1,
                            filter: 'brightness(0.84) saturate(0.94)',
                        })
                        gsap.set('.sd-card-overlay', {
                            opacity: 0.82,
                        })
                        gsap.set('.sd-card-content', {
                            y: 20,
                            opacity: 0,
                        })

                        const mobileTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
                        mobileTl
                            .to(titleEls, {
                                yPercent: 0,
                                opacity: 1,
                                rotateX: 0,
                                duration: 1,
                                stagger: 0.08,
                                ease: 'expo.out',
                            }, 0)
                            .to(titleRoot, {
                                WebkitTextStrokeColor: '#EE5631',
                                duration: 0.9,
                                ease: 'power2.out',
                            }, 0.18)
                            .to(subtitleEl, {
                                y: 0,
                                opacity: 1,
                                clipPath: 'inset(0% 0% 0% 0%)',
                                filter: 'blur(0px)',
                                duration: 0.82,
                            }, 0.26)
                            .to(buttonEl, {
                                y: 0,
                                opacity: 1,
                                scale: 1,
                                clipPath: 'inset(0% 0% 0% 0% round 999px)',
                                filter: 'blur(0px)',
                                duration: 0.8,
                                ease: 'back.out(1.5)',
                            }, 0.36)
                            .to(cards, {
                                y: 0,
                                opacity: 1,
                                rotateX: 0,
                                duration: 0.98,
                                stagger: 0.1,
                                ease: 'expo.out',
                            }, 0.22)
                            .to('.sd-card-img img', {
                                scale: 1,
                                filter: 'brightness(1) saturate(1)',
                                duration: 1.05,
                                stagger: 0.1,
                                ease: 'expo.out',
                            }, 0.28)
                            .to('.sd-card-overlay', {
                                opacity: 0.7,
                                duration: 0.9,
                                stagger: 0.08,
                            }, 0.3)
                            .to('.sd-card-content', {
                                y: 0,
                                opacity: 1,
                                duration: 0.72,
                                stagger: 0.1,
                            }, 0.42)

                        ScrollTrigger.create({
                            trigger: section,
                            start: 'top 78%',
                            once: true,
                            animation: mobileTl,
                        })

                        return
                    }

                    const activeHeight = desktop ? 408 : 352
                    const previewHeight = desktop ? 120 : 102
                    const stageHeight = Math.max(
                        activeHeight + previewHeight * 2 + 64,
                        Math.min(window.innerHeight * (desktop ? 0.78 : 0.72), desktop ? 780 : 690)
                    )
                    const stageCenterY = stageHeight / 2
                    const maxTravel = (activeHeight + previewHeight) * 0.58
                    const maxIndexFloat = dishes.length - 1
                    const maxIndex = dishes.length - 1
                    const cardRefs = cards.map((card) => ({
                        card,
                        image: card.querySelector('.sd-card-img img'),
                        overlay: card.querySelector('.sd-card-overlay'),
                        content: card.querySelector('.sd-card-content'),
                        title: card.querySelector('.sd-card-title'),
                        subtitle: card.querySelector('.sd-card-subtitle'),
                        arrow: card.querySelector('.sd-card-arrow'),
                    }))

                    const clamp = gsap.utils.clamp
                    const mapRange = gsap.utils.mapRange

                    gsap.set(stageEl, {
                        height: stageHeight,
                    })

                    const renderStage = (activeFloat: number) => {
                        cardRefs.forEach((entry, index) => {
                            const delta = index - activeFloat
                            const absDelta = Math.abs(delta)
                            const direction = delta === 0 ? 0 : delta > 0 ? 1 : -1
                            const normalized = clamp(-2.2, 2.2, delta)
                            const cardHeight = mapRange(0, 1.15, activeHeight, previewHeight, clamp(0, 1.15, absDelta))
                            const compressedY = Math.sign(normalized) * Math.pow(Math.abs(normalized), 0.92) * maxTravel
                            const y = stageCenterY - (cardHeight / 2) + compressedY
                            const x = direction * mapRange(0, 1.4, 0, desktop ? 22 : 16, clamp(0, 1.4, absDelta))
                            const scale = mapRange(0, 1.35, 1, 0.945, clamp(0, 1.35, absDelta))
                            const imageScale = mapRange(0, 1.35, 1, 1.1, clamp(0, 1.35, absDelta))
                            const overlayOpacity = mapRange(0, 1.35, 0.68, 0.83, clamp(0, 1.35, absDelta))
                            const contentOpacity = clamp(0, 1, 1 - absDelta * 0.82)
                            const subtitleOpacity = clamp(0, 1, 1 - absDelta * 1.08)
                            const arrowOpacity = clamp(0, 1, 1 - absDelta * 0.9)
                            const brightness = mapRange(0, 1.35, 1, 0.8, clamp(0, 1.35, absDelta))
                            const saturate = mapRange(0, 1.35, 1, 0.9, clamp(0, 1.35, absDelta))
                            const opacity = absDelta >= 2.05 ? 0 : clamp(0, 1, 1 - Math.max(0, absDelta - 1.15) * 1.18)
                            const zIndex = Math.round(100 - absDelta * 10)
                            const rotateX = direction * mapRange(0, 1.6, 0, -6, clamp(0, 1.6, absDelta))

                            gsap.set(entry.card, {
                                y,
                                x,
                                height: cardHeight,
                                scale,
                                opacity,
                                zIndex,
                                rotateX,
                                transformOrigin: '50% 50%',
                            })

                            if (entry.image) {
                                gsap.set(entry.image, {
                                    scale: imageScale,
                                    filter: `brightness(${brightness}) saturate(${saturate})`,
                                })
                            }

                            if (entry.overlay) {
                                gsap.set(entry.overlay, {
                                    opacity: overlayOpacity,
                                })
                            }

                            if (entry.content) {
                                gsap.set(entry.content, {
                                    opacity: contentOpacity,
                                    y: mapRange(0, 1.2, 0, direction * 10, clamp(0, 1.2, absDelta)),
                                })
                            }

                            if (entry.title) {
                                gsap.set(entry.title, {
                                    opacity: clamp(0, 1, 1 - absDelta * 0.5),
                                })
                            }

                            if (entry.subtitle) {
                                gsap.set(entry.subtitle, {
                                    opacity: subtitleOpacity,
                                    y: mapRange(0, 1.2, 0, 8, clamp(0, 1.2, absDelta)),
                                })
                            }

                            if (entry.arrow) {
                                gsap.set(entry.arrow, {
                                    opacity: arrowOpacity,
                                    scale: mapRange(0, 1.25, 1, 0.88, clamp(0, 1.25, absDelta)),
                                })
                            }
                        })
                    }

                    gsap.set(cards, {
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: 0,
                    })
                    renderStage(0)

                    const renderIntro = (progress: number) => {
                        const clamped = clamp(0, 1, progress)
                        const eased = gsap.parseEase('power3.out')(clamped)
                        const strokeMix = 255 - Math.round(17 * eased)

                        titleEls.forEach((line, index) => {
                            const localProgress = clamp(0, 1, eased * 1.18 - index * 0.12)
                            const localEase = gsap.parseEase('expo.out')(localProgress)

                            gsap.set(line, {
                                yPercent: 132 - (132 * localEase),
                                opacity: localEase,
                                rotateX: -72 + (72 * localEase),
                            })
                        })

                        gsap.set(titleRoot, {
                            color: 'transparent',
                            WebkitTextStrokeColor: `rgb(${strokeMix}, ${Math.round(255 - 169 * eased)}, ${Math.round(255 - 206 * eased)})`,
                        })

                        gsap.set(subtitleEl, {
                            y: 34 - (34 * eased),
                            opacity: Math.max(0, eased - 0.12) / 0.88,
                            clipPath: `inset(0% 0% ${(1 - eased) * 100}% 0%)`,
                            filter: `blur(${(1 - eased) * 10}px)`,
                        })

                        gsap.set(buttonEl, {
                            y: 28 - (28 * eased),
                            opacity: Math.max(0, eased - 0.22) / 0.78,
                            scale: 0.88 + (0.12 * eased),
                            clipPath: `inset(0% 0% ${(1 - eased) * 100}% 0% round 999px)`,
                            filter: `blur(${(1 - eased) * 10}px)`,
                        })
                    }

                    renderIntro(0)

                    ScrollTrigger.create({
                        trigger: section,
                        start: 'top top',
                        end: `+=${window.innerHeight * (desktop ? 4.6 : 4.1)}`,
                        pin: '.sd-inner',
                        scrub: 0.28,
                        snap: maxIndex > 0 ? {
                            snapTo: (value: number) => Math.round(value * maxIndex) / maxIndex,
                            duration: { min: 0.18, max: 0.34 },
                            ease: 'power2.inOut',
                        } : undefined,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            renderIntro(self.progress / 0.22)
                            renderStage(self.progress * maxIndexFloat)
                        },
                    })
                }
            )

            return () => mm.revert()
        }, sectionRef)

        return () => {
            section.classList.remove('sd-enhanced')
            ctx.revert()
        }
    }, [])

    return (
        <section ref={sectionRef} className="sd-outer" aria-label="Special Dishes">
            <div className="sd-inner">
                <div className="sd-left">
                    <h2 className="sd-title">
                        {titleLines.map((line) => (
                            <span key={line} className="sd-title-line-wrap">
                                <span className="sd-title-line">{line}</span>
                            </span>
                        ))}
                    </h2>
                    <p className="sd-subtext">
                        The dishes that define our flavour, bold, refined, and worth returning for.
                    </p>
                    <button className="sd-btn" aria-label="Explore Our Menu">
                        Explore Our Menu
                        <Image
                            src="/images/right-arrow-icon.png"
                            alt=""
                            width={17}
                            height={17}
                            style={{ objectFit: 'contain' }}
                        />
                    </button>
                </div>

                <div className="sd-right">
                    {dishes.map((dish) => (
                        <article key={dish.id} className="sd-card">
                            <div className="sd-card-img">
                                <Image
                                    src={dish.image}
                                    alt={dish.title}
                                    fill
                                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                />
                            </div>

                            <div className="sd-card-overlay" />

                            <div className="sd-card-content">
                                <div className="sd-card-text">
                                    <h5 className="sd-card-title">{dish.title}</h5>
                                    <p className="sd-card-subtitle">{dish.subtitle}</p>
                                </div>
                                <button className="sd-card-arrow" aria-label={`View ${dish.title}`}>
                                    <Image
                                        src="/images/right-arrow-icon.png"
                                        alt=""
                                        width={25}
                                        height={25}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SpecialDishes
