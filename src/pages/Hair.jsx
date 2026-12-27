import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { services, wa } from '../data/site'
import './Hair.css'

const IMAGES = {
  waves: '/images/hair-1.png',
  cut: 'https://i.pinimg.com/736x/11/2a/04/112a04b9b50ad35237acf69676d55d1b.jpg',
  colour: 'https://i.pinimg.com/736x/97/68/5a/97685a8ce1bf46c5894c07d73fece35d.jpg',
  spa: 'https://i.pinimg.com/736x/9c/d3/5e/9cd35ebe979dd3b0c0ffa17a75a4ebc0.jpg',
  treatment: 'https://i.pinimg.com/736x/62/9e/26/629e267a387156f9ccab14872dffd154.jpg',
  editorial1: 'https://i.pinimg.com/1200x/61/c2/55/61c255001f1735ea5ea162245762c781.jpg',
  editorial2: 'https://i.pinimg.com/1200x/3f/02/6f/3f026ff434490f088b6a20f41061c515.jpg',
}

const imgFallback = (e) => {
  e.currentTarget.onerror = null
  e.currentTarget.src = IMAGES.waves
}

const heroMoods = [
  { key: 'waves', label: 'Signature Waves', caption: 'Glossy movement shaped around your face.', src: IMAGES.waves, pos: 'center 18%' },
  { key: 'cut', label: 'Precision Cut', caption: 'Effortless layers styled for your daily routine.', src: IMAGES.cut, pos: 'center top' },
  { key: 'colour', label: 'Fresh Colour', caption: 'Rich tones matched against your skin tone.', src: IMAGES.colour, pos: 'center top' },
  { key: 'editorial', label: 'Event Styling', caption: 'Soft, camera-ready polish for celebrations.', src: IMAGES.editorial1, pos: 'center top' },
]

const marqueeWords = [
  'Haircuts & Styling',
  'Global Colour',
  'Hair Spa',
  'Highlights',
  'Frizz Care',
  'Blow-Dry Finish',
]

const ritualDetails = [
  {
    name: 'Haircuts and styling',
    num: '01',
    img: IMAGES.cut,
    alt: 'Layered haircut and styling inspiration',
    steps: ['Face-shape & texture chat', 'Tailored cut & shaping', 'Signature blow-dry or set'],
    tag: 'Shape & Movement',
  },
  {
    name: 'Hair colouring',
    num: '02',
    img: IMAGES.colour,
    alt: 'Hair colouring and dimensional highlights inspiration',
    steps: ['Skin-tone shade consultation', 'Global colour, highlights or touch-up', 'Glossy finish & colour care tips'],
    tag: 'Tone & Radiance',
  },
  {
    name: 'Hair spa',
    num: '03',
    img: IMAGES.spa,
    alt: 'Relaxing nourishing hair spa ritual',
    steps: ['Gentle scalp cleanse', 'Relaxing massage & mask', 'Soothing steam for soft hair'],
    tag: 'Calm & Nourish',
  },
  {
    name: 'Hair treatments',
    num: '04',
    img: IMAGES.treatment,
    alt: 'Smooth, healthy hair treatment finish',
    steps: ['Hair health assessment', 'Targeted dryness or frizz care', 'Simple home-care guidance'],
    tag: 'Repair & Smooth',
  },
]

const goals = [
  {
    key: 'shape',
    label: 'Fresh shape & volume',
    service: 'Haircuts and styling',
    img: IMAGES.editorial2,
    note: 'A customised cut shaped around your face, hair texture and everyday routine, finished with a glossy blow-dry.',
  },
  {
    key: 'colour',
    label: 'Rich colour & dimension',
    service: 'Hair colouring',
    img: IMAGES.colour,
    note: 'Shades chosen with you against your skin tone — from subtle root touch-ups to warm highlights and global colour.',
  },
  {
    key: 'repair',
    label: 'Dryness & frizz care',
    service: 'Hair treatments',
    img: IMAGES.treatment,
    note: 'Focused nourishing care suggested after looking closely at your hair, helping restore softness and manageability.',
  },
  {
    key: 'relax',
    label: 'Deep relaxation & shine',
    service: 'Hair spa',
    img: IMAGES.spa,
    note: 'Cleanse, unhurried scalp massage, mask and gentle steam to leave your hair feeling rested and silky.',
  },
]

const lookbook = [
  { id: 'lb-1', title: 'Layered Cut & Flow', category: 'Cuts & Styling', src: IMAGES.cut },
  { id: 'lb-2', title: 'Warm Dimensional Colour', category: 'Colour', src: IMAGES.colour },
  { id: 'lb-3', title: 'Restorative Hair Spa', category: 'Care & Spa', src: IMAGES.spa },
  { id: 'lb-4', title: 'Silk-Smooth Finish', category: 'Care & Spa', src: IMAGES.treatment },
  { id: 'lb-5', title: 'Editorial Styled Waves', category: 'Cuts & Styling', src: IMAGES.editorial1 },
  { id: 'lb-6', title: 'Soft Volume Look', category: 'Cuts & Styling', src: IMAGES.editorial2 },
  { id: 'lb-7', title: 'Signature Bridal Waves', category: 'Cuts & Styling', src: IMAGES.waves },
]

