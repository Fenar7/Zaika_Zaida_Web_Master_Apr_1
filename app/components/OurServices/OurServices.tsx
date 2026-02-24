import React from 'react'
import Image from 'next/image'
import SectionTitle from '../SectionTitle/SectionTitle'
import './style.scss'

// ── Service card data ────────────────────────────────────────
// Add more cards here as services grow — they stack vertically
const services = [
  {
    id: 1,
    image: '/images/about-image-1.png', // replace with final service image
    title: 'Weddings & Destination Celebrations',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 2,
    image: '/images/about-image-1.png', // replace with final service image
    title: 'Weddings & Destination Celebrations',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
  {
    id: 3,
    image: '/images/about-image-1.png', // replace with final service image
    title: 'Weddings & Destination Celebrations',
    description:
      'Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish.',
    buttonLabel: 'Connect With Us',
  },
]

const OurServices = () => {
  return (
    <section className="os-section" aria-label="Our Services">

      {/* ── Title area (burgundy background) ── */}
      <div className="os-title-area">
        <SectionTitle
          eyebrow="OUR SERVICES"
          heading="For Every Kind of Moments"
          buttonLabel="Book Now"
          subtext="Signature chicken specials, Malabar classics, and bold infused favourites—crafted for depth, aroma, and a clean finish."
        />
      </div>

      {/* ── Service cards (full-width images) ── */}
      <div className="os-cards">
        {services.map((service) => (
          <div className="os-card" key={service.id}>
            {/* Background image */}
            <div className="os-card-img">
              <Image
                src={service.image}
                alt={service.title}
                fill
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                sizes="100vw"
              />
            </div>

            {/* Gradient overlay */}
            <div className="os-card-overlay" />

            {/* Bottom content */}
            <div className="os-card-content">
              {/* Bottom-left — card title */}
              <div className="os-card-left">
                <h3 className="os-card-title">{service.title}</h3>
              </div>

              {/* Bottom-right — subtext + connect button */}
              <div className="os-card-right">
                <p className="os-card-desc">{service.description}</p>
                <button className="os-card-btn" aria-label={service.buttonLabel}>
                  {service.buttonLabel}
                  <Image
                    src="/images/right-arrow-icon.png"
                    alt=""
                    width={17}
                    height={17}
                    style={{ objectFit: 'contain' }}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}

export default OurServices