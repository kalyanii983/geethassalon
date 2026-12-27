import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import './AboutPreview.css'

const pillars = [
  {
    num: '01',
    title: 'Listen first',
    text: 'Every visit begins with a conversation about your hair, skin and occasion.',
  },
  {
    num: '02',
    title: 'Suggest honestly',
    text: 'Thoughtful care shaped around what suits you, never rushed.',
  },
  {
    num: '03',
    title: 'Enhance naturally',
    text: 'Bringing out what is already there instead of covering it.',
  },
]

export default function AboutPreview() {
  const reduced = useReducedMotion()

  return (
    <section className="ap-section" aria-labelledby="ap-heading">
      <div className="ap-glow" aria-hidden="true" />
      <div className="ap-wrap">
        <div className="ap-grid">
          {/* Left: Layered double-portrait editorial collage */}
          <motion.div
            className="ap-media"
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ap-collage">
              <div className="ap-offset-frame" aria-hidden="true" />

              <div className="ap-main-frame">
                <img
                  src="/images/skin-1.png"
                  alt="Calm, radiant skincare at Geethas Salon"
                  loading="lazy"
                />
              </div>

              <div className="ap-inset-frame">
                <img
                  src="/images/makeup-1.png"
                  alt="Bridal makeup finish at Geethas Salon"
                  loading="lazy"
                />
              </div>

              <div className="ap-seal">
                <svg viewBox="0 0 16 16" className="ap-seal-star" aria-hidden="true">
                  <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                </svg>
                <span>Beauty that feels like you</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial story, pull-quote, pillars & CTAs */}
          <motion.div
            className="ap-content"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ap-eyebrow">
              <span className="ap-eyebrow-line" aria-hidden="true" />
              <span>Our story</span>
            </div>

            <h2 id="ap-heading" className="ap-heading">
              <span>About</span>{' '}
              <em>Geethas Salon</em>
            </h2>

            <blockquote className="ap-quote">
              A place to sit back, say what you have in mind and leave feeling like yourself, only brighter.
            </blockquote>

            <p className="ap-body">
              Geethas Salon brings hair, skin and makeup together, so your whole look can be planned calmly in one place — and you leave knowing how to care for it at home.
            </p>

            <div className="ap-pillars">
              {pillars.map((p) => (
                <div key={p.num} className="ap-pillar">
                  <span className="ap-pillar-num">{p.num}</span>
                  <h3 className="ap-pillar-title">{p.title}</h3>
                  <p className="ap-pillar-text">{p.text}</p>
                </div>
              ))}
            </div>

            <div className="ap-actions">
              <Link to="/about" className="ap-btn">
                <span>Read our approach</span>
                <svg viewBox="0 0 24 14" aria-hidden="true">
                  <path d="M1 7h20M15 1.5L21 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/contact" className="ap-link">Plan your visit</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
