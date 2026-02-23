'use client'

import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import './style.scss'

// ── Menu data ────────────────────────────────────────────────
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
        emblaApi.on('select', onSelect)
        emblaApi.on('reInit', onSelect)
        onSelect()
    }, [emblaApi, onSelect])

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

    return (
        <div className='ms-outer flex items-center justify-center'>
            <div className="ms-inner container">

                {/* ── Title Row ── */}
                <div className="ms-title-row">
                    <div className="ms-title-left">
                        <h2>Explore our seasonal menu</h2>
                    </div>

                    <div className="ms-title-right">
                        <button className="ms-explore-btn" aria-label="Explore Menu">
                            Explore Menu
                            <Image
                                src="/images/right-arrow-icon.png"
                                alt=""
                                width={19}
                                height={19}
                                style={{ objectFit: 'contain' }}
                            />
                        </button>

                        <p className="ms-subtext">
                            Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.
                        </p>
                    </div>
                </div>

                {/* ── Slider ── */}
                <div className="ms-slider-wrapper">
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
        </div>
    )
}

export default MenuSection