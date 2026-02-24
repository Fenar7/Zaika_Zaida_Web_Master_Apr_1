import React from 'react'
import Image from 'next/image'
import './style.scss'

const ContactCtaSection = () => {
    return (
        <section className="cta-outer" aria-label="Contact CTA">
            <div className="cta-card">

                {/* ── Background image ── */}
                <div className="cta-bg-img">
                    <Image
                        src="/images/about-image-1.png"
                        alt=""
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        sizes="100vw"
                        priority={false}
                    />
                </div>

                {/* ── Dark gradient overlay ── */}
                <div className="cta-overlay" />

                {/* ── Bottom content row: title-left | subtext+buttons-right ── */}
                <div className="cta-content">

                    {/* Left — eyebrow + title */}
                    <div className="cta-left">
                        <span className="cta-eyebrow">Get in Touch</span>
                        <h2 className="cta-title">
                            Ready to have the<br /> Zaika Experience
                        </h2>
                    </div>

                    {/* Right — subtext + two buttons */}
                    <div className="cta-right">
                        <p className="cta-subtext">
                            Explore the dishes we're known for, or reach out to plan your next visit or event.
                        </p>

                        <div className="cta-buttons">
                            {/* Menu — outline style */}
                            <button className="cta-btn cta-btn--outline" aria-label="Menu">
                                Menu
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="M3 6h18M3 12h18M3 18h18" />
                                </svg>
                            </button>

                            {/* Contact us — filled red-orange */}
                            <button className="cta-btn cta-btn--filled" aria-label="Contact us">
                                Contact us
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.25h3a2 2 0 012 1.72c.13 1 .36 1.97.7 2.9a2 2 0 01-.45 2.11L6.09 8.26a16 16 0 006.65 6.65l1.27-1.28a2 2 0 012.11-.45c.93.34 1.9.57 2.9.7A2 2 0 0122 16.92z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ContactCtaSection