import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { services, wa } from '../data/site'
import './Skin.css'

const IMAGES = {
  local: '/images/skin-1.png',
  n1: 'https://i.pinimg.com/736x/f9/4a/8f/f94a8fe9bfb9ed43ababa33e42619bda.jpg',
  n2: 'https://i.pinimg.com/736x/40/b5/0a/40b50af5dfe3619073f53ff501ad1390.jpg',
  n3: 'https://i.pinimg.com/736x/e4/b1/b6/e4b1b6015f74770a4be9dd2c63793f3d.jpg',
  n4: 'https://i.pinimg.com/736x/61/c1/6c/61c16cbb301b7d69e03c2fc2bea9edfa.jpg',
  s1: 'https://i.pinimg.com/736x/cb/61/85/cb61850236f5e6a5acd9f38bf183ebf7.jpg',
  s2: 'https://i.pinimg.com/736x/87/8b/a6/878ba6a45b6f6cbb90d592feaa05323a.jpg',
  s3: 'https://i.pinimg.com/736x/c9/d3/8b/c9d38b99c1a0601344a49db2fb842715.jpg',
  s4: 'https://i.pinimg.com/736x/d4/f0/8a/d4f08aece93f26e6a2abc1437fc56d23.jpg',
}

const imgFallback = (e) => {
  e.currentTarget.onerror = null
  e.currentTarget.src = IMAGES.local
}

const heroStates = [
  { key: 'glow', label: 'Dewy Glow', caption: 'Calm, hydrated skin that feels bright and comfortable.', src: IMAGES.n1 },
  { key: 'calm', label: 'Deep Calm', caption: 'Unhurried facial rituals matched to your skin type.', src: IMAGES.n2 },
  { key: 'revival', label: 'Fresh Revival', caption: 'Exfoliating and hydrating care for tired complexions.', src: IMAGES.n3 },
  { key: 'care', label: 'Beauty Care', caption: 'Threading, waxing, manicure and pedicure essentials.', src: IMAGES.n4 },
]

const marqueeWords = [
  'Organic Facials',
  'Hydra with Kansa',
  'Skincare Treatments',
  'Skin Rejuvenation',
  'Threading & Waxing',
  'Manicure & Pedicure',
  'Natural Radiance',
]

const rituals = [
  {
    name: 'Organic facials',
    num: '01',
    tag: 'Botanical & Pure',
    img: IMAGES.n1,
    flow: ['Herbal cleanse', 'Gentle fruit exfoliation', 'Calming facial massage', 'Botanical glow mask'],
  },
  {
    name: 'Hydra facial (Hydra with Kansa)',
    num: '02',
    tag: 'Signature Glow',
    img: IMAGES.n3,
    flow: ['Deep aqua cleanse', 'Hydra serum infusion', 'Kansa wand massage', 'Cooling radiance lock'],
  },
  {
    name: 'Skincare treatments',
    num: '03',
    tag: 'Focused Care',
    img: IMAGES.n2,
    flow: ['Skin check-in', 'Targeted prep', 'Focused treatment', 'Soothing finish'],
  },
  {
    name: 'Skin rejuvenation',
    num: '04',
    tag: 'Bright & Fresh',
    img: IMAGES.s1,
    flow: ['Refresh cleanse', 'Polishing exfoliation', 'Deep hydration', 'Dewy glow lock'],
  },
  {
    name: 'Beauty care services',
    num: '05',
    tag: 'Everyday Polish',
    img: IMAGES.n4,
    flow: ['Threading', 'Waxing', 'Manicure', 'Pedicure'],
  },
]

