import React from 'react'
import Image from 'next/image'
import './style.scss'

const ChefSection = () => {
    return (
        <section className="cs-outer" aria-label="Chef Section">
            <div className="cs-inner">

                {/* ── Left — chef image ── */}
                <div className="cs-image-wrap">
                    <Image
                        src="/images/chef-image.png"
                        alt="Chef Ayaan Rahman"
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                </div>

                {/* ── Right — two groups: main content + chef byline ── */}
                <div className="cs-content">

                    {/* Group 1 — title + paragraph + button */}
                    <div className="cs-main">
                        <h2 className="cs-title">
                            The Standard Starts Here.
                        </h2>
                        <p className="cs-subtext">
                            Chef Ayaan Rahman runs Zaika Zaida on one rule: taste must be consistent, not lucky. Malabar recipes stay true at the core, then get refined through deeper marination, better ingredients, and strict control at every step. From signature chicken specials to continental plates, each dish is finished for balance, aroma, and a clean premium bite. That same discipline carries into events, so the first plate and the last plate land the same way.
                        </p>
                        <button className="cs-btn" aria-label="Read Our Story">
                            Read Our Story
                            <Image
                                src="/images/right-arrow-icon.png"
                                alt=""
                                width={17}
                                height={17}
                                style={{ objectFit: 'contain' }}
                            />
                        </button>
                    </div>

                    {/* Group 2 — chef name + designation (pushed to bottom) */}
                    <div className="cs-chef-info">
                        <p className="cs-chef-name">Ayaan Rahman</p>
                        <p className="cs-chef-role">Chef de cuisine</p>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ChefSection