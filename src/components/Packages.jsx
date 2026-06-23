import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { CheckIcon, StarIcon } from './icons.jsx'

const images = [
  'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=900&auto=format&fit=crop',
]

export default function Packages() {
  const { t } = useLanguage()
  const data = t('packages')

  return (
    <section id="packages" className="section-pad bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
          <p className="mt-3 text-ink/60">{data.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {data.items.map((pkg, i) => (
            <Reveal key={pkg.name} delay={0.07 * i} className="group flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm transition-shadow hover:shadow-2xl sm:flex-row">
              <div className="relative h-56 w-full overflow-hidden sm:h-auto sm:w-2/5">
                <img src={images[i]} alt={pkg.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${pkg.gradient} opacity-30 mix-blend-multiply`} />
                <span className="absolute top-3 left-3 rtl:left-auto rtl:right-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-ink">{pkg.tag}</span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-gold-600">{pkg.location}</p>
                <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-ink">{pkg.name}</h3>

                <div className="mt-2 flex items-center gap-3 text-xs text-ink/50">
                  <span>{pkg.duration}</span>
                  <span className="flex items-center gap-1">
                    <StarIcon className="h-3.5 w-3.5 text-gold-600" /> <span dir="ltr">{pkg.rating} ({pkg.reviews})</span>
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-2 gap-y-1.5 gap-x-2">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-1.5 text-xs text-ink/60">
                      <CheckIcon className="h-3.5 w-3.5 flex-shrink-0 text-teal-500" /> {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between pt-5">
                  <div>
                    <span className="text-sm text-ink/35 line-through">${pkg.oldPrice}</span>
                    <p className="text-xl font-extrabold text-ink">
                      ${pkg.price} <span className="text-xs font-medium text-ink/40">{data.perPerson}</span>
                    </p>
                  </div>
                  <button className="btn-outline px-5 py-2.5 text-xs">{data.bookButton}</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
