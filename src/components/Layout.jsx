import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useMotionValue, useMotionTemplate, useReducedMotion } from 'framer-motion'
import { Menu, X, MessageCircle, Phone, ArrowRight } from 'lucide-react'
import { nav, wa, TEL, PHONE } from '../data/site'
import './Footer.css'

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  const x = useMotionValue(-500), y = useMotionValue(-500)
  const glow = useMotionTemplate`radial-gradient(220px at ${x}px ${y}px, #ff8fbd33, transparent)`
  useEffect(() => {
    const move = (e) => { if (e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY) } }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  const links = (cls) => nav.map(([to, label]) => (
    <NavLink key={to} to={to} className={({ isActive }) => `${cls} ${isActive ? 'text-rose underline underline-offset-8' : ''}`}>{label}</NavLink>
  ))
  return (
    <>
      {!reduced && <motion.div aria-hidden="true" style={{ background: glow }} className="pointer-events-none fixed inset-0 z-30" />}
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-rose" />
      <header className="sticky top-0 z-40 bg-ivory/95">
        <div className="wrap flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3 font-display text-2xl">
            <img src="/images/logo.jpeg" alt="Geethas Salon logo" className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/60 shadow-sm" />
            <span className="leading-none">
              <span className="block">Geethas Salon</span>
              <span className="mt-1 block font-sans text-[11px] font-semibold tracking-[0.22em] text-rose uppercase">Exclusive for Ladies</span>
            </span>
          </Link>
          <nav className="hidden gap-7 lg:flex" aria-label="Main">{links('hover:text-rose')}</nav>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav aria-label="Mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
              <div className="wrap flex flex-col gap-3 pb-6 font-display text-3xl">{links('')}</div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      {children}
      <footer className="gf-footer">
        <div className="gf-glow" aria-hidden="true" />
        <div className="gf-wrap">
          <div className="gf-hero-row">
            <div>
              <div className="gf-eyebrow">
                <span className="gf-eyebrow-line" aria-hidden="true" />
                <span>Reserve your visit</span>
              </div>
              <h2 className="gf-heading">
                Your chair is <em>waiting.</em>
              </h2>
              <p className="gf-sub">
                Hair, skin and bridal artistry crafted calmly around you. Book your appointment here and get an additional 5% discount.
              </p>
            </div>
            <div className="gf-actions">
              <Link to="/contact" className="gf-btn-primary">
                <span>Book an appointment</span>
                <ArrowRight size={17} />
              </Link>
              <a href={TEL} className="gf-btn-gold">
                <Phone size={17} />
                <span>{PHONE}</span>
              </a>
            </div>
          </div>

          <div className="gf-bottom-grid">
            <div>
              <Link to="/" className="gf-brand">
                <img src="/images/logo.jpeg" alt="Geethas Salon logo" className="gf-brand-logo" />
                <span>
                  Geethas Salon
                  <span className="gf-brand-line" aria-hidden="true" />
                </span>
              </Link>
              <p className="gf-tagline">
                A place to sit back, say what you have in mind and leave feeling like yourself, only brighter.
              </p>
            </div>

            <div>
              <span className="gf-nav-label">Explore</span>
              <nav className="gf-nav" aria-label="Footer">
                {nav.map(([to, label]) => (
                  <NavLink key={to} to={to}>{label}</NavLink>
                ))}
              </nav>
            </div>

            <div>
              <span className="gf-nav-label">Get in touch</span>
              <div className="gf-contact-list">
                <a href={TEL}>{PHONE}</a>
                <a href={wa()} target="_blank" rel="noreferrer">Chat on WhatsApp →</a>
              </div>
            </div>
          </div>

          <div className="gf-meta">
            <span>© {new Date().getFullYear()} Geethas Salon. All rights reserved.</span>
            <span>Exclusive for Ladies · Hair · Skin · Makeup</span>
          </div>
        </div>
      </footer>
      <a href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed right-5 bottom-5 z-40 rounded-full border-2 border-white bg-[#1faf4b] p-3.5 text-white shadow-lg transition hover:scale-105"><MessageCircle size={24} /></a>
    </>
  )
}
