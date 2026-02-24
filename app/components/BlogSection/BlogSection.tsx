import React from 'react'
import Image from 'next/image'
import SectionTitle from '../SectionTitle/SectionTitle'
import './style.scss'

const posts = [
    {
        id: 1,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
    {
        id: 2,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
    {
        id: 3,
        image: '/images/about-image-1.png',
        date: '15-10-25',
        title: 'Why Our Steak Tastes Different',
        subtext: 'Deeper marination, tighter timing, and cleaner finishing techniques.',
    },
]

const BlogSection = () => {
    return (
        <section className="bs-outer" aria-label="Blog Section">

            {/* ── Section header via reusable SectionTitle ── */}
            <div className="bs-header">
                <SectionTitle
                    eyebrow="Our Blog"
                    heading="The Zaika Journal"
                    buttonLabel="Book Now"
                    subtext="Stories from our kitchen, signature dishes, ingredients, and the craft behind Malabar and continental flavours."
                />
            </div>

            {/* ── Blog cards grid ── */}
            <div className="bs-grid">
                {posts.map((post) => (
                    <article key={post.id} className="bs-card" aria-label={post.title}>

                        {/* Image area */}
                        <div className="bs-card-img-wrap">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center' }}
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />

                            {/* Date badge — bottom-left of image */}
                            <div className="bs-date-badge">
                                <Image
                                    src="/images/calendar-red.png"
                                    alt="calendar"
                                    width={16}
                                    height={16}
                                    style={{ objectFit: 'contain', flexShrink: 0 }}
                                />
                                <span className="bs-date-text">{post.date}</span>
                            </div>
                        </div>

                        {/* Text content below image */}
                        <div className="bs-card-body">
                            <h3 className="bs-card-title">{post.title}</h3>
                            <p className="bs-card-subtext">{post.subtext}</p>
                        </div>

                    </article>
                ))}
            </div>

        </section>
    )
}

export default BlogSection