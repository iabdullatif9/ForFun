import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { CompassIcon, GlobeIcon, HeadsetIcon, LeafIcon, ShieldIcon, WalletIcon } from './icons.jsx'

const icons = [CompassIcon, GlobeIcon, WalletIcon, HeadsetIcon, ShieldIcon, LeafIcon]

export default function WhyChooseUs() {
  const { t } = useLanguage()
  const data = t('why')

  return (
    <section className="section-pad bg-sand/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
          <p className="mt-3 text-ink/60">{data.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => {
            const Ico = icons[i % icons.length]
            return (
              <Reveal key={item.title} delay={0.06 * i} className="group rounded-3xl border border-ink/5 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-50 text-gold-600 transition-colors group-hover:bg-ink group-hover:text-white">
                  <Ico className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
