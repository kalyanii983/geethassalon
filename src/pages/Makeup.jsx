import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { wa } from '../data/site'
import './Makeup.css'

const FALLBACK_IMG = '/images/makeup-1.png'

const IMAGES = {
  m1: 'https://i.pinimg.com/736x/55/c8/49/55c849ea0be55f40b66b6f4624178ab4.jpg',
  m2: 'https://i.pinimg.com/736x/1e/32/98/1e32983c054a818a3867acb0690df8a2.jpg',
  m3: 'https://i.pinimg.com/736x/5b/b4/77/5bb477cab10147c0c6c01a2eeba26b19.jpg',
  m4: 'https://i.pinimg.com/736x/5e/f1/99/5ef1990ce34c9648b456be877d605b88.jpg',
  m5: 'https://i.pinimg.com/736x/4a/63/eb/4a63eb8959a50a9fdee5e49e1e732dfb.jpg',
  m6: 'https://i.pinimg.com/1200x/f9/c4/43/f9c4439d8a8587333e3b07c8584ab2bd.jpg',
  m7: 'https://i.pinimg.com/736x/67/10/36/6710369cda010b59b971938734ff6949.jpg',
  m8: 'https://i.pinimg.com/736x/d5/d0/0d/d5d00dd1c2ab82c338d2a56f02b53b43.jpg',
}

const imgFallback = (e) => {
  e.currentTarget.onerror = null
  e.currentTarget.src = FALLBACK_IMG
}

const heroMoods = [
  {
    key: 'bridal',
    label: 'Royal Bridal',
    caption: 'Velvet skin, kohl-rimmed definition and timeless poise for the muhurtham.',
    src: IMAGES.m1,
    inset: IMAGES.m2,
  },
  {
    key: 'engagement',
    label: 'Soft Radiance',
    caption: 'Luminous champagne glow and rose-tinted warmth made for daylight and flash.',
    src: IMAGES.m3,
    inset: IMAGES.m4,
  },
  {
    key: 'reception',
    label: 'Evening Glamour',
    caption: 'Sculpted shimmer, fluttering lashes and rich lip colour for the grand reception.',
    src: IMAGES.m6,
    inset: IMAGES.m5,
  },
  {
    key: 'editorial',
    label: 'Modern Editorial',
    caption: 'Clean, expressive artistry tailored for shoots, stage lights and milestones.',
    src: IMAGES.m7,
    inset: IMAGES.m8,
  },
]

const marqueeWords = [
  'Bridal Muhurtham',
  'Engagement Glow',
  'Reception Glamour',
  'Sangeet & Cocktail',
  'Editorial & Stage',
  'Draping & Lashes',
]

const atelierMenu = [
  {
    num: '01',
    name: 'Bridal makeup',
    tag: 'Signature Muhurtham',
    finish: '12–16 hr wear · Skin-first satin finish',
    summary:
      'A bespoke bridal look harmonised with your saree, temple or diamond jewellery, and ceremony lighting — calm, breathable and luminous from the first ritual to the final photograph.',
    img: IMAGES.m1,
    alt: 'Bridal makeup artistry with traditional elegance',
    includes: [
      'Pre-makeup hydration & barrier prep',
      'Custom undertone & shade blending',
      'Lashes, hair setting & saree/dupatta pinning',
    ],
  },
  {
    num: '02',
    name: 'Engagement makeup',
    tag: 'Luminous & Soft',
    finish: 'Dewy radiance · Camera-ready definition',
    summary:
      'Soft-focus skin, delicate shimmer and romantic lip tones designed to look effortless in person and radiant under close-up photography.',
    img: IMAGES.m3,
    alt: 'Soft luminous engagement makeup look',
    includes: [
      'Glass-skin prep for seamless texture',
      'Soft-sculpted eyes & natural lashes',
      'Outfit & floral hair coordination',
    ],
  },
  {
    num: '03',
    name: 'Party & cocktail makeup',
    tag: 'Evening Allure',
    finish: 'Velvet matte or glow · Rich dimension',
    summary:
      'From sangeet nights to milestone dinners — luminous highlight, defined eyes and statement or nude lips balanced to your evening attire.',
    img: IMAGES.m5,
    alt: 'Glamorous evening and party makeup look',
    includes: [
      'Long-wear base resistant to humidity',
      'Custom smoky, metallic or winged eye',
      'Touch-up lip & blotting guidance',
    ],
  },
  {
    num: '04',
    name: 'Professional & editorial',
    tag: 'Studio & Stage',
    finish: 'HD precision · Flash-tested',
    summary:
      'Polished, camera-tested artistry for portraits, brand shoots, interviews and stage appearances where every detail reads cleanly.',
    img: IMAGES.m7,
    alt: 'Polished editorial and studio makeup look',
    includes: [
      'Flash-safe, zero-cast complexion work',
      'Defined brow & contour architecture',
      'On-set or pre-event timing flexibility',
    ],
  },
]

