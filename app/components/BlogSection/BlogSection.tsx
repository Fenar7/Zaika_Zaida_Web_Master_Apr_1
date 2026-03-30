'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '../SectionTitle/SectionTitle'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const posts = [
    {
        id: 1,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
    {
        id: 2,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
    {
        id: 3,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
]

const BlogSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const section = sectionRef.current
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) return

        section.classList.add('bs-enhanced')

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>('.bs-card')
            const mm = gsap.matchMedia()

            mm.add(
                {
                    desktop: '(min-width: 1025px)',
                    tablet: '(min-width: 641px) and (max-width: 1024px)',
                    mobile: '(max-width: 640px)',
                },
                (context) => {
                    const { desktop, tablet } = context.conditions as {
                        desktop?: boolean
                        tablet?: boolean
                        mobile?: boolean
                    }

                    const headingY = desktop ? 92 : tablet ? 64 : 34
                    const copyY = desktop ? 38 : 24
                    const cardY = desktop ? 130 : tablet ? 86 : 38
                    const imageScale = desktop ? 1.22 : tablet ? 1.16 : 1.08
                    const cardRotate = desktop ? 8 : tablet ? 5 : 0

                    gsap.set('.bs-header .st-eyebrow', {
                        y: 18,
                        opacity: 0,
                    })
                    gsap.set('.bs-header .st-heading', {
                        y: headingY,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })
                    gsap.set('.bs-header .st-btn', {
                        y: 24,
                        scale: 0.9,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0% round 999px)',
                    })
                    gsap.set('.bs-header .st-subtext', {
                        y: copyY,
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0%)',
                    })

                    gsap.set(cards, {
                        y: cardY,
                        opacity: 0,
                        rotateX: -cardRotate,
                        rotateY: (index) => {
                            if (!desktop) return 0
                            return index === 1 ? 0 : index % 2 === 0 ? -8 : 8
                        },
                        transformPerspective: 1600,
                        transformOrigin: '50% 100%',
                    })
                    gsap.set('.bs-card-shell', {
                        clipPath: desktop
                            ? 'inset(18% 10% 16% 10% round 28px)'
                            : tablet
                                ? 'inset(12% 8% 12% 8% round 22px)'
                                : 'inset(0% 0% 0% 0% round 18px)',
                    })
                    gsap.set('.bs-card-img-wrap img', {
                        scale: imageScale,
                        filter: 'brightness(0.72) saturate(0.92)',
                    })
                    gsap.set('.bs-card-shine', {
                        opacity: 0.75,
                        xPercent: -24,
                        yPercent: -10,
                    })
                    gsap.set('.bs-date-badge', {
                        y: 18,
                        opacity: 0,
                        scale: 0.92,
                    })
                    gsap.set('.bs-card-body', {
                        y: desktop ? 32 : 22,
                        opacity: 0,
                    })
                    gsap.set('.bs-card-meta-line', {
                        scaleX: 0,
                        transformOrigin: '0% 50%',
                        opacity: 0.35,
                    })

                    const introTl = gsap.timeline({
                        defaults: { ease: 'power3.out' },
                        scrollTrigger: {
                            trigger: section,
                            start: desktop ? 'top 78%' : 'top 84%',
                            toggleActions: 'play none none reset',
                        },
                    })

                    introTl
                        .to('.bs-header .st-eyebrow', {
                            y: 0,
                            opacity: 1,
                            duration: 0.45,
                        }, 0)
                        .to('.bs-header .st-heading', {
                            y: 0,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 1,
                            ease: 'expo.out',
                        }, 0.08)
                        .to('.bs-header .st-btn', {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0% round 999px)',
                            duration: 0.74,
                            ease: 'back.out(1.45)',
                        }, 0.24)
                        .to('.bs-header .st-subtext', {
                            y: 0,
                            opacity: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 0.78,
                        }, 0.3)
                        .to(cards, {
                            y: 0,
                            opacity: 1,
                            rotateX: 0,
                            rotateY: 0,
                            duration: 1.18,
                            stagger: {
                                each: desktop ? 0.12 : 0.08,
                                from: 'start',
                            },
                            ease: 'expo.out',
                        }, 0.32)
                        .to('.bs-card-shell', {
                            clipPath: 'inset(0% 0% 0% 0% round 20px)',
                            duration: 1,
                            stagger: desktop ? 0.12 : 0.08,
                        }, 0.42)
                        .to('.bs-card-img-wrap img', {
                            scale: 1,
                            filter: 'brightness(1) saturate(1)',
                            duration: 1.18,
                            stagger: desktop ? 0.12 : 0.08,
                            ease: 'expo.out',
                        }, 0.42)
                        .to('.bs-card-shine', {
                            opacity: 0.14,
                            xPercent: 0,
                            yPercent: 0,
                            duration: 1.05,
                            stagger: desktop ? 0.12 : 0.08,
                        }, 0.46)
                        .to('.bs-date-badge', {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            duration: 0.62,
                            stagger: desktop ? 0.12 : 0.08,
                            ease: 'back.out(1.55)',
                        }, 0.62)
                        .to('.bs-card-body', {
                            y: 0,
                            opacity: 1,
                            duration: 0.72,
                            stagger: desktop ? 0.12 : 0.08,
                        }, 0.72)
                        .to('.bs-card-meta-line', {
                            scaleX: 1,
                            opacity: 1,
                            duration: 0.55,
                            stagger: desktop ? 0.12 : 0.08,
                        }, 0.82)

                    cards.forEach((card, index) => {
                        const image = card.querySelector('.bs-card-img-wrap img')
                        const shine = card.querySelector('.bs-card-shine')
                        const body = card.querySelector('.bs-card-body')

                        ScrollTrigger.create({
                            trigger: card,
                            start: desktop ? 'top 92%' : 'top 88%',
                            end: desktop ? 'bottom 28%' : 'bottom 40%',
                            scrub: desktop ? 0.45 : 0.32,
                            invalidateOnRefresh: true,
                            onUpdate: (self) => {
                                const progress = self.progress
                                const direction = index % 2 === 0 ? 1 : -1

                                if (image) {
                                    gsap.to(image, {
                                        yPercent: -8 + (progress * 16 * direction),
                                        duration: 0.35,
                                        ease: 'power2.out',
                                        overwrite: 'auto',
                                    })
                                }

                                if (shine) {
                                    gsap.to(shine, {
                                        xPercent: -16 + (progress * 28),
                                        opacity: 0.1 + (progress * 0.12),
                                        duration: 0.35,
                                        ease: 'power2.out',
                                        overwrite: 'auto',
                                    })
                                }

                                if (body && desktop) {
                                    gsap.to(body, {
                                        y: progress * -10,
                                        duration: 0.35,
                                        ease: 'power2.out',
                                        overwrite: 'auto',
                                    })
                                }
                            },
                        })
                    })
                }
            )

            return () => mm.revert()
        }, sectionRef)

        return () => {
            section.classList.remove('bs-enhanced')
            ctx.revert()
        }
    }, [])

    return (
        <section ref={sectionRef} className="bs-outer" aria-label="Blog Section">
            <div className="bs-header">
                <SectionTitle
                    eyebrow="Our Blog"
                    heading="The Zaika Journal"
                    buttonLabel="Book Now"
                    subtext="Stories from our kitchen, signature dishes, ingredients, and the craft behind Malabar and continental flavours."
                />
            </div>

            <div className="bs-grid">
                {posts.map((post) => (
                    <article key={post.id} className="bs-card" aria-label={post.title}>
                        <div className="bs-card-shell">
                            <div className="bs-card-img-wrap">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="bs-card-shine" aria-hidden="true" />

                                <div className="bs-date-badge">
                                    <Image
                                        src="/images/calendar-red.png"
                                        alt="calendar"
                                        width={16}
                                        height={16}
                                        style={{ objectFit: 'contain', flexShrink: 0 }}
                                    />
                                    <span className="bs-date-text">{post.date}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bs-card-body">
                            <span className="bs-card-meta-line" aria-hidden="true" />
                            <h3 className="bs-card-title">{post.title}</h3>
                            <p className="bs-card-subtext">{post.subtext}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default BlogSection
