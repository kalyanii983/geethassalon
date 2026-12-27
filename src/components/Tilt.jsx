import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
export default function Tilt({ children, className }) {
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0))
  const reduced = useReducedMotion()
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -14)
  }
  return <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.div>
}
