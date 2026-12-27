import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { services, wa } from '../data/site'
import './BridalEdit.css'

const highlights = [
  { title: 'Bridal makeup', note: 'Harmonised with your saree, jewellery & timing.' },
  { title: 'Engagement look', note: 'Luminous, camera-ready soft definition.' },
  { title: 'Ceremony to dance', note: 'Long-wear polish for every moment.' },
]

const SECONDARY_BRIDAL_IMG = 'https://i.pinimg.com/736x/cc/97/16/cc971684146313efe28c55d64b473f67.jpg'

export default function BridalEdit() {
  const reduced = useReducedMotion()

  return (
    <section className="be-section" aria-labelledby="be-heading">
      <div className="be-glow" aria-hidden="true" />
      <div className="be-wrap">
        <div className="be-grid">
          {/* Left: Editorial Copy & Highlights */}
          <motion.div
            className="be-content"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="be-eyebrow">
              <span className="be-eyebrow-line" aria-hidden="true" />
              <span>Signature bridal studio</span>
            </div>

            <h2 id="be-heading" className="be-heading">
              The bridal <em>edit</em>
            </h2>

            <blockquote className="be-quote">
              {services.makeup.items[0][1]}
            </blockquote>

            <div className="be-highlights">
              {highlights.map((h, i) => (
                <div key={h.title} className="be-highlight">
                  <span className="be-h-num">0{i + 1}</span>
                  <div>
                    <h3 className="be-h-title">{h.title}</h3>
                    <p className="be-h-note">{h.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="be-actions">
              <Link to="/makeup" className="be-btn">
                <span>Explore bridal makeup</span>
                <svg viewBox="0 0 24 14" aria-hidden="true">
                  <path d="M1 7h20M15 1.5L21 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a
                href={wa('Hello Geethas Salon, I would like to enquire about bridal makeup.')}
                target="_blank"
                rel="noreferrer"
                className="be-link"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Layered Double-Arch Bridal Collage */}
          <motion.div
            className="be-media"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="be-collage">
              <div className="be-offset" aria-hidden="true" />
              <div className="be-arch-main">
                <img
                  src="/images/makeup-1.png"
                  alt="Bridal makeup look with traditional jewellery"
                  loading="lazy"
                />
              </div>
              <div className="be-arch-inset">
                <img
                  src={SECONDARY_BRIDAL_IMG}
                  alt="Elegant bridal beauty portrait"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/images/hair-1.png'
                  }}
                />
              </div>
              <div className="be-pill">
                <svg viewBox="0 0 16 16" className="be-star" aria-hidden="true">
                  <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                </svg>
                <span>Bridal · Engagement · Reception</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
