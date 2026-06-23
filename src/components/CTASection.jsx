import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { PhoneIcon, SparkleIcon } from './icons.jsx'

export default function CTASection() {
  const { t } = useLanguage()
  const data = t('cta')

  return (
    <section id="contact" className="section-pad bg-sand/40">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-gold-300/40 bg-gradient-to-br from-gold-50 via-white to-white px-8 py-16 text-center sm:px-16">
          <SparkleIcon className="mx-auto h-9 w-9 text-gold-500" />
          <h2 className="mt-5 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-ink/60">{data.subtitle}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#destinations" className="btn-gold">
              {data.primary}
            </a>
            <a href="#" className="btn-outline gap-2">
              <PhoneIcon className="h-4 w-4" />
              {data.secondary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
