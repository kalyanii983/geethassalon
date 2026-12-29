import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { services, wa } from '../data/site'
import ReviewsSection from '../components/ReviewsSection'
import './About.css'

const philosophy = [
  {
    num: '01',
    title: 'Listen first',
    text: 'Every appointment starts with understanding your hair, skin, comfort and the occasion you are dressing for.',
  },
  {
    num: '02',
    title: 'Suggest honestly',
    text: 'Clear, thoughtful recommendations matched to your texture, tone and daily routine — never pressured.',
  },
  {
    num: '03',
    title: 'Enhance naturally',
    text: 'Refined hair, skin and makeup finishes designed to highlight what is already there instead of covering it.',
  },
]

const visitSteps = [
  {
    num: '01',
    title: 'A calm conversation',
    text: 'We begin by talking about your hair, your skin, what you have in mind and the timing of your occasion.',
  },
  {
    num: '02',
    title: 'A tailored plan',
    text: 'Together we shape a realistic look and service flow suited to you — whether it is a trim or a bridal morning.',
  },
  {
    num: '03',
    title: 'Unhurried care',
    text: 'Sit back, relax and enjoy calm, attentive work while every detail comes together effortlessly.',
  },
  {
    num: '04',
    title: 'Simple home care',
    text: 'Leave feeling brighter, with practical tips so your hair and skin stay fresh long after your visit.',
  },
]

const craftCards = [
  { key: 'hair', src: '/images/hair-1.png', alt: 'Hair styling at Geethas Salon', pos: 'center 18%' },
  { key: 'skin', src: '/images/skin-1.png', alt: 'Skin care at Geethas Salon', pos: 'center 22%' },
  { key: 'makeup', src: '/images/makeup-1.png', alt: 'Bridal makeup at Geethas Salon', pos: 'center 24%' },
]

const VISIT_INSET_IMG = 'https://i.pinimg.com/736x/a2/63/5c/a2635c796e92ffc79925f3f90d089580.jpg'

