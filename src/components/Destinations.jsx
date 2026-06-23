import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { ChevronRight, ChevronLeft, MapPinIcon, StarIcon } from './icons.jsx'

const images = [
  'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=900&auto=format&fit=crop',
]

export default function Destinations() {
  const { t, isRtl } = useLanguage()
  const data = t('destinations')
  const filters = data.filters
  const [active, setActive] = useState(filters[0])

  const items = data.items.filter((it) => active === filters[0] || it.region === active)
  const Chevron = isRtl ? ChevronLeft : ChevronRight

  return (
    <section id="destinations" className="section-pad bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
            <p className="mt-3 max-w-xl text-ink/60">{data.subtitle}</p>
          </div>
          <a href="#packages" className="hidden items-center gap-1 text-sm font-bold text-gold-600 sm:flex">
            {data.cta} <Chevron className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                active === f ? 'bg-ink text-white' : 'bg-sand text-ink/60 hover:bg-gold-100'
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d, idx) => {
            const imgIdx = data.items.indexOf(d)
            return (
              <Reveal key={d.name} delay={0.05 * idx} className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={images[imgIdx]}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${d.gradient} opacity-40 mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ink">
                    <StarIcon className="h-3.5 w-3.5 text-gold-600" /> {d.rating}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="flex items-center gap-1 text-xs font-semibold text-white/80">
                      <MapPinIcon className="h-3.5 w-3.5" /> {d.country}
                    </p>
                    <p className="mt-1 text-xl font-extrabold">{d.name}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <p className="text-sm text-ink/50">{d.nights} {isRtl ? 'ليالٍ' : 'nights'}</p>
                  <p className="text-sm font-bold text-ink">
                    ${d.price} <span className="font-medium text-ink/40">{isRtl ? '' : 'from'}</span>
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
