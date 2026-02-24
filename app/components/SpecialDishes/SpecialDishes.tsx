import React from 'react'
import Image from 'next/image'
import './style.scss'

const dishes = [
    {
        id: 1,
        image: '/images/about-image-1.png',
        title: 'Salt Chicken',
        subtitle: 'Salt crust chicken fried chicken premium plating dark background',
    },
    {
        id: 2,
        image: '/images/about-image-1.png',
        title: 'Infused Chicken',
        subtitle: 'Spice marinated roasted chicken premium plating moody lighting',
    },
    {
        id: 3,
        image: '/images/about-image-1.png',
        title: 'Malabar Biryani',
        subtitle: 'Layered saffron rice slow-cooked with spiced chicken and caramelised onion',
    },
    {
        id: 4,
        image: '/images/about-image-1.png',
        title: 'Malabar Biryani',
        subtitle: 'Layered saffron rice slow-cooked with spiced chicken and caramelised onion',
    },
    {
        id: 5,
        image: '/images/about-image-1.png',
        title: 'Malabar Biryani',
        subtitle: 'Layered saffron rice slow-cooked with spiced chicken and caramelised onion',
    },
]

const SpecialDishes = () => {
    return (
        <section className="sd-outer" aria-label="Special Dishes">
            <div className="sd-inner">

                {/* ── Left — title + subtext + button ── */}
                <div className="sd-left">
                    <h2 className="sd-title">The Zaika Zaida Picks</h2>
                    <p className="sd-subtext">
                        The dishes that define our flavour—bold, refined, and worth returning for.
                    </p>
                    <button className="sd-btn" aria-label="Explore Our Menu">
                        Explore Our Menu
                        <Image
                            src="/images/right-arrow-icon.png"
                            alt=""
                            width={17}
                            height={17}
                            style={{ objectFit: 'contain' }}
                        />
                    </button>
                </div>

                {/* ── Right — food cards ── */}
                <div className="sd-right">
                    {dishes.map((dish) => (
                        <div key={dish.id} className="sd-card">

                            {/* Background image */}
                            <div className="sd-card-img">
                                <Image
                                    src={dish.image}
                                    alt={dish.title}
                                    fill
                                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                />
                            </div>

                            {/* Gradient overlay */}
                            <div className="sd-card-overlay" />

                            {/* Bottom content row */}
                            <div className="sd-card-content">
                                <div className="sd-card-text">
                                    <h5 className="sd-card-title">{dish.title}</h5>
                                    <p className="sd-card-subtitle">{dish.subtitle}</p>
                                </div>
                                <button className="sd-card-arrow" aria-label={`View ${dish.title}`}>
                                    <Image
                                        src="/images/right-arrow-icon.png"
                                        alt=""
                                        width={25}
                                        height={25}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </button>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default SpecialDishes