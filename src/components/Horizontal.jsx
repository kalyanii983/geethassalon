import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import Tilt from './Tilt'
import { services } from '../data/site'

const signatureImages = {
  'Haircuts and styling': 'https://i.pinimg.com/736x/11/2a/04/112a04b9b50ad35237acf69676d55d1b.jpg',
  'Hair colouring': 'https://i.pinimg.com/736x/97/68/5a/97685a8ce1bf46c5894c07d73fece35d.jpg',
  'Organic facials': 'https://i.pinimg.com/736x/40/b5/0a/40b50af5dfe3619073f53ff501ad1390.jpg',
  'Hydra facial (Hydra with Kansa)': 'https://i.pinimg.com/736x/e4/b1/b6/e4b1b6015f74770a4be9dd2c63793f3d.jpg',
  Facials: 'https://i.pinimg.com/736x/40/b5/0a/40b50af5dfe3619073f53ff501ad1390.jpg',
  'Skincare treatments': 'https://i.pinimg.com/736x/d3/8d/67/d38d6710f6c0b5f98fe006f8ccd5f090.jpg',
  'Bridal makeup': 'https://i.pinimg.com/736x/cc/97/16/cc971684146313efe28c55d64b473f67.jpg',
  'Engagement makeup': 'https://i.pinimg.com/736x/a2/63/5c/a2635c796e92ffc79925f3f90d089580.jpg',
}

export default function Horizontal() {
  const root = useRef(null), track = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(track.current.parentElement, { overflow: 'hidden' })
      const distance = () => track.current.scrollWidth - window.innerWidth
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 1,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])

  const cards = Object.entries(services).flatMap(([key, s]) =>
    s.items.slice(0, 2).map(([name, text]) => ({
      key,
      category: s.title,
      name,
      text,
      src: signatureImages[name] || `/images/${key}-1.png`,
      fallback: `/images/${key}-1.png`,
    })),
  )

  return (
    <section
      ref={root}
      className="relative overflow-hidden border-t border-[#c9a15a]/30 bg-gradient-to-b from-[#fcede5] via-[#fff7f1] to-[#fbeee7] py-16 md:py-20"
      aria-labelledby="sig-heading"
    >
      <div className="wrap mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-3 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#9c763d]">
            <span className="inline-block h-px w-8 bg-[#c9a15a]" aria-hidden="true" />
            <span>Curated menu</span>
          </div>
          <h2
            id="sig-heading"
            className="text-[#3b150e]"
            style={{ fontFamily: "'Playfair Display', 'Bodoni Moda', Georgia, serif", fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)', fontWeight: 400 }}
          >
            Signature <em className="italic font-medium text-[#d95a48]">services</em>
          </h2>
        </div>
        <p className="max-w-sm text-base text-[#6c463b]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.2rem', fontStyle: 'italic' }}>
          Scroll sideways to explore our most-loved hair, skin and bridal rituals.
        </p>
      </div>

      <div className="overflow-x-auto pb-4">
        <div ref={track} className="flex w-max items-stretch gap-7 px-6 md:gap-9 md:px-10">
          {cards.map(({ key, category, name, text, src, fallback }, i) => (
            <Tilt key={name} className="w-[18.5rem] sm:w-[21rem] md:w-[23rem]">
              <Link
                to={`/${key}`}
                className="group flex h-full flex-col rounded-t-full rounded-b-2xl border border-[#c9a15a]/45 bg-[#fffdfb] p-3 pb-6 shadow-[0_20px_42px_-24px_rgba(59,21,14,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a15a]/85"
              >
                <div className="arch relative h-[21rem] overflow-hidden border border-[#c9a15a]/40 bg-[#f9e6dd] md:h-[23rem]">
                  <img
                    src={src}
                    alt={`${name} at Geethas Salon`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = fallback
                    }}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3.5 right-3.5 rounded-full border border-[#c9a15a]/60 bg-[#fffaf5]/90 px-3 py-1 text-xs font-medium tracking-[0.08em] uppercase text-[#3b150e] backdrop-blur-sm"
                  >
                    {category}
                  </span>
                </div>

                <div className="mt-5 flex flex-1 flex-col px-2.5 text-center">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#c9a15a]">
                    0{i + 1}
                  </span>
                  <h3
                    className="mt-1 text-2xl font-medium text-[#3b150e] transition-colors group-hover:text-[#d95a48]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6c463b]">
                    {text}
                  </p>
                  <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#9c763d] transition-colors group-hover:text-[#d95a48]">
                    Explore <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