const journeyPillars = [
  {
    num: '01',
    title: 'Harmony with your attire',
    text: 'We study your saree weave, blouse neckline, jewellery metals and ceremony lighting before choosing a single shade.',
    img: IMAGES.m2,
    alt: 'Bridal jewellery and makeup colour harmony',
  },
  {
    num: '02',
    title: 'Skin that still looks like skin',
    text: 'Layered hydration, sheer-to-medium coverage and fine-milled pigments ensure zero cakiness — even hours into the celebration.',
    img: IMAGES.m6,
    alt: 'Luminous skin-first makeup finish',
  },
  {
    num: '03',
    title: 'Calm, unhurried mornings',
    text: 'Structured timelines, quiet focus and thoughtful finishing touches so you step out feeling composed and confident.',
    img: IMAGES.m4,
    alt: 'Serene bridal and occasion preparation',
  },
]

const lookbook = [
  { id: 'mk-1', title: 'Heirloom Bridal Glow', category: 'Bridal', src: IMAGES.m1, shape: 'arch' },
  { id: 'mk-2', title: 'Kohl & Gold Radiance', category: 'Bridal', src: IMAGES.m2, shape: 'soft' },
  { id: 'mk-3', title: 'Rosewater Engagement', category: 'Engagement & Party', src: IMAGES.m3, shape: 'tall' },
  { id: 'mk-4', title: 'Soft Satin Portrait', category: 'Engagement & Party', src: IMAGES.m4, shape: 'arch' },
  { id: 'mk-5', title: 'Velvet Evening Shimmer', category: 'Engagement & Party', src: IMAGES.m5, shape: 'soft' },
  { id: 'mk-6', title: 'Reception Opulence', category: 'Bridal', src: IMAGES.m6, shape: 'tall' },
  { id: 'mk-7', title: 'Sculpted Studio Finish', category: 'Editorial', src: IMAGES.m7, shape: 'arch' },
  { id: 'mk-8', title: 'Luminous Minimalist', category: 'Editorial', src: IMAGES.m8, shape: 'soft' },
]

const filterCats = ['All', 'Bridal', 'Engagement & Party', 'Editorial']

