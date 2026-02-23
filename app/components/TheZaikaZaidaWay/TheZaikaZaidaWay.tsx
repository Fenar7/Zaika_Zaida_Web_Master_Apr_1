import React from 'react'
import Image from 'next/image'
import './style.scss'

const TheZaikaZaidaWay = () => {
    return (
        <div className='zaika-zaida-way-container-main flex items-center justify-center'>
            <div className="zaika-zaida-way-container container">

                {/* ── Top Outlined Title ── */}
                <div className="top-title-container-section">
                    <div className="row1">
                        <h2>Chosen Among Highly</h2>
                        <h2>Recommended</h2>
                        <h2>Restaurants</h2>
                    </div>
                </div>

                {/* ── Main Content: Images + Right Panel ── */}
                <div className="main-container">

                    {/* Left: staggered images */}
                    <div className="left-image-section">
                        <div className="img-card img-card--top">
                            <Image
                                src="/images/zaika-zaida-way-1.png"
                                alt="Zaika Zaida signature dish"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                        <div className="img-card img-card--bottom">
                            <Image
                                src="/images/zaika-zaida-way-2.png"
                                alt="Zaika Zaida restaurant table"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                    </div>

                    {/* Right: content panel */}
                    <div className="right-content-section">
                        <h2 className="zzw-title">The Zaika Zaida Way</h2>
                        <span className="zzw-divider" aria-hidden="true" />
                        <p className="zzw-description">
                            Zaika Zaida is a premium Malabar kitchen built for people who take taste
                            seriously. We stay true to the recipes, then refine the execution with deeper
                            marination, better ingredients, and tight consistency. From signature chicken
                            specials to elevated catering for weddings and events, every dish is made to
                            deliver richer flavour and a cleaner finish, every time.
                        </p>
                        <button className="zzw-btn" aria-label="Know More">
                            Know More
                            <Image
                                src="/images/right-arrow-icon.png"
                                alt=""
                                width={19}
                                height={19}
                                style={{ objectFit: 'contain' }}
                            />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default TheZaikaZaidaWay