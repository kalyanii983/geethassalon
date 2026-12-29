import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { wa } from '../data/site'
import './Gallery.css'

const FALLBACK_BY_CAT = {
  Hair: '/images/hair-1.png',
  Skin: '/images/skin-1.png',
  Makeup: '/images/makeup-1.png',
}

const galleryItems = [
  // Newly added Makeup & Hair salon portfolio
  {
    id: 'gal-mk-new-1',
    category: 'Makeup',
    title: 'Signature Bridal Artistry',
    subtitle: 'Muhurtham · Luminous Finish',
    src: '/images/makeup1.jpeg',
    shape: 'arch',
  },
  {
    id: 'gal-hr-new-1',
    category: 'Hair',
    title: 'Glossy Bridal Waves',
    subtitle: 'Volume & Movement',
    src: 'https://i.pinimg.com/736x/d6/a0/42/d6a04247a72410c0ea1c6774511693cf.jpg',
    shape: 'soft',
  },
  {
    id: 'gal-sk-1',
    category: 'Skin',
    title: 'Luminous Dewy Glow',
    subtitle: 'Hydra with Kansa · Barrier Care',
    src: 'https://i.pinimg.com/736x/f9/4a/8f/f94a8fe9bfb9ed43ababa33e42619bda.jpg',
    shape: 'tall',
  },
  {
    id: 'gal-mk-new-2',
    category: 'Makeup',
    title: 'Traditional Gold & Kohl',
    subtitle: 'Bridal Jewellery Harmony',
    src: '/images/makeup2.jpeg',
    shape: 'soft',
  },
  {
    id: 'gal-hr-new-2',
    category: 'Hair',
    title: 'Soft Layered Styling',
    subtitle: 'Face-Framing Blow-Dry',
    src: '/images/hair2.jpeg',
    shape: 'arch',
  },
  {
    id: 'gal-hr-new-3',
    category: 'Hair',
    title: 'Classic Occasion Updo',
    subtitle: 'Bridal & Festive Hair',
    src: '/images/hair3.jpeg',
    shape: 'tall',
  },
  {
    id: 'gal-mk-new-3',
    category: 'Makeup',
    title: 'Soft Satin Radiance',
    subtitle: 'Engagement & Reception',
    src: '/images/makeup3.jpeg',
    shape: 'soft',
  },
  {
    id: 'gal-sk-2',
    category: 'Skin',
    title: 'Calming Organic Facial',
    subtitle: 'Botanical Cleanse & Massage',
    src: 'https://i.pinimg.com/736x/40/b5/0a/40b50af5dfe3619073f53ff501ad1390.jpg',
    shape: 'arch',
  },
  {
    id: 'gal-hr-new-4',
    category: 'Hair',
    title: 'Silky Smooth Finish',
    subtitle: 'Nourishing Hair Care',
    src: '/images/hair4.jpeg',
    shape: 'soft',
  },
  {
    id: 'gal-mk-new-4',
    category: 'Makeup',
    title: 'Evening Reception Glamour',
    subtitle: 'Sculpted & Camera-Ready',
    src: '/images/makeup4.jpeg',
    shape: 'arch',
  },
  {
    id: 'gal-hr-new-5',
    category: 'Hair',
    title: 'Textured Festive Braid',
    subtitle: 'Floral & Hair Accessories',
    src: 'https://i.pinimg.com/736x/5e/e0/1a/5ee01a813162131d42552d106da01586.jpg',
    shape: 'tall',
  },
  {
    id: 'gal-sk-3',
    category: 'Skin',
    title: 'Fresh Skin Rejuvenation',
    subtitle: 'Exfoliate & Deeply Hydrate',
    src: 'https://i.pinimg.com/736x/e4/b1/b6/e4b1b6015f74770a4be9dd2c63793f3d.jpg',
    shape: 'soft',
  },
  {
    id: 'gal-hr-new-6',
    category: 'Hair',
    title: 'Rich Dimensional Colour',
    subtitle: 'Gloss & Tone Care',
    src: '/images/hair8.jpeg',
    shape: 'arch',
  },
  {
    id: 'gal-hr-new-7',
    category: 'Hair',
    title: 'Effortless Natural Waves',
    subtitle: 'Everyday Polish',
    src: '/images/hair7.jpeg',
    shape: 'soft',
  },
  {
    id: 'gal-sk-4',
    category: 'Skin',
    title: 'Botanical Beauty Care',
    subtitle: 'Everyday Polish & Glow',
    src: 'https://i.pinimg.com/736x/61/c1/6c/61c16cbb301b7d69e03c2fc2bea9edfa.jpg',
    shape: 'tall',
  },
  {
    id: 'gal-hr-new-8',
    category: 'Hair',
    title: 'Voluminous Blowout',
    subtitle: 'Cut & Signature Set',
    src: '/images/hair6.jpeg',
    shape: 'soft',
  },
  {
    id: 'gal-hr-new-9',
    category: 'Hair',
    title: 'Ceremonial Hair Styling',
    subtitle: 'Tailored For Your Saree',
    src: '/images/hair9.jpeg',
    shape: 'arch',
  },
  {
    id: 'gal-mk-1',
    category: 'Makeup',
    title: 'Heirloom Bridal Glow',
    subtitle: 'Bridal Muhurtham · Satin Skin',
    src: 'https://i.pinimg.com/736x/5a/ce/35/5ace354a18da55418f5444f139fe27a6.jpg',
    shape: 'soft',
  },
  {
    id: 'gal-mk-2',
    category: 'Makeup',
    title: 'Rosewater Engagement',
    subtitle: 'Soft-Focus Camera Finish',
    src: 'https://i.pinimg.com/736x/f0/5e/86/f05e863d2554b5447e19768cea501e59.jpg',
    shape: 'tall',
  },
  {
    id: 'gal-mk-3',
    category: 'Makeup',
    title: 'Reception Opulence',
    subtitle: 'Sculpted Shimmer & Lashes',
    src: 'https://i.pinimg.com/1200x/f9/c4/43/f9c4439d8a8587333e3b07c8584ab2bd.jpg',
    shape: 'arch',
  },
]

