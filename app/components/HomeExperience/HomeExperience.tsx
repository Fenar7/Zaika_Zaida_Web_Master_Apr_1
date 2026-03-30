'use client'

import React, { useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import Header from '../Header/Header'
import Hero from '../Hero/Hero'
import About from '../About/About'
import TheZaikaZaidaWay from '../TheZaikaZaidaWay/TheZaikaZaidaWay'
import MenuSection from '../MenuSection/MenuSection'
import OurServices from '../OurServices/OurServices'
import ChefSection from '../ChefSection/ChefSection'
import SpecialDishes from '../SpecialDishes/SpecialDishes'
import BlogSection from '../BlogSection/BlogSection'
import ContactCtaSection from '../ContactCtaSection/ContactCtaSection'
import Footer from '../Footer/Footer'
import './style.scss'

const HomeExperience = () => {
    const [isReady, setIsReady] = useState(false)
    const overlayRef = useRef<HTMLDivElement | null>(null)
    const wordmarkCropRef = useRef<HTMLDivElement | null>(null)
    const wordmarkInnerRef = useRef<HTMLDivElement | null>(null)
    const monogramRef = useRef<HTMLDivElement | null>(null)

    useLayoutEffect(() => {
        if (!overlayRef.current || !wordmarkCropRef.current || !wordmarkInnerRef.current || !monogramRef.current) return

        const loaderSeenKey = 'zaika-home-loader-seen'

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const hasSeenLoader = window.sessionStorage.getItem(loaderSeenKey) === 'true'

        if (reduceMotion || hasSeenLoader) {
            const frame = window.requestAnimationFrame(() => {
                setIsReady(true)
            })

            return () => window.cancelAnimationFrame(frame)
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const ctx = gsap.context(() => {
            const overlay = overlayRef.current
            const wordmarkCrop = wordmarkCropRef.current
            const wordmarkInner = wordmarkInnerRef.current
            const monogram = monogramRef.current
            const shirtTarget = document.querySelector<HTMLElement>('.hero-shirt-target')

            if (!overlay || !wordmarkCrop || !wordmarkInner || !monogram || !shirtTarget) {
                const frame = window.requestAnimationFrame(() => {
                    setIsReady(true)
                    document.body.style.overflow = previousOverflow
                })

                return () => window.cancelAnimationFrame(frame)
            }

            gsap.set('.home-loader__veil', {
                opacity: 1,
            })
            gsap.set(wordmarkCrop, {
                opacity: 0,
                scale: 0.985,
                scaleX: 1,
                force3D: true,
            })
            gsap.set(wordmarkInner, {
                scaleX: 1,
                force3D: true,
            })
            gsap.set(monogram, {
                opacity: 0,
                scale: 0.7,
                xPercent: -50,
                yPercent: -50,
                x: 0,
                y: 0,
                force3D: true,
            })

            const startRect = monogram.getBoundingClientRect()
            const targetRect = shirtTarget.getBoundingClientRect()
            const deltaX = targetRect.left + (targetRect.width / 2) - (startRect.left + (startRect.width / 2))
            const deltaY = targetRect.top + (targetRect.height / 2) - (startRect.top + (startRect.height / 2))
            const scaleTo = targetRect.width / startRect.width
            const cropScaleX = Math.max(0.36, Math.min(0.44, scaleTo * 3.2))
            const wordmarkCounterScaleX = 1 / cropScaleX

            const tl = gsap.timeline({
                defaults: { ease: 'power2.out', force3D: true },
                onComplete: () => {
                    window.sessionStorage.setItem(loaderSeenKey, 'true')
                    setIsReady(true)
                    document.body.style.overflow = previousOverflow
                },
            })

            tl.to(wordmarkCrop, {
                opacity: 1,
                scale: 1,
                duration: 0.38,
                ease: 'expo.out',
            }, 0.04)
                .to(wordmarkCrop, {
                    scaleX: cropScaleX,
                    duration: 0.32,
                    ease: 'power3.inOut',
                }, 0.54)
                .to(wordmarkInner, {
                    scaleX: wordmarkCounterScaleX,
                    duration: 0.32,
                    ease: 'power3.inOut',
                }, 0.54)
                .to(wordmarkCrop, {
                    opacity: 0,
                    duration: 0.12,
                    ease: 'power1.out',
                }, 0.86)
                .to(monogram, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.12,
                    ease: 'power1.out',
                }, 0.86)
                .to(monogram, {
                    x: deltaX,
                    y: deltaY,
                    scale: scaleTo,
                    opacity: 0.96,
                    duration: 0.64,
                    ease: 'expo.inOut',
                }, 0.98)
                .to('.home-loader__veil', {
                    opacity: 0,
                    duration: 0.28,
                    ease: 'power2.inOut',
                }, 1.36)
                .to(overlay, {
                    opacity: 0,
                    duration: 0.2,
                    pointerEvents: 'none',
                }, 1.42)
        })

        return () => {
            document.body.style.overflow = previousOverflow
            ctx.revert()
        }
    }, [])

    return (
        <div className={`home-shell ${isReady ? 'is-ready' : ''}`}>
            {!isReady && (
                <div ref={overlayRef} className="home-loader" aria-hidden="true">
                    <div className="home-loader__veil" />
                    <div className="home-loader__frame">
                        <div ref={wordmarkCropRef} className="home-loader__wordmark-crop">
                            <div ref={wordmarkInnerRef} className="home-loader__wordmark">
                                <Image
                                    src="/images/zaika-zaida-header-logo.png"
                                    alt=""
                                    width={380}
                                    height={116}
                                    priority
                                />
                            </div>
                        </div>
                        <div ref={monogramRef} className="home-loader__monogram">
                            <Image
                                src="/images/z-water-mark.png"
                                alt=""
                                width={210}
                                height={126}
                                priority
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="home-shell__page">
                <Header />
                <Hero enableIntro={isReady} />
                <About />
                <TheZaikaZaidaWay />
                <MenuSection />
                <OurServices />
                <ChefSection />
                <SpecialDishes />
                <BlogSection />
                <ContactCtaSection />
                <Footer />
            </div>
        </div>
    )
}

export default HomeExperience
