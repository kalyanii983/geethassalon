import { useRef } from 'react'
import { motion, useMotionValue, useInView, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function Letters({ text, className = '' }) {
  let i = 0
  return (
    <h1 className={className} aria-label={text}>
      {text.split(' ').map((w, k) => (
        <span key={k} aria-hidden="true"><span className="inline-block whitespace-nowrap">
          {[...w].map((c) => <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: '0.6em' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i++ * 0.035 }}>{c}</motion.span>)}
        </span>{' '}</span>
      ))}
    </h1>
  )
}

export function Photo({ src, alt, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const seen = useInView(ref, { once: true })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-7%', '7%'])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className="h-full w-full" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: seen ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }} transition={{ duration: 1 }}>
        <motion.img src={src} alt={alt} loading="lazy" style={{ y, scale: 1.16 }} className="h-full w-full object-cover" />
      </motion.div>
    </div>
  )
}

export function Magnetic({ to, children }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0))
  const reduced = useReducedMotion()
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  return <motion.span className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}><Link to={to} className="btn">{children}</Link></motion.span>
}

export const Marquee = ({ words }) => (
  <div className="overflow-hidden bg-gold py-4" aria-hidden="true">
    <div className="marquee font-display text-3xl italic">
      {[0, 1].map((n) => <div key={n} className="flex">{[...words, ...words].map((w, i) => <span key={i} className="px-8">{w}</span>)}</div>)}
    </div>
  </div>
)
