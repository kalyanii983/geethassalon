import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Plus, X, ArrowRight, RotateCcw } from 'lucide-react'
import { services, wa } from '../data/site'
import './LookBuilder.css'

const presets = [
  { label: 'Bridal Glow', items: ['Bridal makeup', 'Haircuts and styling', 'Facials', 'Hair spa'] },
  { label: 'Party Ready', items: ['Party makeup', 'Haircuts and styling', 'Beauty care services'] },
  { label: 'Self-Care Reset', items: ['Hair spa', 'Facials', 'Skin rejuvenation'] },
]

function CategoryIcon({ type }) {
  if (type === 'hair') {
    return (
      <svg viewBox="0 0 40 40" className="lb-cat-icon" aria-hidden="true">
        <path d="M23 7c-7 0-12 5-12 12 0 6 3 9 2 14m4-21c-3 2-5 6-4 11 1 4 0 8-2 11m11-27c5 1 8 5 8 10 0 2-1 4-2 5l2 4-3 1c0 3-2 5-5 5l-2 3" />
        <path d="M16 14c-1 4 1 8 0 12-1 3-3 5-5 7M28 19h1" />
      </svg>
    )
  }
  if (type === 'skin') {
    return (
      <svg viewBox="0 0 40 40" className="lb-cat-icon" aria-hidden="true">
        <path d="M20 32C13 26 13 15 20 8c7 7 7 18 0 24Z" />
        <path d="M20 32C11 31 6 24 6 15c7 1 12 6 14 17Z" />
        <path d="M20 32c9-1 14-8 14-17-7 1-12 6-14 17Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 40" className="lb-cat-icon" aria-hidden="true">
      <path d="M8 31l13-13 4 4L12 35c-2.5 2-6-1.5-4-4Z" />
      <path d="M21 18l3-3 5 5-3 3" />
      <path d="M24 15c2-6 7-9 12-8 1 5-2 10-8 12" />
    </svg>
  )
}

export default function LookBuilder() {
  const [picked, setPicked] = useState([])
  const reduced = useReducedMotion()
  const summaryRef = useRef(null)

  const categoryByItem = useMemo(() => {
    const map = {}
    Object.values(services).forEach((s) => {
      s.items.forEach(([name]) => {
        map[name] = s.title
      })
    })
    return map
  }, [])

  const toggle = (name) =>
    setPicked((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]))

  const applyPreset = (items) => {
    const isSame = items.length === picked.length && items.every((i) => picked.includes(i))
    setPicked(isSame ? [] : items)
  }

  const scrollToSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  }

  const waHref = wa(
    `Hello Geethas Salon, I would like to enquire about: ${picked.join(', ')}.`,
  )

  return (
    <section className="lb-section" id="build-your-look" aria-labelledby="lb-heading">
      <div className="lb-glow" aria-hidden="true" />
      <div className="lb-wrap">
        {/* Centered Editorial Header */}
        <motion.div
          className="lb-header"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="lb-eyebrow">
            <span className="lb-rule" aria-hidden="true" />
            <span>Bespoke experience</span>
            <span className="lb-rule" aria-hidden="true" />
          </div>
          <h2 id="lb-heading" className="lb-heading">
            Build your <em>look</em>
          </h2>
          <p className="lb-lead">
            Mix and match hair, skin and makeup services to plan your ideal visit — or begin with a curated combo.
          </p>

          {/* One-tap curated presets */}
          <div className="lb-presets" role="group" aria-label="Curated look presets">
            <span className="lb-presets-label">Try a combo:</span>
            {presets.map((p) => {
              const active = p.items.length === picked.length && p.items.every((i) => picked.includes(i))
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.items)}
                  aria-pressed={active}
                  className={`lb-preset${active ? ' is-active' : ''}`}
                >
                  <svg viewBox="0 0 16 16" className="lb-preset-star" aria-hidden="true">
                    <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                  </svg>
                  <span>{p.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Main 2-column Interactive Grid */}
        <div className="lb-grid">
          {/* Left: Service Category Panels */}
          <div className="lb-categories">
            {Object.entries(services).map(([key, s]) => {
              const count = s.items.filter(([name]) => picked.includes(name)).length
              return (
                <fieldset key={key} className="lb-group">
                  <div className="lb-group-head">
                    <div className="lb-group-title-wrap">
                      <CategoryIcon type={key} />
                      <div>
                        <legend className="lb-group-title">{s.title}</legend>
                        <p className="lb-group-line">{s.line}</p>
                      </div>
                    </div>
                    {count > 0 && (
                      <span className="lb-group-count">{count} selected</span>
                    )}
                  </div>

                  <div className="lb-options">
                    {s.items.map(([name, desc]) => {
                      const on = picked.includes(name)
                      return (
                        <motion.button
                          key={name}
                          type="button"
                          whileTap={reduced ? undefined : { scale: 0.985 }}
                          onClick={() => toggle(name)}
                          aria-pressed={on}
                          className={`lb-option${on ? ' is-selected' : ''}`}
                        >
                          <div className="lb-option-text">
                            <span className="lb-option-name">{name}</span>
                            <span className="lb-option-desc">{desc}</span>
                          </div>
                          <span className="lb-check" aria-hidden="true">
                            {on ? <Check size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2} />}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                </fieldset>
              )
            })}
          </div>

          {/* Right: Sticky Arch-Crowned Summary Card */}
          <aside ref={summaryRef} className="lb-summary-col" aria-label="Your selected look">
            <div className="lb-summary">
              <div className="lb-summary-ring" aria-hidden="true" />
              <div className="lb-summary-top">
                <svg viewBox="0 0 16 16" className="lb-summary-star" aria-hidden="true">
                  <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                </svg>
                <span className="lb-summary-eyebrow">Your curated look</span>
                <h3 className="lb-summary-title">Your selection</h3>
                <span className="lb-summary-count">
                  {picked.length === 0
                    ? 'No services yet'
                    : `${picked.length} ${picked.length === 1 ? 'service' : 'services'} chosen`}
                </span>
              </div>

              <div className="lb-summary-body">
                {picked.length > 0 ? (
                  <ul className="lb-picked-list">
                    <AnimatePresence initial={false}>
                      {picked.map((name) => (
                        <motion.li
                          key={name}
                          layout={!reduced}
                          initial={reduced ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduced ? undefined : { opacity: 0, x: -12 }}
                          transition={{ duration: 0.25 }}
                          className="lb-picked-item"
                        >
                          <div className="lb-picked-info">
                            <span className="lb-picked-cat">{categoryByItem[name]}</span>
                            <span className="lb-picked-name">{name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggle(name)}
                            className="lb-remove"
                            aria-label={`Remove ${name}`}
                          >
                            <X size={14} />
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                ) : (
                  <div className="lb-empty">
                    <p>Tap any service card or pick a curated combo to begin planning your visit.</p>
                  </div>
                )}
              </div>

              <div className="lb-summary-footer">
                {picked.length > 0 ? (
                  <a className="lb-btn-primary" target="_blank" rel="noreferrer" href={waHref}>
                    <span>Ask on WhatsApp</span>
                    <ArrowRight size={16} />
                  </a>
                ) : (
                  <button type="button" className="lb-btn-primary" disabled>
                    <span>Ask on WhatsApp</span>
                    <ArrowRight size={16} />
                  </button>
                )}

                <Link to="/contact" className="lb-btn-secondary">
                  Book appointment
                </Link>

                {picked.length > 0 && (
                  <button type="button" onClick={() => setPicked([])} className="lb-clear">
                    <RotateCcw size={13} />
                    <span>Clear selection</span>
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Compact mobile floating bar when services are chosen */}
      <AnimatePresence>
        {picked.length > 0 && (
          <motion.button
            type="button"
            onClick={scrollToSummary}
            className="lb-mobile-bar"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
          >
            <span>
              <strong>{picked.length}</strong> {picked.length === 1 ? 'service' : 'services'} selected
            </span>
            <span className="lb-mobile-bar-cta">
              View look <ArrowRight size={14} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  )
}