const categories = ['All', 'Cuts & Styling', 'Colour', 'Care & Spa']

export default function Hair() {
  const reduced = useReducedMotion()
  const [moodIdx, setMoodIdx] = useState(0)
  const [activeRitual, setActiveRitual] = useState(0)
  const [goalIdx, setGoalIdx] = useState(0)
  const [filter, setFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const mood = heroMoods[moodIdx]
  const ritual = ritualDetails[activeRitual]
  const ritualCopy = services.hair.items[activeRitual]?.[1] || ''
  const selectedGoal = goals[goalIdx]

  const filteredLooks =
    filter === 'All' ? lookbook : lookbook.filter((item) => item.category === filter)

  useEffect(() => {
    if (lightboxIdx === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % filteredLooks.length)
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + filteredLooks.length) % filteredLooks.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filteredLooks.length])

  const fadeUp = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }

  const activeLook = lightboxIdx !== null ? filteredLooks[lightboxIdx] : null

  return (
    <div className="hp-page">
      {/* 1. Interactive Mood-Switching Editorial Hero */}
      <section className="hp-hero" aria-labelledby="hp-title">
        <div className="hp-hero-glow" aria-hidden="true" />
        <div className="hp-wrap hp-hero-grid">
          <motion.div
            className="hp-hero-copy"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hp-eyebrow">
              <span className="hp-eyebrow-line" aria-hidden="true" />
              <span>Geethas Hair Studio</span>
            </div>

            <h1 id="hp-title" className="hp-title">
              Hair shaped <em>around you</em>
            </h1>

            <p className="hp-hero-lead">{services.hair.line}</p>

            {/* Interactive mood switcher */}
            <div className="hp-moods" role="group" aria-label="Preview hair looks">
              {heroMoods.map((m, i) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMoodIdx(i)}
                  aria-pressed={moodIdx === i}
                  className={`hp-mood-btn${moodIdx === i ? ' is-active' : ''}`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="hp-hero-actions">
              <Link to="/contact" className="hp-btn">
                <span>Book a hair session</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href={wa(`Hello Geethas Salon, I would like to enquire about ${mood.label}.`)}
                target="_blank"
                rel="noreferrer"
                className="hp-link"
              >
                Ask on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right Double-Arch Dynamic Hero Frame */}
          <div className="hp-hero-visual">
            <div className="hp-arch-wrap">
              <div className="hp-arch-offset" aria-hidden="true" />
              <div className="hp-arch-frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mood.key}
                    src={mood.src}
                    alt={mood.label}
                    referrerPolicy="no-referrer"
                    onError={imgFallback}
                    style={{ objectPosition: mood.pos }}
                    initial={reduced ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="hp-arch-scrim" aria-hidden="true" />
              </div>

              <motion.div
                key={mood.key}
                className="hp-caption"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="hp-caption-tag">
                  <Sparkles size={12} /> {mood.label}
                </span>
                <p className="hp-caption-text">{mood.caption}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Silk Ribbon Marquee */}
      <div className="hp-ribbon" aria-hidden="true">
        <div className="hp-ribbon-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="hp-ribbon-group">
              {marqueeWords.map((word, idx) => (
                <span key={`${dup}-${word}`} className="hp-ribbon-item">
                  <span className={idx % 2 === 1 ? 'hp-ribbon-accent' : ''}>{word}</span>
                  <svg viewBox="0 0 16 16" className="hp-star">
                    <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive Treatment Explorer */}
      <section className="hp-rituals" aria-labelledby="hp-rituals-title">
        <div className="hp-wrap">
          <motion.div className="hp-center-head" {...fadeUp}>
            <div className="hp-eyebrow hp-eyebrow-center">
              <span className="hp-rule" aria-hidden="true" />
              <span>Hair menu</span>
              <span className="hp-rule" aria-hidden="true" />
            </div>
            <h2 id="hp-rituals-title" className="hp-heading">
              Signature <em>hair rituals</em>
            </h2>
            <p className="hp-sub">
              Tap or hover a ritual to preview what we do and enquire directly.
            </p>
          </motion.div>

          <div className="hp-ritual-grid">
            {/* Selector Cards */}
            <div className="hp-ritual-list">
              {ritualDetails.map((item, idx) => {
                const isActive = activeRitual === idx
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveRitual(idx)}
                    onMouseEnter={() => setActiveRitual(idx)}
                    aria-pressed={isActive}
                    className={`hp-ritual-btn${isActive ? ' is-active' : ''}`}
                  >
                    <span className="hp-ritual-num">{item.num}</span>
                    <div className="hp-ritual-meta">
                      <span className="hp-ritual-name">{item.name}</span>
                      <span className="hp-ritual-tag">{item.tag}</span>
                    </div>
                    <ArrowRight size={17} className="hp-ritual-arrow" />
                  </button>
                )
              })}
            </div>

            {/* Live Detail Stage */}
            <div className="hp-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ritual.name}
                  className="hp-stage-card"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="hp-stage-img">
                    <img
                      src={ritual.img}
                      alt={ritual.alt}
                      referrerPolicy="no-referrer"
                      onError={imgFallback}
                    />
                    <span className="hp-stage-badge">{ritual.num}</span>
                  </div>

                  <div className="hp-stage-body">
                    <span className="hp-stage-tag">{ritual.tag}</span>
                    <h3 className="hp-stage-title">{ritual.name}</h3>
                    <p className="hp-stage-desc">{ritualCopy}</p>

                    <ul className="hp-stage-steps">
                      {ritual.steps.map((s) => (
                        <li key={s}>
                          <span className="hp-step-check" aria-hidden="true"><Check size={12} strokeWidth={2.5} /></span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="hp-stage-actions">
                      <a
                        href={wa(`Hello Geethas Salon, I would like to ask about ${ritual.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="hp-btn"
                      >
                        <span>Enquire on WhatsApp</span>
                        <ArrowRight size={16} />
                      </a>
                      <Link to="/contact" className="hp-link">Book now</Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Hair Goal Matcher */}
      <section className="hp-matcher" aria-labelledby="hp-matcher-title">
        <div className="hp-wrap">
          <motion.div className="hp-matcher-card" {...fadeUp}>
            <div className="hp-matcher-left">
              <div className="hp-eyebrow">
                <span className="hp-eyebrow-line" aria-hidden="true" />
                <span>Quick finder</span>
              </div>
              <h2 id="hp-matcher-title" className="hp-heading hp-heading-sm">
                Find your <em>hair ritual</em>
              </h2>
              <p className="hp-sub hp-sub-left">
                Choose what your hair needs most right now and we’ll point you to the right service.
              </p>

              <div className="hp-goals" role="group" aria-label="Choose your hair goal">
                {goals.map((g, idx) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => setGoalIdx(idx)}
                    aria-pressed={goalIdx === idx}
                    className={`hp-goal${goalIdx === idx ? ' is-active' : ''}`}
                  >
                    <span>{g.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="hp-matcher-right">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedGoal.key}
                  className="hp-rec"
                  initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="hp-rec-img">
                    <img
                      src={selectedGoal.img}
                      alt={selectedGoal.service}
                      referrerPolicy="no-referrer"
                      onError={imgFallback}
                    />
                  </div>
                  <div className="hp-rec-body">
                    <span className="hp-rec-eyebrow">Recommended for you</span>
                    <h3 className="hp-rec-title">{selectedGoal.service}</h3>
                    <p className="hp-rec-note">{selectedGoal.note}</p>
                    <a
                      href={wa(`Hello Geethas Salon, my goal is "${selectedGoal.label}". I would like to book ${selectedGoal.service}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="hp-rec-cta"
                    >
                      Ask about this ritual <ArrowRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Filterable Hair Lookbook with Lightbox */}
      <section className="hp-lookbook" aria-labelledby="hp-lb-title">
        <div className="hp-wrap">
          <motion.div className="hp-center-head" {...fadeUp}>
            <div className="hp-eyebrow hp-eyebrow-center">
              <span className="hp-rule" aria-hidden="true" />
              <span>Lookbook</span>
              <span className="hp-rule" aria-hidden="true" />
            </div>
            <h2 id="hp-lb-title" className="hp-heading">
              Hair <em>inspiration</em>
            </h2>
            <p className="hp-sub">
              Filter by style and click any look to view it up close.
            </p>

            <div className="hp-filters" role="group" aria-label="Filter hair gallery">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat)
                    setLightboxIdx(null)
                  }}
                  aria-pressed={filter === cat}
                  className={`hp-filter${filter === cat ? ' is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div layout className="hp-gallery">
            <AnimatePresence mode="popLayout">
              {filteredLooks.map((item, idx) => (
                <motion.button
                  layout={!reduced}
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="hp-tile"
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
                  <div className="hp-tile-scrim" aria-hidden="true" />
                  <div className="hp-tile-meta">
                    <span className="hp-tile-cat">{item.category}</span>
                    <span className="hp-tile-title">{item.title}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            className="hp-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeLook.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              className="hp-lightbox-panel"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="hp-lb-close"
                aria-label="Close preview"
                onClick={() => setLightboxIdx(null)}
              >
                <X size={20} />
              </button>

              <div className="hp-lb-media">
                <img
                  src={activeLook.src}
                  alt={activeLook.title}
                  referrerPolicy="no-referrer"
                  onError={imgFallback}
                />
                {filteredLooks.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="hp-lb-nav hp-lb-prev"
                      aria-label="Previous look"
                      onClick={() => setLightboxIdx((lightboxIdx - 1 + filteredLooks.length) % filteredLooks.length)}
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      className="hp-lb-nav hp-lb-next"
                      aria-label="Next look"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredLooks.length)}
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              <div className="hp-lb-info">
                <span className="hp-lb-cat">{activeLook.category}</span>
                <h3 className="hp-lb-title">{activeLook.title}</h3>
                <a
                  href={wa(`Hello Geethas Salon, I love the "${activeLook.title}" look and would like to ask about booking it.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="hp-btn"
                >
                  <span>Request this look</span>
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
