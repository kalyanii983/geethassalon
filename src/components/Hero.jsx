import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import './Hero.css'

// Image paths from public/images/
const imgSrc = (name) => `/images/${name}-1.png`

const services = [
  { key: 'hair', label: 'Hair', alt: 'Long, glossy wavy hairstyle', depth: 7 },
  { key: 'skin', label: 'Skin', alt: 'Fresh, radiant glowing skin', depth: 12 },
  { key: 'makeup', label: 'Makeup', alt: 'Bridal makeup with gold jewellery', depth: 18 },
]

// Desktop editorial frame geometries (sharp corners + sweeping curves matching reference)
const desktopFrames = [
  {
    key: 'hair',
    viewBox: '0 0 520 737',
    path: 'M 3 360 C 3 152 110 8 320 4 L 516 2 L 516 680 Q 260 740 3 724 Z',
    img: { x: -48, y: -16, width: 550, height: 825 },
    alt: 'Long, glossy wavy hairstyle',
    depth: 7,
    delay: 0.15,
  },
  {
    key: 'skin',
    viewBox: '0 0 345 555',
    path: 'M 32 5 L 341 2 L 315 551 L 4 547 Z',
    img: { x: -30, y: 0, width: 382, height: 573 },
    alt: 'Fresh, radiant glowing skin',
    depth: 12,
    delay: 0.3,
  },
  {
    key: 'makeup',
    viewBox: '0 0 365 418',
    path: 'M 3 190 C 3 58 98 4 218 4 C 296 4 362 42 362 112 L 362 414 L 3 414 Z',
    img: { x: -24, y: -74, width: 410, height: 615 },
    alt: 'Bridal makeup with gold jewellery',
    depth: 18,
    delay: 0.45,
  },
]

// Mobile organic overlapping oval/petal geometries matching mobile reference
const mobileFrames = [
  {
    key: 'hair',
    viewBox: '0 0 310 385',
    path: 'M -18 28 C 75 -10 195 16 254 96 C 312 174 304 282 230 342 C 156 402 44 374 -20 330 Z',
    img: { x: -44, y: -18, width: 344, height: 516 },
    alt: 'Long, glossy wavy hairstyle',
    delay: 0.15,
  },
  {
    key: 'skin',
    viewBox: '0 0 300 320',
    path: 'M 14 215 C -2 128 52 38 148 14 C 242 -10 318 32 324 128 C 330 226 276 312 180 316 C 98 318 26 280 14 215 Z',
    img: { x: 8, y: -58, width: 300, height: 450 },
    alt: 'Fresh, radiant glowing skin',
    delay: 0.28,
  },
  {
    key: 'makeup',
    viewBox: '0 0 365 295',
    path: 'M 18 214 C 36 106 108 14 198 6 C 282 -2 346 62 356 156 C 366 244 276 290 176 290 C 78 290 4 270 18 214 Z',
    img: { x: -16, y: -80, width: 398, height: 597 },
    alt: 'Bridal makeup with gold jewellery',
    delay: 0.4,
  },
]

