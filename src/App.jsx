import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Hair from './pages/Hair'
import Skin from './pages/Skin'
import Makeup from './pages/Makeup'
import Service from './pages/Service'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
gsap.registerPlugin(ScrollTrigger)

const meta = { '/': 'Luxury hair, skin and makeup', '/about': 'About us', '/hair': 'Hair services', '/skin': 'Skin services', '/makeup': 'Bridal and party makeup', '/gallery': 'Gallery', '/contact': 'Book an appointment' }

export default function App() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), reduced ? 0 : 1800); return () => clearTimeout(t) }, [reduced])
  useEffect(() => {
    document.title = `${meta[pathname] || 'Page not found'} | Geethas Salon`
    document.querySelector('meta[name="description"]').content = `${meta[pathname] || 'Page'} at Geethas Salon. Call or WhatsApp to enquire.`
  }, [pathname])
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis()
    const tick = (t) => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [reduced])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div key="loader" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-50 grid place-items-center bg-blush text-wine">
            <motion.p initial={{ opacity: 0, letterSpacing: '0.4em' }} animate={{ opacity: 1, letterSpacing: '0.02em' }} transition={{ duration: 1.4 }} className="font-display text-4xl md:text-7xl">Geethas Salon</motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      {!loading && (
        <Layout>
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
            <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Routes location={{ pathname }}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/hair" element={<Hair />} />
                <Route path="/skin" element={<Skin />} />
                <Route path="/makeup" element={<Makeup />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </motion.main>
          </AnimatePresence>
        </Layout>
      )}
    </MotionConfig>
  )
}
