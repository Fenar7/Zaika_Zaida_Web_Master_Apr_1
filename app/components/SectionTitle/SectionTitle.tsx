import React from 'react'
import Image from 'next/image'
import './style.scss'

interface SectionTitleProps {
    /** Small eyebrow label above the heading (e.g. "OUR SERVICES") */
    eyebrow?: string
    /** Main section heading */
    heading: string
    /** Label for the CTA pill button */
    buttonLabel: string
    /** Optional click handler for the button */
    onButtonClick?: () => void
    /** Descriptive subtext on the right */
    subtext: string
    /** Extra class applied to the root grid element */
    className?: string
}

/**
 * Reusable two-column section header used across multiple sections.
 *
 * Layout:
 *   [eyebrow + heading]   [pill-button + subtext]
 *
 * The parent section controls the background, padding, and gutter.
 */
const SectionTitle: React.FC<SectionTitleProps> = ({
    eyebrow,
    heading,
    buttonLabel,
    onButtonClick,
    subtext,
    className = '',
}) => {
    return (
        <div className={`st-row ${className}`}>
            {/* Left — eyebrow + heading */}
            <div className="st-left">
                {eyebrow && (
                    <span className="st-eyebrow">{eyebrow}</span>
                )}
                <h2 className="st-heading">{heading}</h2>
            </div>

            {/* Right — CTA button + subtext */}
            <div className="st-right">
                <button
                    className="st-btn"
                    onClick={onButtonClick}
                    aria-label={buttonLabel}
                >
                    {buttonLabel}
                    <Image
                        src="/images/right-arrow-icon.png"
                        alt=""
                        width={19}
                        height={19}
                        style={{ objectFit: 'contain' }}
                    />
                </button>

                <p className="st-subtext">{subtext}</p>
            </div>
        </div>
    )
}

export default SectionTitle
