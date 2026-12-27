import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { services } from '../data/site'
import './OurServices.css'

const marqueeItems = [
  { text: 'Hair Styling' },
  { text: 'Radiant Skin' },
  { text: 'Bridal Makeup', accent: true },
  { text: 'Hair Spa' },
  { text: 'Party Glam' },
  { text: 'Signature Glow', accent: true },
]

const serviceOrder = [
  { key: 'hair', num: '01', objectPos: 'center 18%' },
  { key: 'skin', num: '02', objectPos: 'center 22%' },
  { key: 'makeup', num: '03', objectPos: 'center 24%' },
]

function ServiceGlyph({ type }) {
  if (type === 'hair') {
    return (
      <svg viewBox="0 0 40 40" className="os-glyph" aria-hidden="true">
        <path d="M23 7c-7 0-12 5-12 12 0 6 3 9 2 14m4-21c-3 2-5 6-4 11 1 4 0 8-2 11m11-27c5 1 8 5 8 10 0 2-1 4-2 5l2 4-3 1c0 3-2 5-5 5l-2 3" />
        <path d="M16 14c-1 4 1 8 0 12-1 3-3 5-5 7M28 19h1" />
      </svg>
    )
  }
  if (type === 'skin') {
    return (
      <svg viewBox="0 0 40 40" className="os-glyph" aria-hidden="true">
        <path d="M20 32C13 26 13 15 20 8c7 7 7 18 0 24Z" />
        <path d="M20 32C11 31 6 24 6 15c7 1 12 6 14 17Z" />
        <path d="M20 32c9-1 14-8 14-17-7 1-12 6-14 17Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 40" className="os-glyph" aria-hidden="true">
      <path d="M8 31l13-13 4 4L12 35c-2.5 2-6-1.5-4-4Z" />
      <path d="M21 18l3-3 5 5-3 3" />
      <path d="M24 15c2-6 7-9 12-8 1 5-2 10-8 12" />
    </svg>
  )
}

export default function OurServices() {
  const [active, setActive] = useState('hair')
  const reduced = useReducedMotion()
  const activeMeta = serviceOrder.find((s) => s.key === active) || serviceOrder[0]
  const activeService = services[activeMeta.key]

  return (
    <section className="os-section" aria-labelledby="os-heading">
      {/* Subtle silk ribbon marquee transitioning seamlessly from the Hero */}
      <div className="os-ribbon" aria-hidden="true">
        <div className="os-ribbon-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="os-ribbon-group">
              {marqueeItems.map((item) => (
                <span key={`${dup}-${item.text}`} className="os-ribbon-item">
                  <span className={item.accent ? 'os-ribbon-accent' : ''}>{item.text}</span>
                  <svg viewBox="0 0 16 16" className="os-star">
                    <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main editorial showcase */}
      <div className="os-glow" aria-hidden="true" />
      <div className="os-wrap">
        {/* Centered Header echoing the mobile hero teaser */}
        <motion.div
          className="os-header"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="os-heading-row">
            <span className="os-rule" aria-hidden="true" />
            <h2 id="os-heading" className="os-heading">Our services</h2>
            <span className="os-rule" aria-hidden="true" />
          </div>
          <p className="os-lead">
            Unhurried hair, skin and bridal artistry — thoughtfully tailored to bring out your natural glow.
          </p>
        </motion.div>

        {/* Desktop Interactive Editorial Split Layout */}
        <div className="os-desktop">
          <div className="os-list" aria-label="Service categories">
            {serviceOrder.map(({ key, num }) => {
              const s = services[key]
              const isActive = active === key
              return (
                <article
                  key={key}
                  className={`os-row${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(key)}
                  onFocusCapture={() => setActive(key)}
                  onClick={() => setActive(key)}
                >
                  <div className="os-row-head">
                    <span className="os-num">{num}</span>
                    <ServiceGlyph type={key} />
                    <h3 className="os-row-title">{s.title}</h3>
                    <Link
                      to={`/${key}`}
                      className="os-row-link"
                      aria-label={`Explore ${s.title} services`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Explore</span>
                      <svg viewBox="0 0 22 14" aria-hidden="true">
                        <path d="M1 7h19M14 2l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>

                  <p className="os-row-line">{s.line}</p>

                  <div className="os-chips">
                    {s.items.map(([name]) => (
                      <span key={name} className="os-chip">{name}</span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>

          {/* Right Double-Framed Arched Portrait Showcase */}
          <div className="os-visual">
            <div className="os-arch-wrap">
              <div className="os-arch-offset" aria-hidden="true" />
              <div className="os-arch-frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMeta.key}
                    src={`/images/${activeMeta.key}-1.png`}
                    alt={`${activeService.title} styling at Geethas Salon`}
                    className="os-arch-img"
                    style={{ objectPosition: activeMeta.objectPos }}
                    initial={reduced ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="os-arch-scrim" aria-hidden="true" />
              </div>

              {/* Floating Editorial Caption Badge */}
              <motion.div
                key={activeMeta.key}
                className="os-caption"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="os-caption-eyebrow">{activeMeta.num} · Signature care</span>
                <p className="os-caption-title">{activeService.title}</p>
                <div className="os-caption-actions">
                  <Link to={`/${activeMeta.key}`} className="os-caption-btn">
                    View menu
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link to="/contact" className="os-caption-sub">Book now</Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Stacked Arched Cards */}
        <div className="os-mobile">
          {serviceOrder.map(({ key, num, objectPos }, idx) => {
            const s = services[key]
            return (
              <motion.article
                key={key}
                className="os-card"
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={`/${key}`} className="os-card-media" aria-label={`View ${s.title} services`}>
                  <img src={`/images/${key}-1.png`} alt={`${s.title} at Geethas Salon`} style={{ objectPosition: objectPos }} loading="lazy" />
                  <span className="os-card-badge">{num}</span>
                </Link>
                <div className="os-card-body">
                  <div className="os-card-title-row">
                    <ServiceGlyph type={key} />
                    <h3 className="os-card-title">{s.title}</h3>
                  </div>
                  <p className="os-card-line">{s.line}</p>
                  <div className="os-chips os-chips-mobile">
                    {s.items.slice(0, 3).map(([name]) => (
                      <span key={name} className="os-chip">{name}</span>
                    ))}
                  </div>
                  <Link to={`/${key}`} className="os-card-cta">
                    Explore {s.title}
                    <svg viewBox="0 0 22 14" aria-hidden="true">
                      <path d="M1 7h19M14 2l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