function DesktopIcon({ type }) {
  if (type === 'hair') {
    return (
      <svg viewBox="0 0 40 40" className="gh-icon gh-icon-d" aria-hidden="true">
        <path d="M23 7c-7 0-12 5-12 12 0 6 3 9 2 14m4-21c-3 2-5 6-4 11 1 4 0 8-2 11m11-27c5 1 8 5 8 10 0 2-1 4-2 5l2 4-3 1c0 3-2 5-5 5l-2 3" />
        <path d="M16 14c-1 4 1 8 0 12-1 3-3 5-5 7M28 19h1" />
      </svg>
    )
  }
  if (type === 'skin') {
    return (
      <svg viewBox="0 0 40 40" className="gh-icon gh-icon-d" aria-hidden="true">
        <path d="M22 10c-6 0-11 5-11 11 0 5 2 9 6 11 4 2 8 1 10-2l2-3-2-2c2-1 3-2 3-4 0-6-3-11-8-11Z" />
        <path d="M16 17c-2 3-2 6 0 9m9-6h1.5m-2.5 5c1.5 1 3 1 4 0" />
        <path d="M7 11l1-2 1 2 2 1-2 1-1 2-1-2-2-1Zm26 2l.7-1.4.7 1.4 1.4.7-1.4.7-.7 1.4-.7-1.4-1.4-.7Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 40 40" className="gh-icon gh-icon-d" aria-hidden="true">
      <path d="M8 31l13-13 4 4L12 35c-2.5 2-6-1.5-4-4Z" />
      <path d="M21 18l3-3 5 5-3 3" />
      <path d="M24 15c2-6 7-9 12-8 1 5-2 10-8 12" />
      <path d="M29 10l-2 4m6-2l-4 3" />
    </svg>
  )
}

function MobileIcon({ type }) {
  if (type === 'hair') {
    return (
      <svg viewBox="0 0 48 48" className="gh-icon gh-icon-m" aria-hidden="true">
        <path d="M27 7c-9 0-16 6-16 15 0 7 3 11 1 17m7-26c-4 3-6 8-5 14 1 5-1 9-3 13m15-33c6 2 10 7 10 13 0 3-1 5-2 7l3 5-4 1c0 4-3 7-7 7l-1 4" />
        <path d="M24 15c-2 4-1 9-2 14-1 4-3 7-6 10" />
      </svg>
    )
  }
  if (type === 'skin') {
    return (
      <svg viewBox="0 0 48 48" className="gh-icon gh-icon-m" aria-hidden="true">
        <path d="M24 37C16 30 16 18 24 10c8 8 8 20 0 27Z" />
        <path d="M24 37C13 36 8 28 8 18c8 1 14 7 16 19Z" />
        <path d="M24 37c11-1 16-9 16-19-8 1-14 7-16 19Z" />
        <path d="M12 37c4-1 8 0 12 0s8-1 12 0" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" className="gh-icon gh-icon-m" aria-hidden="true">
      <path d="M10 38l16-16 4 4-16 16c-3 2.5-6.5-1-4-4Z" />
      <path d="M25 22l4-4 6 6-4 4" />
      <path d="M29 18c2-8 7-11 13-10 1 6-2 11-10 13" />
      <path d="M35 12l-3 5m7-2l-4 3" />
    </svg>
  )
}

function DesktopFrame({ frame, px, py, active, reduced }) {
  const x = useTransform(px, (v) => v * frame.depth)
  const y = useTransform(py, (v) => v * frame.depth)
  const clipId = `gh-d-clip-${frame.key}`
  const gradId = `gh-d-gold-${frame.key}`

  return (
    <motion.div
      className={`gh-d-frame gh-d-${frame.key}${active ? ' is-active' : ''}`}
      style={{ x, y }}
      initial={reduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.0, delay: frame.delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gh-float" style={{ animationDelay: `${frame.delay * -4}s` }}>
        <svg viewBox={frame.viewBox} className="gh-frame-svg" role="img" aria-label={frame.alt}>
          <defs>
            <clipPath id={clipId}>
              <path d={frame.path} />
            </clipPath>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0d9a3" />
              <stop offset="45%" stopColor="#c9a25c" />
              <stop offset="75%" stopColor="#f6e6be" />
              <stop offset="100%" stopColor="#b58b47" />
            </linearGradient>
          </defs>
          <image
            href={imgSrc(frame.key)}
            x={frame.img.x}
            y={frame.img.y}
            width={frame.img.width}
            height={frame.img.height}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
          <path d={frame.path} fill="none" stroke={`url(#${gradId})`} strokeWidth="3.2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </motion.div>
  )
}

function MobileFrame({ frame, active, reduced }) {
  const clipId = `gh-m-clip-${frame.key}`
  const gradId = `gh-m-gold-${frame.key}`

  return (
    <motion.div
      className={`gh-m-frame gh-m-${frame.key}${active ? ' is-active' : ''}`}
      initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: frame.delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox={frame.viewBox} className="gh-frame-svg" role="img" aria-label={frame.alt}>
        <defs>
          <clipPath id={clipId}>
            <path d={frame.path} />
          </clipPath>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f1dab0" />
            <stop offset="45%" stopColor="#c9a15a" />
            <stop offset="80%" stopColor="#f5e4bc" />
            <stop offset="100%" stopColor="#b78e4a" />
          </linearGradient>
        </defs>
        <image
          href={imgSrc(frame.key)}
          x={frame.img.x}
          y={frame.img.y}
          width={frame.img.width}
          height={frame.img.height}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
        <path d={frame.path} fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      </svg>
    </motion.div>
  )
}

const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 55, damping: 18 })
  const py = useSpring(my, { stiffness: 55, damping: 18 })

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section className="gh-hero" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {/* Background sheer organza silk artwork */}
      <picture className="gh-bg" aria-hidden="true">
        <source media="(min-width: 1024px)" srcSet="/images/hero-silk-desktop.jpg" />
        <img src="/images/hero-silk-mobile.jpg" alt="" />
      </picture>
      <div className="gh-bg-tint" aria-hidden="true" />

      <div className="gh-inner">
        {/* Copy / Headline */}
        <motion.div
          className="gh-copy"
          initial={reduced ? false : 'hidden'}
          animate="show"
          transition={{ staggerChildren: 0.14 }}
        >
          <motion.div variants={rise} className="gh-ladies-pill">
            <span className="gh-ladies-dot" aria-hidden="true">✦</span>
            <span>Exclusive for Ladies</span>
            <span className="gh-ladies-dot" aria-hidden="true">✦</span>
          </motion.div>
          <h1 className="gh-title">
            <motion.span variants={rise} className="gh-title-top">Wear your</motion.span>
            <motion.em variants={rise} className="gh-title-glow">
              glow
              <svg className="gh-swash" viewBox="0 0 280 26" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="ghSwashGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c9a15a" stopOpacity="0.25" />
                    <stop offset="35%" stopColor="#d9b46c" stopOpacity="0.95" />
                    <stop offset="75%" stopColor="#c2954e" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#e5c886" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 14 C 72 4, 140 24, 212 14 C 242 10, 264 6, 276 3"
                  fill="none"
                  stroke="url(#ghSwashGrad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.em>
          </h1>
          <motion.p variants={rise} className="gh-sub">
            Bridal, party and everything that sparkles.
          </motion.p>
        </motion.div>

        {/* Desktop 3-frame editorial collage */}
        <div className="gh-stage-desktop">
          {desktopFrames.map((f) => (
            <DesktopFrame
              key={f.key}
              frame={f}
              px={px}
              py={py}
              active={active === f.key}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Mobile organic overlapping 3-frame collage */}
        <div className="gh-stage-mobile">
          {mobileFrames.map((f) => (
            <MobileFrame
              key={f.key}
              frame={f}
              active={active === f.key}
              reduced={reduced}
            />
          ))}
        </div>

        {/* Book an appointment CTA */}
        <motion.div
          className="gh-cta"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/contact" className="gh-cta-btn">
            <span>Book your appointment &amp; get 5% off</span>
            <svg viewBox="0 0 28 16" className="gh-arrow" aria-hidden="true">
              <path d="M1 8h24M19 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>

        {/* Hair | Skin | Makeup links */}
        <motion.nav
          className="gh-links"
          aria-label="Services"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          {services.map(({ key, label }) => (
            <Link
              key={key}
              to={`/${key}`}
              className="gh-link"
              onMouseEnter={() => setActive(key)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(key)}
              onBlur={() => setActive(null)}
            >
              <span className="gh-icon-wrap gh-only-d"><DesktopIcon type={key} /></span>
              <span className="gh-icon-wrap gh-only-m"><MobileIcon type={key} /></span>
              <span className="gh-link-label">{label}</span>
              <svg viewBox="0 0 10 14" className="gh-chev gh-only-d" aria-hidden="true">
                <path d="M2.5 2.5L7.5 7l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          ))}
        </motion.nav>
      </div>
    </section>
  )
}