const concerns = [
  {
    key: 'dull',
    label: 'Dull or dehydrated skin',
    service: 'Hydra facial (Hydra with Kansa)',
    img: IMAGES.n3,
    note: 'Deep aqua hydration paired with soothing Kansa wand massage to lift, de-puff and restore a fresh, dewy glow.',
  },
  {
    key: 'dry',
    label: 'Sensitive or dry skin',
    service: 'Organic facials',
    img: IMAGES.n1,
    note: 'A pure botanical cleanse, nourishing massage and gentle herbal mask matched closely to delicate skin.',
  },
  {
    key: 'oil',
    label: 'Excess oil & balance',
    service: 'Skincare treatments',
    img: IMAGES.n2,
    note: 'Focused sessions tailored for excess oil or imbalance so your skin feels clear and comfortable.',
  },
  {
    key: 'polish',
    label: 'Everyday grooming',
    service: 'Beauty care services',
    img: IMAGES.n4,
    note: 'Neat threading, gentle waxing, and refreshing manicure & pedicure care in one relaxed visit.',
  },
]

const lookbook = [
  { id: 'sk-1', title: 'Luminous Skin Glow', category: 'Glow & Care', src: IMAGES.n1 },
  { id: 'sk-2', title: 'Calming Facial Ritual', category: 'Facials', src: IMAGES.n2 },
  { id: 'sk-3', title: 'Hydration Therapy', category: 'Glow & Care', src: IMAGES.n3 },
  { id: 'sk-4', title: 'Botanical Beauty Care', category: 'Beauty Care', src: IMAGES.n4 },
  { id: 'sk-5', title: 'Fresh Rejuvenation', category: 'Glow & Care', src: IMAGES.local },
  { id: 'sk-6', title: 'Soothing Mask Ritual', category: 'Facials', src: IMAGES.s1 },
  { id: 'sk-7', title: 'Targeted Treatment', category: 'Facials', src: IMAGES.s2 },
  { id: 'sk-8', title: 'Radiant Complexion', category: 'Beauty Care', src: IMAGES.s4 },
]

const filterCats = ['All', 'Facials', 'Glow & Care', 'Beauty Care']

