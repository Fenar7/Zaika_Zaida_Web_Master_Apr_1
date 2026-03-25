'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import './style.scss';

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
                scale: 1.28,
                xPercent: -4,
                yPercent: 2,
                rotation: -2.2,
                filter: 'blur(10px) brightness(0.72) saturate(1.08)',
                clipPath: 'inset(10% 8% 12% 6% round 28px)',
                transformOrigin: '52% 48%',
            })
                .set('.hero-overlay', {
                    opacity: 1.24,
                })
                .set('.hero-frame-panel', {
                    scaleX: 1,
                    transformOrigin: '50% 50%',
                })
                .set('.hero-frame-glow', {
                    opacity: 0,
                    scaleX: 0.85,
                })
                .set('.brand-line', {
                    scaleX: 0,
                    transformOrigin: '100% 50%',
                })
                .set('.brand-text', {
                    y: 24,
                    opacity: 0,
                })
                .set('.hero-title-line', {
                    yPercent: 115,
                    rotateX: -82,
                    skewY: 7,
                    opacity: 0,
                    transformOrigin: '0% 100%',
                })
                .set('.hero-description-line', {
                    yPercent: 115,
                    opacity: 0,
                    filter: 'blur(6px)',
                })
                .set('.hero-cta-buttons button', {
                    y: 32,
                    scale: 0.9,
                    opacity: 0,
                })
                .set('.hero-watermark', {
                    y: 30,
                    opacity: 0,
                    scale: 0.82,
                    rotate: -10,
                })
                .set('.hero-top-right, .hero-bottom-left', {
                    transformPerspective: 1400,
                })
                .to('.hero-frame-panel--left', {
                    xPercent: -108,
                    duration: 1.45,
                    ease: 'power4.inOut',
                }, 0)
                .to('.hero-frame-panel--right', {
                    xPercent: 108,
                    duration: 1.45,
                    ease: 'power4.inOut',
                }, 0)
                .to('.hero-frame-glow', {
                    opacity: 0.7,
                    scaleX: 1,
                    duration: 0.55,
                    ease: 'power2.out',
                }, 0.18)
                .to('.hero-frame-glow', {
                    opacity: 0,
                    xPercent: 24,
                    duration: 0.9,
                    ease: 'power2.out',
                }, 0.65)
                .to('.hero-bg img', {
                    scale: 1,
                    xPercent: 0,
                    yPercent: 0,
                    rotation: 0,
                    filter: 'blur(0px) brightness(1) saturate(1)',
                    clipPath: 'inset(0% 0% 0% 0% round 0px)',
                    duration: 2.4,
                    ease: 'expo.out',
                }, 0)
                .to('.hero-overlay', {
                    opacity: 1,
                    duration: 2,
                    ease: 'power2.out',
                }, 0.08)
                .to('.brand-line', {
                    scaleX: 1,
                    duration: 1.25,
                    ease: 'power4.out',
                }, 0.82)
                .to('.brand-text', {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                }, 0.96)
                .to('.hero-title-line', {
                    yPercent: 0,
                    rotateX: 0,
                    skewY: 0,
                    opacity: 1,
                    duration: 1.25,
                    stagger: 0.11,
                    ease: 'expo.out',
                }, 1.02)
                .to('.hero-description-line', {
                    yPercent: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1,
                    stagger: 0.08,
                    ease: 'power3.out',
                }, 1.5)
                .to('.hero-cta-buttons button', {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 0.95,
                    stagger: 0.1,
                    ease: 'back.out(1.5)',
                }, 1.62)
                .to('.hero-watermark', {
                    y: 0,
                    opacity: 0.2,
                    scale: 1,
                    rotate: 0,
                    duration: 1.35,
                    ease: 'expo.out',
                }, 1.28);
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

            <div className="hero-cinematic-frame" aria-hidden="true">
                <span className="hero-frame-panel hero-frame-panel--left" />
                <span className="hero-frame-panel hero-frame-panel--right" />
                <span className="hero-frame-glow" />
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
                        <span className="hero-title-line-wrap"><span className="hero-title-line">Discovering</span></span>
                        <span className="hero-title-line-wrap"><span className="hero-title-line">The Finest</span></span>
                        <span className="hero-title-line-wrap"><span className="hero-title-line">Flavors Of</span></span>
                        <span className="hero-title-line-wrap"><span className="hero-title-line">Malabar!</span></span>
                    </h1>
                </div>

                {/* BOTTOM-LEFT: description + CTA buttons */}
                <div className="hero-bottom-left">
                    <p className="hero-description">
                        <span className="hero-description-line-wrap">
                            <span className="hero-description-line">From Malabar classics to infused specials,</span>
                        </span>
                        <span className="hero-description-line-wrap">
                            <span className="hero-description-line">bold flavour built with precision and care.</span>
                        </span>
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
