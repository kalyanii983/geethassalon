import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Letters, Photo, Marquee } from '../components/Motion'
import { img, services, wa } from '../data/site'

const layout = { hair: ['bg-lilac', 'arch', ''], skin: ['bg-peach', 'blob', 'md:order-first'], makeup: ['bg-blush', 'rounded-tl-[12rem] overflow-hidden', ''] }

export default function Service({ type }) {
  const s = services[type]
  const [tone, shape, order] = layout[type]
  const [open, setOpen] = useState(0)
  return (
    <>
      <section className={`${tone} py-20`}>
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div><Letters text={s.title} /><p className="mt-6 max-w-md text-2xl">{s.line}</p></div>
          <Photo src={img(`${type}-1`)} alt={`${s.title} artwork`} className={`${shape} ${order} h-[30rem]`} />
        </div>
      </section>
      <section className="wrap grid gap-12 py-24 md:grid-cols-5">
        <div className="md:col-span-3">
          {s.items.map(([name, text], i) => (
            <div key={name} className="border-b border-wine/30">
              <button onClick={() => setOpen(i)} aria-expanded={open === i} className="flex w-full cursor-pointer items-center justify-between py-6 text-left"><h3>{name}</h3><Plus className={open === i ? 'rotate-45 text-rose transition' : 'transition'} /></button>
              <AnimatePresence initial={false}>
                {open === i && <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden"><p className="max-w-lg pb-4 text-lg">{text}</p><a href={wa(`Hello Geethas Salon, I would like to ask about ${name}.`)} target="_blank" rel="noreferrer" className="mb-6 inline-block text-rose underline">Ask about this on WhatsApp</a></motion.div>}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <div className="arch h-96 md:col-span-2"><img src={img(`${type}-${(open % 3) + 1}`)} alt="" className="h-full w-full object-cover" /></div>
      </section>
      {type === 'makeup' && (
        <section className="wrap pb-24"><h2 className="mb-10">Glamour portfolio</h2><div className="grid gap-6 md:grid-cols-3">{[1, 2, 3].map((n) => <Photo key={n} src={img(`makeup-${n}`)} alt={`Portfolio placeholder ${n}`} className={`arch h-96 ${n === 2 ? 'md:mt-20' : ''}`} />)}</div></section>
      )}
      <Marquee words={s.items.map((i) => i[0])} />
    </>
  )
}