export default function Skin() {
  const reduced = useReducedMotion()
  const [heroIdx, setHeroIdx] = useState(0)
  const [ritualIdx, setRitualIdx] = useState(0)
  const [concernIdx, setConcernIdx] = useState(0)
  const [filter, setFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const hero = heroStates[heroIdx]
  const ritual = rituals[ritualIdx]
  const ritualDesc = services.skin.items[ritualIdx]?.[1] || ''
  const selectedConcern = concerns[concernIdx]

  const filtered = filter === 'All' ? lookbook : lookbook.filter((x) => x.category === filter)
  const activeLook = lightboxIdx !== null ? filtered[lightboxIdx] : null

  useEffect(() => {
    if (lightboxIdx === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % filtered.length)
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filtered.length])

  const fadeUp = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <div className="sk-page">
      {/* 1. Asymmetric Sanctuary Hero (Media left, Copy right) */}
      <section className="sk-hero" aria-labelledby="sk-title">
        <div className="sk-hero-glow" aria-hidden="true" />
        <div className="sk-wrap sk-hero-grid">
          <div className="sk-hero-media">
            <div className="sk-collage">
              <div className="sk-offset" aria-hidden="true" />
              <div className="sk-arch-main">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hero.key}
                    src={hero.src}
                    alt={hero.label}
                    referrerPolicy="no-referrer"
                    onError={imgFallback}
                    initial={reduced ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
              <div className="sk-arch-inset">
                <img
                  src={IMAGES.n2}
                  alt="Calm skin care treatment detail"
                  referrerPolicy="no-referrer"
                  onError={imgFallback}
                />
              </div>
              <div className="sk-seal">
                <Sparkles size={12} />
                <span>Calm · Hydrated · Radiant</span>
              </div>
            </div>
          </div>

          <motion.div
            className="sk-hero-copy"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sk-eyebrow">
              <span className="sk-eyebrow-line" aria-hidden="true" />
              <span>Geethas Skin Sanctuary</span>
            </div>
            <h1 id="sk-title" className="sk-title">
              Unhurried care <em>for glowing skin</em>
            </h1>
            <p className="sk-hero-lead">{services.skin.line}</p>

            <div className="sk-moods" role="group" aria-label="Preview skin moods">
              {heroStates.map((st, idx) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  aria-pressed={heroIdx === idx}
                  className={`sk-mood${heroIdx === idx ? ' is-active' : ''}`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <p className="sk-mood-caption" aria-live="polite">{hero.caption}</p>

            <div className="sk-hero-actions">
              <Link to="/contact" className="sk-btn">
                <span>Book a skin ritual</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href={wa(`Hello Geethas Salon, I would like to enquire about ${hero.label} skincare.`)}
                target="_blank"
                rel="noreferrer"
                className="sk-link"
              >
                Ask on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Silk Ribbon Marquee */}
      <div className="sk-ribbon" aria-hidden="true">
        <div className="sk-ribbon-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="sk-ribbon-group">
              {marqueeWords.map((w, i) => (
                <span key={`${dup}-${w}`} className="sk-ribbon-item">
                  <span className={i % 2 === 1 ? 'sk-ribbon-accent' : ''}>{w}</span>
                  <svg viewBox="0 0 16 16" className="sk-star">
                    <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive Tabbed Ritual Showcase */}
      <section className="sk-rituals" aria-labelledby="sk-rituals-title">
        <div className="sk-wrap">
          <motion.div className="sk-center-head" {...fadeUp}>
            <div className="sk-eyebrow sk-eyebrow-center">
              <span className="sk-rule" aria-hidden="true" />
              <span>Skin menu</span>
              <span className="sk-rule" aria-hidden="true" />
            </div>
            <h2 id="sk-rituals-title" className="sk-heading">
              Our <em>skin rituals</em>
            </h2>
            <p className="sk-sub">
              Select a service below to explore its steps and enquire directly.
            </p>
          </motion.div>

          <div className="sk-tabs" role="group" aria-label="Choose a skin ritual">
            {rituals.map((r, i) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setRitualIdx(i)}
                aria-pressed={ritualIdx === i}
                className={`sk-tab${ritualIdx === i ? ' is-active' : ''}`}
              >
                <span className="sk-tab-num">{r.num}</span>
                <span>{r.name}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ritual.name}
              className="sk-panel"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sk-panel-media">
                <img
                  src={ritual.img}
                  alt={ritual.name}
                  referrerPolicy="no-referrer"
                  onError={imgFallback}
                />
                <span className="sk-panel-badge">{ritual.num} · {ritual.tag}</span>
              </div>

              <div className="sk-panel-body">
                <span className="sk-panel-eyebrow">{ritual.tag}</span>
                <h3 className="sk-panel-title">{ritual.name}</h3>
                <p className="sk-panel-desc">{ritualDesc}</p>

                <div className="sk-flow">
                  {ritual.flow.map((step, i) => (
                    <div key={step} className="sk-flow-item">
                      <span className="sk-flow-num">0{i + 1}</span>
                      <span className="sk-flow-text">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="sk-panel-actions">
                  <a
                    href={wa(`Hello Geethas Salon, I would like to ask about ${ritual.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="sk-btn"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight size={16} />
                  </a>
                  <Link to="/contact" className="sk-link">Book this ritual</Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Skin Concern Matcher */}
      <section className="sk-matcher" aria-labelledby="sk-matcher-title">
        <div className="sk-wrap">
          <motion.div className="sk-matcher-card" {...fadeUp}>
            <div>
              <div className="sk-eyebrow">
                <span className="sk-eyebrow-line" aria-hidden="true" />
                <span>Skin guide</span>
              </div>
              <h2 id="sk-matcher-title" className="sk-heading sk-heading-sm">
                What does your <em>skin need</em> today?
              </h2>
              <p className="sk-sub sk-sub-left">
                Tap how your skin feels right now for a gentle starting suggestion.
              </p>

              <div className="sk-concerns" role="group" aria-label="Choose your skin concern">
                {concerns.map((c, idx) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setConcernIdx(idx)}
                    aria-pressed={concernIdx === idx}
                    className={`sk-concern${concernIdx === idx ? ' is-active' : ''}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedConcern.key}
                  className="sk-rec"
                  initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="sk-rec-img">
                    <img
                      src={selectedConcern.img}
                      alt={selectedConcern.service}
                      referrerPolicy="no-referrer"
                      onError={imgFallback}
                    />
                  </div>
                  <div className="sk-rec-body">
                    <span className="sk-rec-eyebrow">Suggested ritual</span>
                    <h3 className="sk-rec-title">{selectedConcern.service}</h3>
                    <p className="sk-rec-note">{selectedConcern.note}</p>
                    <a
                      href={wa(`Hello Geethas Salon, my skin concern is "${selectedConcern.label}". I would like to ask about ${selectedConcern.service}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="sk-rec-cta"
                    >
                      Ask on WhatsApp <ArrowRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Filterable Glow Gallery + Lightbox */}
      <section className="sk-gallery-sec" aria-labelledby="sk-gal-title">
        <div className="sk-wrap">
          <motion.div className="sk-center-head" {...fadeUp}>
            <div className="sk-eyebrow sk-eyebrow-center">
              <span className="sk-rule" aria-hidden="true" />
              <span>Lookbook</span>
              <span className="sk-rule" aria-hidden="true" />
            </div>
            <h2 id="sk-gal-title" className="sk-heading">
              Skin <em>sanctuary gallery</em>
            </h2>
            <p className="sk-sub">
              Filter by category and click any portrait to preview up close.
            </p>

            <div className="sk-filters" role="group" aria-label="Filter skin gallery">
              {filterCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat)
                    setLightboxIdx(null)
                  }}
                  aria-pressed={filter === cat}
                  className={`sk-filter${filter === cat ? ' is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div layout className="sk-gallery">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.button
                  layout={!reduced}
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="sk-tile"
                  initial={reduced ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={imgFallback}
                  />
                  <div className="sk-tile-scrim" aria-hidden="true" />
                  <div className="sk-tile-meta">
                    <span className="sk-tile-cat">{item.category}</span>
                    <span className="sk-tile-title">{item.title}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6. Sanctuary Closing CTA */}
      <section className="sk-cta-sec" aria-labelledby="sk-cta-title">
        <div className="sk-wrap">
          <motion.div className="sk-cta-card" {...fadeUp}>
            <div className="sk-cta-copy">
              <div className="sk-eyebrow sk-eyebrow-light">
                <span className="sk-eyebrow-line" aria-hidden="true" />
                <span>Your Skin Sanctuary</span>
              </div>
              <h2 id="sk-cta-title" className="sk-cta-title">
                Ready for calm, <em>radiant</em> skin?
              </h2>
              <p className="sk-cta-text">
                Tell us what your skin has been feeling lately — we will suggest a gentle, unhurried ritual matched to your comfort.
              </p>
              <div className="sk-cta-actions">
                <Link to="/contact" className="sk-btn sk-btn-gold">
                  <span>Book a Skin Ritual</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={wa('Hello Geethas Salon, I would like to book a skin care ritual.')}
                  target="_blank"
                  rel="noreferrer"
                  className="sk-link-light"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="sk-cta-media">
              <div className="sk-cta-frame">
                <img
                  src={IMAGES.n4}
                  alt="Glowing healthy skin care finish at Geethas Salon"
                  referrerPolicy="no-referrer"
                  onError={imgFallback}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            className="sk-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeLook.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              className="sk-lightbox-panel"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="sk-lb-close"
                aria-label="Close preview"
                onClick={() => setLightboxIdx(null)}
              >
                <X size={20} />
              </button>

              <div className="sk-lb-media">
                <img
                  src={activeLook.src}
                  alt={activeLook.title}
                  referrerPolicy="no-referrer"
                  onError={imgFallback}
                />
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="sk-lb-nav sk-lb-prev"
                      aria-label="Previous image"
                      onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      className="sk-lb-nav sk-lb-next"
                      aria-label="Next image"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              <div className="sk-lb-info">
                <span className="sk-lb-cat">{activeLook.category}</span>
                <h3 className="sk-lb-title">{activeLook.title}</h3>
                <a
                  href={wa(`Hello Geethas Salon, I would like to ask about "${activeLook.title}" skincare.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="sk-btn"
                >
                  <span>Ask about this treatment</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
