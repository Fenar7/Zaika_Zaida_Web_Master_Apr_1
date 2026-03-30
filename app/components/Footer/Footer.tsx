'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './style.scss'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Contact', href: '#contact' },
]

const Footer = () => {
    const footerRef = useRef<HTMLElement | null>(null)
    const year = new Date().getFullYear()

    useEffect(() => {
        if (!footerRef.current) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) return

        const ctx = gsap.context(() => {
            gsap.set('.footer-brand-block', {
                y: 24,
                opacity: 0,
            })
            gsap.set('.footer-nav-link', {
                y: 18,
                opacity: 0,
            })
            gsap.set('.footer-divider', {
                scaleX: 0,
                opacity: 0.45,
                transformOrigin: '0% 50%',
            })
            gsap.set('.footer-bottom-row > *', {
                y: 16,
                opacity: 0,
            })

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top 90%',
                    once: true,
                },
            })

            tl.to('.footer-brand-block', {
                y: 0,
                opacity: 1,
                duration: 0.72,
            }, 0)
                .to('.footer-nav-link', {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.07,
                }, 0.12)
                .to('.footer-divider', {
                    scaleX: 1,
                    opacity: 1,
                    duration: 0.58,
                }, 0.28)
                .to('.footer-bottom-row > *', {
                    y: 0,
                    opacity: 1,
                    duration: 0.54,
                    stagger: 0.08,
                }, 0.38)
        }, footerRef)

        return () => ctx.revert()
    }, [])

    return (
        <footer ref={footerRef} className="footer-outer flex items-center justify-center" aria-label="Footer">
            <div className="footer-shell container">
                <div className="footer-top-row">
                    <div className="footer-brand-block">
                        <Link href="#hero" className="footer-logo-link" aria-label="Zaika Zaida home">
                            <Image
                                src="/images/zaika-zaida-header-logo.png"
                                alt="Zaika Zaida"
                                width={210}
                                height={64}
                            />
                        </Link>
                        <p className="footer-brand-copy">
                            Premium Malabar kitchen, signature dishes, and elevated catering with a refined finish.
                        </p>
                    </div>

                    <nav className="footer-nav" aria-label="Footer navigation">
                        {footerLinks.map((link) => (
                            <Link key={link.label} href={link.href} className="footer-nav-link">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <span className="footer-divider" aria-hidden="true" />

                <div className="footer-bottom-row">
                    <p className="footer-meta">© {year} Zaika Zaida. All rights reserved.</p>
                    <p className="footer-meta footer-meta--accent">The House of Zaika Zaida</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
