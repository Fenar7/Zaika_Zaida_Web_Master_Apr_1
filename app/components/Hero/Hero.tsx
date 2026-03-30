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

type HeroProps = {
    enableIntro?: boolean
}

const Hero = ({ enableIntro = true }: HeroProps) => {
    const heroRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!heroRef.current) return;
        if (!enableIntro) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
            });

            tl.set('.hero-overlay', {
                    opacity: 0.92,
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
                    yPercent: 118,
                    opacity: 0,
                })
                .set('.hero-description-line', {
                    yPercent: 102,
                    opacity: 0,
                })
                .set('.hero-description-word', {
                    yPercent: 100,
                    opacity: 0,
                })
                .set('.hero-cta-buttons button', {
                    y: 24,
                    scale: 0.94,
                    opacity: 0,
                })
                .set('.hero-watermark', {
                    x: 28,
                    y: 68,
                    opacity: 0,
                    scale: 0.68,
                    rotate: -8,
                })
                .set('.hero-bottom-left', {
                    y: 18,
                })
                .set('.hero-top-right, .hero-bottom-left, .hero-title', {
                    transformPerspective: 1400,
                })
                .to('.hero-overlay', {
                    opacity: 0.72,
                    duration: 1.35,
                    ease: 'power2.out',
                }, 0)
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
                    duration: 0.92,
                    stagger: 0.08,
                    ease: 'expo.out',
                }, 0.8)
                .to('.hero-title-word', {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.82,
                    stagger: {
                        each: 0.02,
                        from: 'start',
                    },
                    ease: 'power3.out',
                }, 0.9)
                .to('.hero-bottom-left', {
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                }, 1.08)
                .to('.hero-description-line', {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.06,
                    ease: 'power3.out',
                }, 1.16)
                .to('.hero-description-word', {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.56,
                    stagger: 0.018,
                    ease: 'power3.out',
                }, 1.2)
                .to('.hero-cta-buttons button', {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 0.66,
                    stagger: 0.08,
                    ease: 'back.out(1.5)',
                }, 1.34)
                .to('.hero-watermark', {
                    x: 0,
                    y: 0,
                    opacity: 0.34,
                    scale: 1,
                    rotate: 0,
                    duration: 1.08,
                    ease: 'expo.out',
                }, 0.98)
                .to('.hero-watermark img', {
                    yPercent: -4,
                    duration: 2.8,
                    ease: 'sine.inOut',
                    repeat: -1,
                    yoyo: true,
                }, 2.5);
        }, heroRef);

        return () => ctx.revert();
    }, [enableIntro]);

    return (
        <section id="hero" ref={heroRef} className="hero-section flex items-center justify-center" aria-label="Hero Section">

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
                <div className="hero-shirt-target" aria-hidden="true" />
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