export default function About() {
  const reduced = useReducedMotion()

  const fadeUp = reduced
    ? {}
    : {
      initial: { opacity: 0, y: 22 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 'some' },
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    }

  return (
    <div className="ab-page">
      {/* 1. Editorial Hero */}
      <section className="ab-hero" aria-labelledby="ab-hero-title">
        <div className="ab-hero-glow" aria-hidden="true" />
        <div className="ab-wrap ab-hero-grid">
          <motion.div
            className="ab-hero-copy"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ab-eyebrow">
              <span className="ab-eyebrow-line" aria-hidden="true" />
              <span>About Geethas Salon</span>
            </div>
            <h1 id="ab-hero-title" className="ab-hero-title">
              Beauty that <em>feels like you</em>
            </h1>
            <p className="ab-hero-lead">
              Geethas Salon brings hair, skin and makeup together, so your whole look can be planned calmly in one place — unhurried, honest and made around you.
            </p>
            <div className="ab-hero-actions">
              <Link to="/contact" className="ab-btn">
                <span>Plan your visit</span>
                <svg viewBox="0 0 24 14" aria-hidden="true">
                  <path d="M1 7h20M15 1.5L21 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/hair" className="ab-link">Explore services</Link>
            </div>
          </motion.div>

          <motion.div
            className="ab-hero-media"
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ab-collage">
              <div className="ab-offset-frame" aria-hidden="true" />
              <div className="ab-arch-primary">
                <img src="/images/makeup-1.png" alt="Bridal beauty artistry at Geethas Salon" />
              </div>
              <div className="ab-arch-secondary">
                <img src="/images/skin-1.png" alt="Luminous glowing skin care at Geethas Salon" />
              </div>
              <div className="ab-seal">
                <svg viewBox="0 0 16 16" className="ab-star" aria-hidden="true">
                  <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
                </svg>
                <span>Hair · Skin · Makeup</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Philosophy Quote & 3 Pillars */}
      <section className="ab-philosophy" aria-labelledby="ab-phil-title">
        <div className="ab-wrap">
          <motion.div className="ab-phil-head" {...fadeUp}>
            <div className="ab-eyebrow ab-eyebrow-center">
              <span className="ab-rule" aria-hidden="true" />
              <span>Our philosophy</span>
              <span className="ab-rule" aria-hidden="true" />
            </div>
            <h2 id="ab-phil-title" className="ab-quote-big">
              “Listen first. Suggest honestly. Enhance what is already there instead of covering it.”
            </h2>
          </motion.div>

          <div className="ab-pillars">
            {philosophy.map((p) => (
              <motion.article key={p.num} className="ab-pillar" {...fadeUp}>
                <span className="ab-pillar-num">{p.num}</span>
                <h3 className="ab-pillar-title">{p.title}</h3>
                <p className="ab-pillar-text">{p.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Three Crafts Under One Roof */}
      <section className="ab-craft" aria-labelledby="ab-craft-title">
        <div className="ab-wrap">
          <motion.div className="ab-center-head" {...fadeUp}>
            <div className="ab-eyebrow ab-eyebrow-center">
              <span className="ab-rule" aria-hidden="true" />
              <span>Under one roof</span>
              <span className="ab-rule" aria-hidden="true" />
            </div>
            <h2 id="ab-craft-title" className="ab-heading">
              Everything your <em>look</em> needs
            </h2>
            <p className="ab-sub">
              Coordinated care across hair, skin and bridal artistry for effortless harmony.
            </p>
          </motion.div>

          <div className="ab-craft-grid">
            {craftCards.map((c, idx) => {
              const s = services[c.key]
              return (
                <motion.article key={c.key} className="ab-craft-card" {...fadeUp}>
                  <Link to={`/${c.key}`} className="ab-craft-img-wrap">
                    <img src={c.src} alt={c.alt} style={{ objectPosition: c.pos }} loading="lazy" />
                    <span className="ab-craft-badge">0{idx + 1}</span>
                  </Link>
                  <div className="ab-craft-body">
                    <h3 className="ab-craft-title">{s.title}</h3>
                    <p className="ab-craft-line">{s.line}</p>
                    <Link to={`/${c.key}`} className="ab-craft-cta">
                      Explore {s.title} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Your Visit — 4-Step Editorial Journey */}
      <section className="ab-visit" aria-labelledby="ab-visit-title">
        <div className="ab-wrap ab-visit-grid">
          <motion.div className="ab-visit-media" {...fadeUp}>
            <div className="ab-visit-collage">
              <div className="ab-visit-main">
                <img src="/images/hair-1.png" alt="Glossy styled waves at Geethas Salon" loading="lazy" />
              </div>
              <div className="ab-visit-inset">
                <img
                  src={VISIT_INSET_IMG}
                  alt="Engagement makeup portrait"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/images/makeup-1.png'
                  }}
                />
              </div>
            </div>
          </motion.div>

          <motion.div className="ab-visit-copy" {...fadeUp}>
            <div className="ab-eyebrow">
              <span className="ab-eyebrow-line" aria-hidden="true" />
              <span>Your experience</span>
            </div>
            <h2 id="ab-visit-title" className="ab-heading">
              Your <em>visit</em>
            </h2>
            <p className="ab-sub ab-sub-left">
              We begin with a conversation about your hair, your skin and the occasion. Then you relax while the work happens, and leave knowing how to care for it at home.
            </p>

            <ol className="ab-steps">
              {visitSteps.map((step) => (
                <li key={step.num} className="ab-step">
                  <span className="ab-step-num">{step.num}</span>
                  <div>
                    <h3 className="ab-step-title">{step.title}</h3>
                    <p className="ab-step-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* 5. Closing Invitation Card */}
      <section className="ab-invite" aria-labelledby="ab-invite-title">
        <div className="ab-wrap">
          <motion.div className="ab-invite-card" {...fadeUp}>
            <svg viewBox="0 0 16 16" className="ab-invite-star" aria-hidden="true">
              <path d="M8 0c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z" />
            </svg>
            <h2 id="ab-invite-title" className="ab-invite-title">
              Ready to sit back and <em>glow?</em>
            </h2>
            <p className="ab-invite-text">
              Share what you have in mind and we will help plan a calm, unhurried appointment.
            </p>
            <div className="ab-invite-actions">
              <Link to="/contact" className="ab-btn">
                <span>Book an appointment</span>
                <svg viewBox="0 0 24 14" aria-hidden="true">
                  <path d="M1 7h20M15 1.5L21 7l-6 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a
                href={wa('Hello Geethas Salon, I would like to plan my visit.')}
                target="_blank"
                rel="noreferrer"
                className="ab-link"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <ReviewsSection />
    </div>
  )
}
