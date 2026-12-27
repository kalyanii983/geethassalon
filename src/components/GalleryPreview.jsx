import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import './GalleryPreview.css'

const items = [
  {
    title: 'Glossy waves & cuts',
    tag: 'Hair',
    src: 'https://i.pinimg.com/736x/11/2a/04/112a04b9b50ad35237acf69676d55d1b.jpg',
    fallback: '/images/hair-1.png',
  },
  {
    title: 'Luminous skin care',
    tag: 'Skin',
    src: 'https://i.pinimg.com/736x/d3/8d/67/d38d6710f6c0b5f98fe006f8ccd5f090.jpg',
    fallback: '/images/skin-1.png',
  },
  {
    title: 'Bridal finishes',
    tag: 'Bridal',
    src: 'https://i.pinimg.com/736x/cc/97/16/cc971684146313efe28c55d64b473f67.jpg',
    fallback: '/images/makeup-1.png',
  },
  {
    title: 'Engagement glam',
    tag: 'Makeup',
    src: 'https://i.pinimg.com/736x/a2/63/5c/a2635c796e92ffc79925f3f90d089580.jpg',
    fallback: '/images/hair-1.png',
  },
]

export default function GalleryPreview() {
  const reduced = useReducedMotion()

  return (
    <section className="gp-section" aria-labelledby="gp-heading">
      <div className="gp-wrap">
        {/* Centered Header */}
        <motion.div
          className="gp-header"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="gp-eyebrow">
            <span className="gp-rule" aria-hidden="true" />
            <span>Lookbook</span>
            <span className="gp-rule" aria-hidden="true" />
          </div>
          <h2 id="gp-heading" className="gp-heading">
            From the <em>gallery</em>
          </h2>
          <p className="gp-lead">
            A glimpse into our favourite hair, glowing skin and bridal artistry.
          </p>
        </motion.div>

        {/* Interactive Panels (accordion on desktop, 2x2 grid on mobile/tablet) */}
        <div className="gp-strip">
          {items.map((item) => (
            <Link
              key={item.title}
              to="/gallery"
              className="gp-panel"
              aria-label={`${item.title} — open gallery`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = item.fallback
                }}
              />
              <div className="gp-scrim" aria-hidden="true" />
              <div className="gp-meta">
                <span className="gp-tag">{item.tag}</span>
                <span className="gp-title">{item.title}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="gp-footer">
          <Link to="/gallery" className="gp-btn">
            <span>Open full gallery</span>
            <svg viewBox="0 0 24 14" aria-hidden="true">
              <path d="M1 7h20M15 1.5L21 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
