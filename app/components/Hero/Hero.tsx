'use client';

import React from 'react';
import Image from 'next/image';
import './style.scss';

const Hero = () => {
    return (
        <section className="hero-section flex items-center justify-center" aria-label="Hero Section">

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
                        Discovering<br />
                        The Finest<br />
                        Flavors Of<br />
                        Malabar!
                    </h1>
                </div>

                {/* BOTTOM-LEFT: description + CTA buttons */}
                <div className="hero-bottom-left">
                    <p className="hero-description">
                        From Malabar classics to infused specials,<br />
                        bold flavour built with precision and care.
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