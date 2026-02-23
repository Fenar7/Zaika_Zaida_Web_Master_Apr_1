import React from 'react'
import Image from 'next/image'
import './style.scss'

const About = () => {
    return (
        <div className='flex items-center justify-center about-section-container'>
            <div className="about-section container">

                {/* ── Heading Section ── */}
                <div className="heading-section-container">

                    <div className="title-container">
                        {/* Line 1: text + pill image right */}
                        <div className="title-line">
                            <span className="title-regular">Flavours, you won&apos;t forget,</span>
                            <span className="pill-image pill-right">
                                <Image
                                    src="/images/pill-image-1.png"
                                    alt="Food pill"
                                    width={160}
                                    height={55}
                                    style={{ objectFit: 'cover' }}
                                />
                            </span>
                        </div>

                        {/* Line 2: pill image left + text */}
                        <div className="title-line">
                            <span className="pill-image pill-left">
                                <Image
                                    src="/images/pill-image-2.png"
                                    alt="Food pill"
                                    width={160}
                                    height={55}
                                    style={{ objectFit: 'cover' }}
                                />
                            </span>
                            <span className="title-mixed">
                                the <em>place you return to..</em>
                            </span>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="description-container">
                        <p>
                            Zaika Zaida brings authentic Malabar flavour with a premium finish. Signature
                            chicken specials, timeless favourites, and elevated catering for weddings and events.
                        </p>
                    </div>
                </div>

                {/* ── Image Section ── */}
                <div className="image-section-container">
                    <div className="left-image">
                        <Image
                            src="/images/about-image-1.png"
                            alt="Zaika Zaida restaurant interior"
                            fill
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div>

                    <div className="right-image">
                        <Image
                            src="/images/about-image-2.png"
                            alt="Zaika Zaida reception area"
                            fill
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About