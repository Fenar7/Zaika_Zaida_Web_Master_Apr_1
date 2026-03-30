'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '../SectionTitle/SectionTitle'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const menuItems = [
    {
        id: 1,
        image: '/images/dosa-image.png',
        title: 'Starters',
        description: 'Crisp, spicy starters built for crunch, heat, and a clean premium finish.',
    },
    {
        id: 2,
        image: '/images/zaika-zaida-way-1.png',
        title: 'Mains',
        description: 'Hearty mains with rich gravies, grilled cuts, and balanced Malabar spice depth.',
    },
    {
        id: 3,
        image: '/images/zaika-zaida-way-2.png',
        title: 'Rice & Biriyani',
        description: 'Fragrant rice and biriyani, layered masala, slow-cooked aromas, perfect with sides always.',
    },
    {
        id: 4,
        image: '/images/about-image-1.png',
        title: 'Breads',
        description: 'Soft hot breads, tandoor-fresh, made to scoop gravies and elevate every bite.',
    },
    {
        id: 5,
        image: '/images/about-image-2.png',
        title: 'Desserts',
        description: 'Sweet finishes with warm aromas, premium sweetness, and just enough richness.',
    },
]

const MenuSection = () => {
    const sectionRef = useRef<HTMLDivElement | null>(null)
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: 'start',
        dragFree: true,
    })

    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(true)

    const onSelect = useCallback(() => {
        if (!emblaApi) return
        setCanScrollPrev(emblaApi.canScrollPrev())
        setCanScrollNext(emblaApi.canScrollNext())
    }, [emblaApi])

    useEffect(() => {
        if (!emblaApi) return

        const syncScrollState = () => {
            setCanScrollPrev(emblaApi.canScrollPrev())
            setCanScrollNext(emblaApi.canScrollNext())
        }

        emblaApi.on('select', onSelect)
        emblaApi.on('reInit', onSelect)

        const frame = window.requestAnimationFrame(syncScrollState)

        return () => {
            window.cancelAnimationFrame(frame)
            emblaApi.off('select', onSelect)
            emblaApi.off('reInit', onSelect)
        }
    }, [emblaApi, onSelect])

    useEffect(() => {
        if (!sectionRef.current) return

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
                        mobile?: boolean
                    }

                    const headingOffset = desktop ? 88 : tablet ? 58 : 34
                    const subtextOffset = desktop ? 44 : 24
                    const cardLift = desktop ? 84 : tablet ? 56 : 34
                    const cardTilt = desktop ? 7 : tablet ? 5 : 3

                    gsap.set('.ms-outer .st-heading', {
                        y: headingOffset,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.ms-outer .st-btn', {
                        y: desktop ? 28 : 18,
                        opacity: 0,
                        scale: 0.92,
                        clipPath: 'inset(0% 0% 100% 0% round 999px)',
                    })
                    gsap.set('.ms-outer .st-subtext', {
                        y: subtextOffset,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.ms-card', {
                        y: cardLift,
                        rotateX: -cardTilt,
                        rotateY: 7,
                        opacity: 0,
                    })
                    gsap.set('.ms-card-img', {
                        clipPath: desktop
                            ? 'inset(16% 10% 16% 10% round 24px)'
                            : 'inset(10% 8% 10% 8% round 18px)',
                    })
                    gsap.set('.ms-card-img img', {
                        scale: desktop ? 1.22 : 1.12,
                        filter: 'brightness(0.74) saturate(1.02)',
                    })
                    gsap.set('.ms-card-text h5, .ms-card-text p', {
                        y: desktop ? 26 : 16,
                        opacity: 0,
                    })
                    gsap.set('.ms-arrow', {
                        scale: 0.78,
                        opacity: 0,
                    })

                    const tl = gsap.timeline({
                        defaults: { ease: 'power3.out' },
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: desktop ? 'top 78%' : 'top 84%',
                            once: true,
                        },
                    })

                    tl.to('.ms-outer .st-heading', {
                        y: 0,
                        opacity: 1,
                        clipPath: 'inset(0% 0% 0% 0%)',
                        duration: 1.05,
                        ease: 'expo.out',
                    }, 0)
                        .to('.ms-outer .st-btn', {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            clipPath: 'inset(0% 0% 0% 0% round 999px)',
                            duration: 0.82,
                            ease: 'back.out(1.5)',
                        }, 0.18)
                        .to('.ms-outer .st-subtext', {
                            y: 0,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.85,
                            ease: 'power3.out',
                        }, 0.26)
                        .to('.ms-card', {
                            y: 0,
                            rotateX: 0,
                            rotateY: 0,
                            opacity: 1,
                            duration: 1.1,
                            stagger: {
                                each: 0.09,
                                from: 'start',
                            },
                            ease: 'expo.out',
                        }, 0.36)
                        .to('.ms-card-img', {
                            clipPath: 'inset(0% 0% 0% 0% round 17px)',
                            duration: 1,
                            stagger: 0.09,
                            ease: 'power3.out',
                        }, 0.42)
                        .to('.ms-card-img img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            duration: 1.15,
                            stagger: 0.09,
                            ease: 'expo.out',
                        }, 0.42)
                        .to('.ms-card-text h5', {
                            y: 0,
                            opacity: 1,
                            duration: 0.7,
                            stagger: 0.08,
                        }, 0.62)
                        .to('.ms-card-text p', {
                            y: 0,
                            opacity: 1,
                            duration: 0.72,
                            stagger: 0.08,
                        }, 0.74)
                        .to('.ms-arrow', {
                            scale: 1,
                            opacity: 1,
                            duration: 0.65,
                            stagger: 0.08,
                            ease: 'back.out(1.4)',
                        }, 0.96)
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

    return (
        <div id="menu" ref={sectionRef} className="ms-outer">

            {/* ── Title row (reusable SectionTitle) ── */}
            <div className="ms-title-wrap">
                <SectionTitle
                    heading="Explore our seasonal menu"
                    buttonLabel="Explore Menu"
                    subtext="Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish."
                />
            </div>

            {/* ── Slider — full-width, extends past container right edge ── */}
            <div className="ms-slider-section">
                <div className="ms-embla" ref={emblaRef}>
                    <div className="ms-embla-track">
                        {menuItems.map((item) => (
                            <div className="ms-card" key={item.id}>
                                <div className="ms-card-img">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                                    />
                                </div>
                                <div className="ms-card-text">
                                    <h5>{item.title}</h5>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation arrows */}
                <button
                    className={`ms-arrow ms-arrow--prev ${!canScrollPrev ? 'disabled' : ''}`}
                    onClick={scrollPrev}
                    aria-label="Previous"
                    disabled={!canScrollPrev}
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M13 4L7 10L13 16" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <button
                    className={`ms-arrow ms-arrow--next ${!canScrollNext ? 'disabled' : ''}`}
                    onClick={scrollNext}
                    aria-label="Next"
                    disabled={!canScrollNext}
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M7 4L13 10L7 16" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>

        </div>
    )
}

export default MenuSection
