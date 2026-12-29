import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import './ReviewsSection.css'

const featuredReview = {
  name: 'Meghana & Karthik',
  occasion: 'Muhurtham & Reception Bridal',
  service: 'Bridal & Makeup',
  rating: 5,
  img: 'https://i.pinimg.com/736x/55/c8/49/55c849ea0be55f40b66b6f4624178ab4.jpg',
  quote:
    'I wanted to look like myself on my wedding morning — not overdone or heavy. Geethas Salon listened to every detail about my Kanjeevaram saree and temple jewellery, prepped my skin so calmly, and made the whole 5 AM getting-ready hour feel peaceful. Even after twelve hours of rituals and lights, my skin still looked fresh and natural in every photograph.',
}

const reviews = [
  {
    id: 'rev-1',
    name: 'Ananya R.',
    service: 'Bridal & Makeup',
    tag: 'Engagement Look',
    rating: 5,
    quote:
      'Soft, glowing skin and the most natural-looking lashes. Everyone asked who did my makeup because it looked effortless in daylight and in flash photos.',
  },
  {
    id: 'rev-2',
    name: 'Deepika S.',
    service: 'Hair',
    tag: 'Haircut & Global Colour',
    rating: 5,
    quote:
      'Finally a salon that checks your hair texture and skin tone before suggesting a shade. My layers still fall into place weeks later with barely any styling.',
  },
  {
    id: 'rev-3',
    name: 'Kavya N.',
    service: 'Skin',
    tag: 'Organic & Hydra Facial',
    rating: 5,
    quote:
      'No rushed steps or loud sales pitch — just genuinely calming care. My skin felt hydrated, bright, and comfortable for days afterwards.',
  },
  {
    id: 'rev-4',
    name: 'Shruti M.',
    service: 'Bridal & Makeup',
    tag: 'Reception & Saree Draping',
    rating: 5,
    quote:
      'From the saree pleating to the soft smoky eye, everything stayed intact through the entire reception. I felt completely taken care of.',
  },
  {
    id: 'rev-5',
    name: 'Priya V.',
    service: 'Hair',
    tag: 'Hair Spa & Frizz Care',
    rating: 5,
    quote:
      'The hair spa is my monthly reset. Clean scalp massage, warm steam, and honest advice on keeping frizz down without buying ten products.',
  },
  {
    id: 'rev-6',
    name: 'Nandini K.',
    service: 'Skin',
    tag: 'Hydra with Kansa',
    rating: 5,
    quote:
      'Booked a session three days before my sister’s wedding. My tired, dull skin looked rested and even-toned without any redness.',
  },
]

const categories = ['All', 'Bridal & Makeup', 'Hair', 'Skin']

const Stars = ({ count = 5 }) => (
  <div className="rvs-stars" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
    ))}
  </div>
)

export default function ReviewsSection() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All' ? reviews : reviews.filter((r) => r.service === filter)

  const fadeUp = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section className="rvs-section" aria-labelledby="rvs-heading">
      <div className="rvs-wrap">
        <motion.div className="rvs-head" {...fadeUp}>
          <div>
            <div className="rvs-eyebrow">
              <span className="rvs-eyebrow-line" aria-hidden="true" />
              <span>Client Reflections</span>
            </div>
            <h2 id="rvs-heading" className="rvs-heading">
              Words from <em>our chairs</em>
            </h2>
          </div>

          <div className="rvs-rating-pill">
            <span className="rvs-rating-num">5.0</span>
            <div>
              <Stars count={5} />
              <span className="rvs-rating-sub">Loved by brides &amp; regulars</span>
            </div>
          </div>
        </motion.div>

        {/* Featured Best Review Spotlight */}
        <motion.article className="rvs-spotlight" {...fadeUp}>
          <div className="rvs-spotlight-media">
            <div className="rvs-spotlight-frame">
              <img
                src={featuredReview.img}
                alt="Bridal makeup guest at Geethas Salon"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/images/makeup-1.png'
                }}
              />
            </div>
            <span className="rvs-spotlight-badge">Best Review</span>
          </div>

          <div className="rvs-spotlight-body">
            <div className="rvs-spotlight-top">
              <Stars count={featuredReview.rating} />
              <span className="rvs-service-pill">{featuredReview.occasion}</span>
            </div>

            <Quote size={26} className="rvs-quote-icon" aria-hidden="true" />
            <blockquote className="rvs-spotlight-quote">
              “{featuredReview.quote}”
            </blockquote>

            <div className="rvs-spotlight-author">
              <strong>{featuredReview.name}</strong>
              <span>{featuredReview.service}</span>
            </div>
          </div>
        </motion.article>

        {/* Filterable Reviews Grid */}
        <div className="rvs-filter-row">
          <div className="rvs-filters" role="group" aria-label="Filter reviews by service">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rvs-pill ${filter === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="rvs-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="rvs-card"
              >
                <div className="rvs-card-top">
                  <Stars count={item.rating} />
                  <span className="rvs-card-tag">{item.tag}</span>
                </div>
                <p className="rvs-card-quote">“{item.quote}”</p>
                <div className="rvs-card-foot">
                  <strong>{item.name}</strong>
                  <span>{item.service}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

