import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Calendar, Clock, MessageCircle, Phone, Sparkles } from 'lucide-react'
import { PHONE, TEL, wa } from '../data/site'
import './Contact.css'

const today = () => {
  const d = new Date()
  return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
}

const serviceShortcuts = [
  { label: 'Hair Studio', note: 'Cuts, colour & spa', to: '/hair' },
  { label: 'Skin Sanctuary', note: 'Facials & rejuvenation', to: '/skin' },
  { label: 'Bridal & Makeup', note: 'Muhurtham to reception', to: '/makeup' },
]

export default function Contact() {
  const reduced = useReducedMotion()
  const [errors, setErrors] = useState({})
  const [link, setLink] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const err = {}
    if (d.name.trim().length < 2) err.name = 'Enter your name.'
    if (!/^(\+?91)?[6-9]\d{9}$/.test(d.phone.replace(/[\s-]/g, ''))) {
      err.phone = 'Enter a 10-digit mobile number.'
    }
    if (!d.service) err.service = 'Choose a service.'
    if (!d.date || d.date < today()) err.date = 'Choose today or a later date.'
    setErrors(err)
    if (Object.keys(err).length) return setLink('')
    const url = wa(
      `Hello Geethas Salon,\nName: ${d.name.trim()}\nPhone: ${d.phone}\nService: ${d.service}\nPreferred date: ${d.date}\nOffer: Website booking (5% additional discount)\nNotes: ${d.notes || '-'}`
    )
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }

  const field = (name, label, el) => (
    <label className="ct-field-wrap">
      <span className="ct-field-label">{label}</span>
      {el}
      {errors[name] && (
        <span role="alert" className="ct-error">
          {errors[name]}
        </span>
      )}
    </label>
  )

  return (
    <div className="ct-page">
      {/* Header */}
      <section className="ct-hero" aria-labelledby="ct-title">
        <div className="ct-hero-glow" aria-hidden="true" />
        <div className="ct-wrap">
          <motion.div
            className="ct-head"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ct-eyebrow">
              <span className="ct-eyebrow-line" aria-hidden="true" />
              <span>Salon Concierge</span>
            </div>
            <h1 id="ct-title" className="ct-title">
              Reserve your <em>moment</em>
            </h1>
            <p className="ct-lead">
              Call us directly, message our team on WhatsApp, or share your preferred date below — we
              will confirm your slot calmly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Concierge Grid */}
      <section className="ct-main" aria-label="Contact details and booking form">
        <div className="ct-wrap ct-grid">
          {/* Left Concierge Column */}
          <motion.div
            className="ct-concierge"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ct-info-card">
              <div className="ct-info-top">
                <span className="ct-card-eyebrow">Direct Line</span>
                <a href={TEL} className="ct-phone">
                  <Phone size={22} aria-hidden="true" />
                  <span>{PHONE}</span>
                </a>
                <p className="ct-info-note">
                  Speak with our desk for same-week hair &amp; skin appointments or bridal date
                  availability.
                </p>
                <a
                  href={wa()}
                  target="_blank"
                  rel="noreferrer"
                  className="ct-btn ct-btn-wa"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="ct-details">
                <div className="ct-detail-row">
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <strong>Salon Hours</strong>
                    <p>Open Tuesday – Sunday · Calm, unhurried appointments</p>
                  </div>
                </div>
                <div className="ct-detail-row">
                  <Calendar size={18} aria-hidden="true" />
                  <div>
                    <strong>Bridal &amp; Event Trials</strong>
                    <p>Early morning muhurtham &amp; reception slots available by prior booking</p>
                  </div>
                </div>
                <div className="ct-detail-row">
                  <Sparkles size={18} aria-hidden="true" />
                  <div>
                    <strong>Tailored Consultations</strong>
                    <p>Hair, skin &amp; makeup planned together around your comfort</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="ct-portrait-card">
              <div className="ct-portrait-frame">
                <img
                  src="https://i.pinimg.com/736x/55/c8/49/55c849ea0be55f40b66b6f4624178ab4.jpg"
                  alt="Bridal beauty artistry at Geethas Salon"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/images/makeup-1.png'
                  }}
                />
              </div>
              <div className="ct-portrait-copy">
                <span className="ct-card-eyebrow">Geethas Atelier</span>
                <p>Unhurried care for hair, skin and bridal moments.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Booking Form */}
          <motion.div
            className="ct-form-col"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <form
              onSubmit={submit}
              noValidate
              onChange={() => setLink('')}
              className="ct-form-card"
            >
              <div className="ct-form-head">
                <div className="ct-offer-banner">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Book your appointment here and get additional 5% discount</span>
                </div>
                <span className="ct-card-eyebrow">Appointment Enquiry</span>
                <h2>Request a preferred slot</h2>
                <p>Your details open directly in WhatsApp — no waiting on hold.</p>
              </div>

              <div className="ct-form-fields">
                {field(
                  'name',
                  'Your name',
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="e.g. Ananya Rao"
                    className="ct-input"
                  />
                )}
                {field(
                  'phone',
                  'Mobile number',
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    className="ct-input"
                  />
                )}
                <div className="ct-two-col">
                  {field(
                    'service',
                    'Service',
                    <select name="service" defaultValue="" className="ct-input">
                      <option value="" disabled>
                        Choose one
                      </option>
                      {['Hair', 'Skin', 'Makeup', 'Bridal makeup'].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  )}
                  {field(
                    'date',
                    'Preferred date',
                    <input name="date" type="date" min={today()} className="ct-input" />
                  )}
                </div>
                {field(
                  'notes',
                  'Notes (optional)',
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Share your occasion, timing or hair/skin preferences..."
                    className="ct-input ct-textarea"
                  />
                )}
              </div>

              <button type="submit" className="ct-btn ct-btn-submit">
                <span>Continue to WhatsApp</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>

              {link && (
                <p role="status" className="ct-status">
                  Press send in WhatsApp to deliver your enquiry.{' '}
                  <a href={link} target="_blank" rel="noreferrer">
                    Open WhatsApp
                  </a>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Explore Services Strip */}
      <section className="ct-shortcuts-sec" aria-label="Explore our services">
        <div className="ct-wrap">
          <div className="ct-shortcuts">
            {serviceShortcuts.map((item) => (
              <Link key={item.to} to={item.to} className="ct-shortcut-card">
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.note}</p>
                </div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