const categories = ['All', 'Hair', 'Skin', 'Makeup']

export default function Gallery() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const filtered =
    filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter)

  const activeItem = lightboxIdx !== null ? filtered[lightboxIdx] : null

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

  const onImgError = (cat) => (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = FALLBACK_BY_CAT[cat] || '/images/makeup-1.png'
  }

  return (
    <div className="gl-page">
      {/* Editorial Header */}
      <section className="gl-hero" aria-labelledby="gl-title">
        <div className="gl-hero-glow" aria-hidden="true" />
        <div className="gl-wrap gl-hero-inner">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gl-eyebrow">
              <span className="gl-eyebrow-line" aria-hidden="true" />
              <span>Curated Portfolio</span>
            </div>
            <h1 id="gl-title" className="gl-title">
              The Geethas <em>Lookbook</em>
            </h1>
            <p className="gl-lead">
              A quiet collection of hair, skin and bridal artistry crafted for real light, movement
              and lasting comfort.
            </p>
          </motion.div>

          <div className="gl-controls">
            <div className="gl-filters" role="group" aria-label="Filter lookbook by service">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat)
                    setLightboxIdx(null)
                  }}
                  aria-pressed={filter === cat}
                  className={`gl-pill ${filter === cat ? 'is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="gl-count">
              <Sparkles size={13} aria-hidden="true" />
              {filtered.length} {filtered.length === 1 ? 'look' : 'looks'}
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="gl-grid-sec" aria-label="Lookbook gallery">
        <div className="gl-wrap">
          <motion.div layout className="gl-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.button
                  key={item.id}
                  layout={!reduced}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className={`gl-card shape-${item.shape}`}
                >
                  <img
                    src={item.src}
                    alt={`${item.title} — ${item.category} at Geethas Salon`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={onImgError(item.category)}
                  />
                  <div className="gl-card-overlay">
                    <span className="gl-card-cat">{item.category}</span>
                    <span className="gl-card-title">{item.title}</span>
                    <span className="gl-card-sub">{item.subtitle}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Closing Atelier Invite */}
      <section className="gl-cta-sec" aria-labelledby="gl-cta-title">
        <div className="gl-wrap">
          <div className="gl-cta-card">
            <div>
              <div className="gl-eyebrow gl-eyebrow-light">
                <span className="gl-eyebrow-line" aria-hidden="true" />
                <span>Tailored To You</span>
              </div>
              <h2 id="gl-cta-title" className="gl-cta-title">
                See a look you <em>love</em>?
              </h2>
              <p className="gl-cta-text">
                Bring your inspiration to us — we will adapt the tones, texture and finish to suit
                your hair, skin and occasion.
              </p>
            </div>
            <div className="gl-cta-actions">
              <Link to="/contact" className="gl-btn gl-btn-gold">
                <span>Book an Appointment</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={wa('Hello Geethas Salon, I saw a look in your gallery and would like to enquire.')}
                target="_blank"
                rel="noreferrer"
                className="gl-link-light"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="gl-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              className="gl-lb-panel"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gl-lb-close"
                aria-label="Close lookbook preview"
                onClick={() => setLightboxIdx(null)}
              >
                <X size={20} />
              </button>

              <div className="gl-lb-media">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  onError={onImgError(activeItem.category)}
                />
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="gl-lb-nav gl-lb-prev"
                      aria-label="Previous look"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                      }
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      className="gl-lb-nav gl-lb-next"
                      aria-label="Next look"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              <div className="gl-lb-info">
                <span className="gl-lb-cat">{activeItem.category}</span>
                <h3 className="gl-lb-title">{activeItem.title}</h3>
                <p className="gl-lb-sub">{activeItem.subtitle}</p>
                <a
                  href={wa(
                    `Hello Geethas Salon, I love the "${activeItem.title}" (${activeItem.category}) look in your gallery.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="gl-btn"
                >
                  <span>Enquire About This Look</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
