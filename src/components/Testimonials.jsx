import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { ChevronLeft, ChevronRight, StarIcon } from './icons.jsx'

export default function Testimonials() {
  const { t, isRtl } = useLanguage()
  const data = t('testimonials')
  const items = data.items
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000)
    return () => clearInterval(id)
  }, [items.length])

  const next = () => setIndex((i) => (i + 1) % items.length)
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)

  return (
    <section id="testimonials" className="section-pad bg-white">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal className="text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
        </Reveal>

        <div className="relative mt-12 rounded-3xl border border-ink/5 bg-sand/40 p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isRtl ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRtl ? 24 : -24 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="flex justify-center gap-1 text-gold-500">
                {Array.from({ length: items[index].rating }).map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">“{items[index].quote}”</p>
              <p className="mt-6 text-base font-bold text-ink">{items[index].name}</p>
              <p className="text-sm text-ink/45">{items[index].role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2.5 text-ink shadow-md transition-colors hover:bg-ink hover:text-white sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2.5 text-ink shadow-md transition-colors hover:bg-ink hover:text-white sm:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold-600' : 'w-2 bg-ink/15'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