export default function Makeup() {
  const reduced = useReducedMotion()
  const [moodIdx, setMoodIdx] = useState(0)
  const [activeService, setActiveService] = useState(0)
  const [filter, setFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filteredLooks =
    filter === 'All' ? lookbook : lookbook.filter((item) => item.category === filter)

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % filteredLooks.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + filteredLooks.length) % filteredLooks.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, filteredLooks.length])

  const fadeUp = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }

  const currentMood = heroMoods[moodIdx]
  const currentService = atelierMenu[activeService]

  return (
    <div className="mk-page">
      {/* 1. Luxury Split Atelier Hero */}
      <section className="mk-hero" aria-labelledby="mk-hero-title">
        <div className="mk-hero-glow" aria-hidden="true" />
        <div className="mk-wrap mk-hero-grid">
          <motion.div
            className="mk-hero-copy"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mk-eyebrow">
              <span className="mk-eyebrow-line" aria-hidden="true" />
              <span>Bridal &amp; Occasion Atelier</span>
            </div>

            <h1 id="mk-hero-title" className="mk-hero-title">
              Artistry that <em>stays</em> with you
            </h1>

            <p className="mk-hero-lead">
              From the quiet dawn of the muhurtham to the last dance of the reception — luminous,
              breathable makeup crafted around your features, saree and light.
            </p>

            {/* Interactive Mood Switcher */}
            <div className="mk-mood-box" role="tablist" aria-label="Signature makeup moods">
              <div className="mk-mood-tabs">
                {heroMoods.map((m, i) => (
                  <button
                    key={m.key}
                    type="button"
                    role="tab"
                    aria-selected={moodIdx === i}
                    onClick={() => setMoodIdx(i)}
                    className={`mk-mood-tab ${moodIdx === i ? 'is-active' : ''}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="mk-mood-caption">{currentMood.caption}</p>
            </div>

            <div className="mk-hero-actions">
              <Link to="/contact" className="mk-btn">
                <span>Book a Makeup Trial</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={wa(`Hello Geethas Salon, I would like to enquire about ${currentMood.label} makeup.`)}
                target="_blank"
                rel="noreferrer"
                className="mk-link"
              >
                WhatsApp Atelier
              </a>
            </div>
          </motion.div>

          <motion.div
            className="mk-hero-stage"
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mk-collage">
              <div className="mk-offset-frame" aria-hidden="true" />
              <div className="mk-arch-primary">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentMood.src}
                    src={currentMood.src}
                    alt={`${currentMood.label} look at Geethas Salon`}
                    onError={imgFallback}
                    initial={reduced ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  />
                </AnimatePresence>
              </div>

              <div className="mk-arch-secondary">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentMood.inset}
                    src={currentMood.inset}
                    alt=""
                    onError={imgFallback}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  />
                </AnimatePresence>
              </div>

              <div className="mk-seal">
                <Sparkles size={14} className="mk-seal-icon" aria-hidden="true" />
                <span>Bridal · Reception · Editorial</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Gold-Trimmed Marquee Strip */}
      <div className="mk-marquee-wrap" aria-hidden="true">
        <div className="mk-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="mk-marquee-group">
              {marqueeWords.map((word) => (
                <span key={`${dup}-${word}`} className="mk-marquee-item">
                  <span>{word}</span>
                  <span className="mk-diamond">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Asymmetric Luxury Makeup Menu & Sticky Preview */}
      <section className="mk-section mk-menu-section" aria-labelledby="mk-menu-title">
        <div className="mk-wrap">
          <motion.div className="mk-section-head" {...fadeUp}>
            <div className="mk-eyebrow">
              <span className="mk-eyebrow-line" aria-hidden="true" />
              <span>The Makeup Menu</span>
            </div>
            <h2 id="mk-menu-title" className="mk-heading">
              Curated looks for <em>every</em> milestone
            </h2>
            <p className="mk-sub mk-sub-left">
              Select a service to preview its finish, included prep and styling details.
            </p>
          </motion.div>

          <div className="mk-menu-grid">
            <div className="mk-menu-list" role="tablist" aria-label="Makeup services">
              {atelierMenu.map((item, i) => {
                const isActive = activeService === i
                return (
                  <div
                    key={item.num}
                    className={`mk-menu-row ${isActive ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveService(i)}
                      className="mk-menu-trigger"
                    >
                      <span className="mk-menu-num">{item.num}</span>
                      <span className="mk-menu-main">
                        <span className="mk-menu-name">{item.name}</span>
                        <span className="mk-menu-tag">{item.tag}</span>
                      </span>
                      <ArrowRight
                        size={18}
                        className={`mk-menu-arrow ${isActive ? 'is-active' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="mk-menu-body"
                        >
                          <p className="mk-menu-finish">{item.finish}</p>
                          <p className="mk-menu-summary">{item.summary}</p>
                          <ul className="mk-menu-includes">
                            {item.includes.map((inc) => (
                              <li key={inc}>
                                <Check size={14} aria-hidden="true" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={wa(`Hello Geethas Salon, I would like to enquire about ${item.name}.`)}
                            target="_blank"
                            rel="noreferrer"
                            className="mk-inline-wa"
                          >
                            Enquire about {item.name} on WhatsApp
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <div className="mk-menu-preview">
              <div className="mk-preview-card">
                <div className="mk-preview-frame">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentService.img}
                      src={currentService.img}
                      alt={currentService.alt}
                      onError={imgFallback}
                      initial={reduced ? false : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>
                </div>
                <div className="mk-preview-meta">
                  <span className="mk-preview-num">{currentService.num}</span>
                  <div>
                    <p className="mk-preview-title">{currentService.name}</p>
                    <p className="mk-preview-sub">{currentService.finish}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Staggered Triptych: The Geethas Bridal & Occasion Journey */}
      <section className="mk-section mk-journey-section" aria-labelledby="mk-journey-title">
        <div className="mk-wrap">
          <motion.div className="mk-center-head" {...fadeUp}>
            <div className="mk-eyebrow mk-eyebrow-center">
              <span className="mk-rule" aria-hidden="true" />
              <span>The Atelier Philosophy</span>
              <span className="mk-rule" aria-hidden="true" />
            </div>
            <h2 id="mk-journey-title" className="mk-heading">
              Designed for <em>real light</em> and lasting comfort
            </h2>
            <p className="mk-sub">
              Every brush stroke is balanced for both close-up portraits and long celebrations.
            </p>
          </motion.div>

          <div className="mk-triptych">
            {journeyPillars.map((pillar, i) => (
              <motion.article
                key={pillar.num}
                className={`mk-pillar-card ${i === 1 ? 'is-elevated' : ''}`}
                {...fadeUp}
                transition={
                  reduced
                    ? undefined
                    : { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <div className="mk-pillar-img">
                  <img src={pillar.img} alt={pillar.alt} loading="lazy" onError={imgFallback} />
                  <span className="mk-pillar-num">{pillar.num}</span>
                </div>
                <div className="mk-pillar-copy">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Filterable Glamour Lookbook & Lightbox */}
      <section className="mk-section mk-lookbook-section" aria-labelledby="mk-lookbook-title">
        <div className="mk-wrap">
          <motion.div className="mk-lookbook-head" {...fadeUp}>
            <div>
              <div className="mk-eyebrow">
                <span className="mk-eyebrow-line" aria-hidden="true" />
                <span>Glamour Portfolio</span>
              </div>
              <h2 id="mk-lookbook-title" className="mk-heading mk-heading-sm">
                Looks from the <em>Geethas</em> atelier
              </h2>
            </div>

            <div className="mk-filters" role="group" aria-label="Filter makeup looks">
              {filterCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat)
                    setLightboxIdx(null)
                  }}
                  aria-pressed={filter === cat}
                  className={`mk-filter-pill ${filter === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div layout className="mk-lookbook-grid">
            <AnimatePresence>
              {filteredLooks.map((item, idx) => (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={`mk-look-card shape-${item.shape}`}
                >
                  <img src={item.src} alt={item.title} loading="lazy" onError={imgFallback} />
                  <div className="mk-look-overlay">
                    <span className="mk-look-cat">{item.category}</span>
                    <span className="mk-look-title">{item.title}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6. Luxury Closing Atelier Banner */}
      <section className="mk-section mk-cta-section" aria-labelledby="mk-cta-title">
        <div className="mk-wrap">
          <motion.div className="mk-cta-card" {...fadeUp}>
            <div className="mk-cta-copy">
              <div className="mk-eyebrow mk-eyebrow-light">
                <span className="mk-eyebrow-line" aria-hidden="true" />
                <span>Reserve Your Date</span>
              </div>
              <h2 id="mk-cta-title" className="mk-cta-title">
                Planning a wedding, engagement or <em>special evening</em>?
              </h2>
              <p className="mk-cta-text">
                Share your event date, outfit tones and timing with us. We will help you plan a
                calm trial and seamless morning-of schedule.
              </p>
              <div className="mk-cta-actions">
                <Link to="/contact" className="mk-btn mk-btn-gold">
                  <span>Book Consultation</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={wa('Hello Geethas Salon, I would like to reserve a makeup date.')}
                  target="_blank"
                  rel="noreferrer"
                  className="mk-link-light"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>

            <div className="mk-cta-media">
              <div className="mk-cta-frame">
                <img
                  src={IMAGES.m8}
                  alt="Luminous makeup finish at Geethas Salon"
                  loading="lazy"
                  onError={imgFallback}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && filteredLooks[lightboxIdx] && (
          <motion.div
            className="mk-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={filteredLooks[lightboxIdx].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <div className="mk-lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="mk-lb-close"
                aria-label="Close lookbook preview"
                onClick={() => setLightboxIdx(null)}
              >
                <X size={20} />
              </button>

              <button
                type="button"
                className="mk-lb-nav mk-lb-prev"
                aria-label="Previous look"
                onClick={() =>
                  setLightboxIdx((i) => (i - 1 + filteredLooks.length) % filteredLooks.length)
                }
              >
                <ChevronLeft size={22} />
              </button>

              <div className="mk-lb-stage">
                <img
                  src={filteredLooks[lightboxIdx].src}
                  alt={filteredLooks[lightboxIdx].title}
                  onError={imgFallback}
                />
                <div className="mk-lb-caption">
                  <div>
                    <span className="mk-lb-cat">{filteredLooks[lightboxIdx].category}</span>
                    <h3>{filteredLooks[lightboxIdx].title}</h3>
                  </div>
                  <a
                    href={wa(
                      `Hello Geethas Salon, I love the "${filteredLooks[lightboxIdx].title}" makeup look and would like to enquire.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mk-btn mk-btn-gold"
                  >
                    <span>Enquire About This Look</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="mk-lb-nav mk-lb-next"
                aria-label="Next look"
                onClick={() => setLightboxIdx((i) => (i + 1) % filteredLooks.length)}
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

