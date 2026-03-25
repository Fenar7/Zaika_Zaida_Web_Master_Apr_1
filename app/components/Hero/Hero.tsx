'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import './style.scss';

const titleLines = [
    ['Discovering'],
    ['The', 'Finest'],
    ['Flavors', 'Of'],
    ['Malabar!'],
];

const descriptionLines = [
    ['From', 'Malabar', 'classics', 'to', 'infused', 'specials,'],
    ['bold', 'flavour', 'built', 'with', 'precision', 'and', 'care.'],
];

const Hero = () => {
    const heroRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!heroRef.current) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
            });

            tl.set('.hero-bg img', {
                scale: 1.16,
                xPercent: -2,
                yPercent: 1,
                filter: 'brightness(0.78) saturate(1.06)',
                transformOrigin: '52% 48%',
            })
                .set('.hero-overlay', {
                    opacity: 1.08,
                })
                .set('.brand-line', {
                    scaleX: 0,
                    transformOrigin: '100% 50%',
                })
                .set('.brand-text', {
                    y: 24,
                    opacity: 0,
                })
                .set('.hero-top-right', {
                    x: 36,
                    opacity: 1,
                })
                .set('.hero-title-line', {
                    yPercent: 118,
                    rotationX: -78,
                    skewY: 6,
                    opacity: 0,
                    transformOrigin: '0% 100%',
                })
                .set('.hero-title-word', {
                    yPercent: 135,
                    rotationX: -88,
                    rotationY: 14,
                    opacity: 0,
                    filter: 'blur(10px)',
                    transformOrigin: '50% 100%',
                })
                .set('.hero-description-line', {
                    yPercent: 118,
                    opacity: 0,
                    filter: 'blur(6px)',
                })
                .set('.hero-description-word', {
                    yPercent: 110,
                    opacity: 0,
                    filter: 'blur(8px)',
                })
                .set('.hero-cta-buttons button', {
                    y: 32,
                    scale: 0.92,
                    opacity: 0,
                    clipPath: 'inset(0% 0% 100% 0% round 999px)',
                })
                .set('.hero-watermark', {
                    y: 44,
                    opacity: 0,
                    scale: 0.76,
                    rotate: -14,
                })
                .set('.hero-bottom-left', {
                    y: 18,
                })
                .set('.hero-top-right, .hero-bottom-left, .hero-title', {
                    transformPerspective: 1400,
                })
                .to('.hero-bg img', {
                    scale: 1,
                    xPercent: 0,
                    yPercent: 0,
                    filter: 'brightness(1) saturate(1)',
                    duration: 2.2,
                    ease: 'expo.out',
                }, 0)
                .to('.hero-overlay', {
                    opacity: 1,
                    duration: 1.8,
                    ease: 'power2.out',
                }, 0.08)
                .to('.hero-top-right', {
                    x: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                }, 0.45)
                .to('.brand-line', {
                    scaleX: 1,
                    duration: 1.1,
                    ease: 'power4.out',
                }, 0.55)
                .to('.brand-text', {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                }, 0.68)
                .to('.hero-title-line', {
                    yPercent: 0,
                    rotationX: 0,
                    skewY: 0,
                    opacity: 1,
                    duration: 1.15,
                    stagger: 0.1,
                    ease: 'expo.out',
                }, 0.8)
                .to('.hero-title-word', {
                    yPercent: 0,
                    rotationX: 0,
                    rotationY: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1.25,
                    stagger: {
                        each: 0.035,
                        from: 'end',
                    },
                    ease: 'expo.out',
                }, 0.88)
                .to('.hero-bottom-left', {
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, 1.35)
                .to('.hero-description-line', {
                    yPercent: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 0.9,
                    stagger: 0.08,
                    ease: 'power3.out',
                }, 1.42)
                .to('.hero-description-word', {
                    yPercent: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 0.75,
                    stagger: 0.025,
                    ease: 'power3.out',
                }, 1.48)
                .to('.hero-cta-buttons button', {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0% round 999px)',
                    duration: 0.95,
                    stagger: 0.1,
                    ease: 'back.out(1.5)',
                }, 1.72)
                .to('.hero-watermark', {
                    y: 0,
                    opacity: 0.2,
                    scale: 1,
                    rotate: 0,
                    duration: 1.35,
                    ease: 'expo.out',
                }, 1.3);
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="hero-section flex items-center justify-center" aria-label="Hero Section">

            {/* ── Background Image ── */}
            <div className="hero-bg">
                <Image
                    src="/images/hero-image.png"
                    alt="Chef plating a dish at Zaika Zaida"
                    fill
                    priority
                    quality={95}
                    style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
                <div className="hero-overlay" />
            </div>

            {/* ── Content Grid ── */}
            <div className="hero-content container">

                {/* TOP-RIGHT: brand label + main title */}
                <div className="hero-top-right">
                    <div className="hero-brand-label">
                        <span className="brand-line" aria-hidden="true" />
                        <span className="brand-text">THE HOUSE OF ZAIKA ZAIDA</span>
                    </div>

                    <h1 className="hero-title">
                        {titleLines.map((line, lineIndex) => (
                            <span className="hero-title-line-wrap" key={lineIndex}>
                                <span className="hero-title-line">
                                    {line.map((word, wordIndex) => (
                                        <span className="hero-title-word" key={`${lineIndex}-${wordIndex}`}>
                                            {word}
                                            {wordIndex < line.length - 1 ? '\u00A0' : ''}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        ))}
                    </h1>
                </div>

                {/* BOTTOM-LEFT: description + CTA buttons */}
                <div className="hero-bottom-left">
                    <p className="hero-description">
                        {descriptionLines.map((line, lineIndex) => (
                            <span className="hero-description-line-wrap" key={lineIndex}>
                                <span className="hero-description-line">
                                    {line.map((word, wordIndex) => (
                                        <span className="hero-description-word" key={`${lineIndex}-${wordIndex}`}>
                                            {word}
                                            {wordIndex < line.length - 1 ? '\u00A0' : ''}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        ))}
                    </p>

                    <div className="hero-cta-buttons">

                        {/* Menu Button */}
                        <button className="btn-menu" aria-label="View Menu">
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="2" rx="1" fill="white" />
                                <rect x="3" y="11" width="18" height="2" rx="1" fill="white" />
                                <rect x="3" y="17" width="18" height="2" rx="1" fill="white" />
                            </svg>
                            Menu
                        </button>

                        {/* Contact Us Button */}
                        <button className="btn-contact" aria-label="Contact Us">
                            Contact us
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path
                                    d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                                    fill="white"
                                />
                            </svg>
                        </button>

                    </div>
                </div>

                {/* BOTTOM-RIGHT: watermark logo */}
                <div className="hero-watermark" aria-hidden="true">
                    <Image
                        src="/images/z-water-mark.png"
                        alt=""
                        width={220}
                        height={220}
                        style={{ objectFit: 'contain' }}
                    />
                </div>

            </div>
        </section>
    );
};

export default Hero;
