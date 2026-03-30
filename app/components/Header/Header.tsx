"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import './style.scss';

const navLinks = [
    { label: 'Home', href: '#hero', index: '01' },
    { label: 'About', href: '#about', index: '02' },
    { label: 'Menu', href: '#menu', index: '03' },
    { label: 'Contact', href: '#contact', index: '04' },
];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const overlayRef = useRef<HTMLDivElement | null>(null);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    useLayoutEffect(() => {
        if (!overlayRef.current || !panelRef.current) return;

        const ctx = gsap.context(() => {
            const overlay = overlayRef.current;
            const panel = panelRef.current;
            const backdrop = overlay?.querySelector('.menu-overlay__backdrop');
            const wash = overlay?.querySelector('.menu-overlay__wash');
            const navItems = overlay?.querySelectorAll('.menu-overlay__nav-link');
            const metaItems = overlay?.querySelectorAll('.menu-overlay__eyebrow, .menu-overlay__copy, .menu-overlay__contact-pill');
            const footerItems = overlay?.querySelectorAll('.menu-overlay__social, .menu-overlay__footer-line');

            if (!overlay || !panel || !backdrop || !wash || !navItems || !metaItems || !footerItems) return;

            gsap.set(overlay, {
                autoAlpha: 0,
                pointerEvents: 'none',
            });
            gsap.set(backdrop, {
                opacity: 0,
            });
            gsap.set(wash, {
                opacity: 0,
                scale: 1.08,
            });
            gsap.set(panel, {
                opacity: 0,
                y: 32,
                scale: 0.985,
                clipPath: 'inset(8% 10% 12% 10% round 38px)',
            });
            gsap.set(navItems, {
                y: 34,
                opacity: 0,
            });
            gsap.set(metaItems, {
                y: 18,
                opacity: 0,
            });
            gsap.set(footerItems, {
                y: 14,
                opacity: 0,
            });

            const tl = gsap.timeline({
                paused: true,
                defaults: { ease: 'power3.out' },
            });

            tl.to(overlay, {
                autoAlpha: 1,
                pointerEvents: 'auto',
                duration: 0.01,
            }, 0)
                .to(backdrop, {
                    opacity: 1,
                    duration: 0.42,
                    ease: 'power2.out',
                }, 0)
                .to(wash, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.72,
                    ease: 'expo.out',
                }, 0)
                .to(panel, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0% round 30px)',
                    duration: 0.78,
                    ease: 'expo.out',
                }, 0.04)
                .to(metaItems, {
                    y: 0,
                    opacity: 1,
                    duration: 0.52,
                    stagger: 0.08,
                }, 0.2)
                .to(navItems, {
                    y: 0,
                    opacity: 1,
                    duration: 0.62,
                    stagger: 0.075,
                }, 0.26)
                .to(footerItems, {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.06,
                }, 0.42);

            timelineRef.current = tl;
        }, overlayRef);

        return () => {
            timelineRef.current = null;
            ctx.revert();
        };
    }, []);

    useEffect(() => {
        const timeline = timelineRef.current;
        if (!timeline) return;

        const previousOverflow = document.body.style.overflow;

        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            timeline.play();
        } else {
            timeline.reverse();
            document.body.style.overflow = previousOverflow;
        }

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isMenuOpen]);

    useEffect(() => {
        if (!isMenuOpen) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsMenuOpen(false);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            <header className="header-container-main flex items-center justify-center">
                <div className="header-container container mx-auto">
                    <div className="left-section">
                        <div className="logo-container">
                            <Link href="#hero" aria-label="Zaika Zaida home">
                                <Image
                                    src="/images/zaika-zaida-header-logo.png"
                                    alt="Zaika Zaida"
                                    width={180}
                                    height={56}
                                    priority
                                />
                            </Link>
                        </div>
                        <div className="social-icons-container">
                            <div className="insta-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                    <path d="M10.5023 4.87225C7.52276 4.87225 5.11941 7.16166 5.11941 10C5.11941 12.8383 7.52276 15.1277 10.5023 15.1277C13.4819 15.1277 15.8853 12.8383 15.8853 10C15.8853 7.16166 13.4819 4.87225 10.5023 4.87225ZM10.5023 13.3337C8.57685 13.3337 7.00273 11.8387 7.00273 10C7.00273 8.16133 8.57217 6.66629 10.5023 6.66629C12.4325 6.66629 14.002 8.16133 14.002 10C14.002 11.8387 12.4278 13.3337 10.5023 13.3337ZM17.361 4.6625C17.361 5.32746 16.7988 5.85853 16.1055 5.85853C15.4074 5.85853 14.8499 5.32299 14.8499 4.6625C14.8499 4.00201 15.4121 3.46647 16.1055 3.46647C16.7988 3.46647 17.361 4.00201 17.361 4.6625ZM20.9262 5.87638C20.8466 4.27424 20.4624 2.85507 19.2303 1.68582C18.0028 0.516568 16.5131 0.150619 14.8312 0.070289C13.0978 -0.0234297 7.90223 -0.0234297 6.16882 0.070289C4.49163 0.146156 3.00184 0.512105 1.76972 1.68136C0.537591 2.85061 0.158115 4.26978 0.0737869 5.87192C-0.0245956 7.52315 -0.0245956 12.4724 0.0737869 14.1236C0.15343 15.7258 0.537591 17.1449 1.76972 18.3142C3.00184 19.4834 4.48695 19.8494 6.16882 19.9297C7.90223 20.0234 13.0978 20.0234 14.8312 19.9297C16.5131 19.8538 18.0028 19.4879 19.2303 18.3142C20.4577 17.1449 20.8419 15.7258 20.9262 14.1236C21.0246 12.4724 21.0246 7.52761 20.9262 5.87638ZM18.6868 15.8953C18.3214 16.7701 17.614 17.4439 16.6911 17.7965C15.309 18.3186 12.0296 18.1981 10.5023 18.1981C8.97507 18.1981 5.69096 18.3142 4.31361 17.7965C3.39537 17.4484 2.68795 16.7745 2.31785 15.8953C1.76972 14.5788 1.89621 11.4549 1.89621 10C1.89621 8.54513 1.7744 5.41671 2.31785 4.10465C2.68327 3.22995 3.39069 2.55606 4.31361 2.2035C5.69565 1.68136 8.97507 1.80185 10.5023 1.80185C12.0296 1.80185 15.3137 1.68582 16.6911 2.2035C17.6093 2.5516 18.3167 3.22548 18.6868 4.10465C19.235 5.42118 19.1085 8.54513 19.1085 10C19.1085 11.4549 19.235 14.5833 18.6868 15.8953Z" fill="white" />
                                </svg>
                            </div>
                            <div className="whatsapp-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                                    <path d="M10.1201 0C4.53999 0 6.53063e-05 4.53992 6.53063e-05 10.12C6.53063e-05 11.8624 0.450185 13.5758 1.30379 15.0876L0.0163453 19.6812C-0.0258947 19.8321 0.0150253 19.994 0.124145 20.1062C0.208185 20.1929 0.322585 20.24 0.440065 20.24C0.475265 20.24 0.510905 20.2356 0.545665 20.2272L5.3399 19.0397C6.80378 19.8255 8.45246 20.24 10.1201 20.24C15.7001 20.24 20.2401 15.7001 20.2401 10.12C20.2401 4.53992 15.7001 0 10.1201 0ZM15.2109 13.691C14.9944 14.2903 13.956 14.8372 13.457 14.9107C13.0091 14.9763 12.4424 15.0044 11.8202 14.8091C11.4431 14.6903 10.9591 14.5328 10.3392 14.2683C7.73306 13.1569 6.03115 10.5657 5.90091 10.3946C5.77111 10.2234 4.84007 9.00372 4.84007 7.74136C4.84007 6.479 5.51107 5.85816 5.74955 5.6012C5.98803 5.34424 6.26919 5.28 6.44255 5.28C6.61591 5.28 6.78883 5.2822 6.94063 5.28924C7.10035 5.29716 7.31463 5.22896 7.52539 5.72968C7.74187 6.2436 8.26151 7.50596 8.32575 7.63488C8.39087 7.76336 8.43398 7.9134 8.34774 8.08456C8.2615 8.25572 8.21838 8.36264 8.08814 8.51268C7.9579 8.66272 7.81535 8.84708 7.69831 8.96236C7.56807 9.0904 7.43298 9.229 7.58434 9.48596C7.7357 9.74292 8.2571 10.5829 9.02974 11.2631C10.0219 12.137 10.8593 12.408 11.1189 12.5365C11.3785 12.665 11.5303 12.6434 11.6816 12.4722C11.833 12.3006 12.3311 11.7229 12.504 11.4664C12.6769 11.2099 12.8503 11.2521 13.0887 11.3379C13.3272 11.4233 14.6045 12.0437 14.8641 12.1722C15.1237 12.3006 15.2971 12.3649 15.3622 12.4718C15.4273 12.5783 15.4273 13.0922 15.2109 13.691Z" fill="white" />
                                </svg>
                            </div>
                            <div className="linkedin-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                    <path d="M4.70062 20H0.346875V6.64702H4.70062V20ZM2.52141 4.82555C1.12922 4.82555 0 3.72732 0 2.40139C9.96468e-09 1.7645 0.265647 1.1537 0.738503 0.703352C1.21136 0.253003 1.85269 0 2.52141 0C3.19012 0 3.83145 0.253003 4.30431 0.703352C4.77716 1.1537 5.04281 1.7645 5.04281 2.40139C5.04281 3.72732 3.91313 4.82555 2.52141 4.82555ZM20.9953 20H16.6509V13.4999C16.6509 11.9507 16.6181 9.96406 14.3873 9.96406C12.1237 9.96406 11.7769 11.6471 11.7769 13.3882V20H7.42781V6.64702H11.6034V8.46849H11.6644C12.2456 7.41936 13.6655 6.31219 15.7838 6.31219C20.19 6.31219 21 9.07565 21 12.665V20H20.9953Z" fill="white" />
                                </svg>
                            </div>
                            <div className="facebook-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M20 10.0609C20 4.50304 15.5242 0 10 0C4.47581 0 0 4.50304 0 10.0609C0 15.0824 3.65685 19.2446 8.4375 20V12.9692H5.89718V10.0609H8.4375V7.84422C8.4375 5.32292 9.92944 3.93022 12.2145 3.93022C13.3089 3.93022 14.4532 4.12657 14.4532 4.12657V6.60122H13.1919C11.95 6.60122 11.5625 7.37688 11.5625 8.17241V10.0609H14.3359L13.8923 12.9692H11.5625V20C16.3431 19.2446 20 15.0824 20 10.0609Z" fill="white" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="right-section">
                        <div className="buttons-container">
                            <a href="#menu" className="header-pill-btn header-pill-btn--ghost">
                                Menu
                                <Image
                                    src="/images/menu-icon.png"
                                    alt=""
                                    width={18}
                                    height={18}
                                />
                            </a>
                            <a href="#contact" className="header-pill-btn header-pill-btn--filled">
                                Contact us
                                <Image
                                    src="/images/contact-us-icon.png"
                                    alt=""
                                    width={18}
                                    height={18}
                                />
                            </a>
                        </div>

                        <button
                            type="button"
                            className={`hamburger-menu ${isMenuOpen ? 'open' : ''}`}
                            onClick={toggleMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="site-menu-overlay"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </header>

            <div
                id="site-menu-overlay"
                ref={overlayRef}
                className="menu-overlay"
                aria-hidden={!isMenuOpen}
            >
                <button
                    type="button"
                    className="menu-overlay__backdrop"
                    onClick={closeMenu}
                    aria-label="Close menu"
                />
                <div className="menu-overlay__wash" aria-hidden="true" />

                <div ref={panelRef} className="menu-overlay__panel">
                    <div className="menu-overlay__panel-inner">
                        <div className="menu-overlay__topbar">
                            <span className="menu-overlay__eyebrow">The House of Zaika Zaida</span>
                            <button
                                type="button"
                                className="menu-overlay__close"
                                onClick={closeMenu}
                                aria-label="Close menu"
                            >
                                <span />
                                <span />
                            </button>
                        </div>

                        <div className="menu-overlay__content">
                            <div className="menu-overlay__meta">
                                <p className="menu-overlay__copy">
                                    Premium Malabar flavours, signature dishes, and refined hospitality built with precision and care.
                                </p>
                                <a href="#contact" className="menu-overlay__contact-pill" onClick={closeMenu}>
                                    Plan Your Visit
                                </a>
                            </div>

                            <nav className="menu-overlay__nav" aria-label="Primary navigation">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        className="menu-overlay__nav-link"
                                        onClick={closeMenu}
                                    >
                                        <span className="menu-overlay__nav-index">{link.index}</span>
                                        <span className="menu-overlay__nav-label">{link.label}</span>
                                    </a>
                                ))}
                            </nav>
                        </div>

                        <div className="menu-overlay__footer">
                            <span className="menu-overlay__footer-line" aria-hidden="true" />
                            <div className="menu-overlay__socials">
                                <span className="menu-overlay__social">Instagram</span>
                                <span className="menu-overlay__social">WhatsApp</span>
                                <span className="menu-overlay__social">LinkedIn</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
