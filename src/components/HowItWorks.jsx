import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'

export default function HowItWorks() {
  const { t } = useLanguage()
  const data = t('how')

  return (
    <section id="how-it-works" className="section-pad bg-sand/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-7 hidden h-px w-full bg-ink/10 lg:block" />
          {data.steps.map((step, i) => (
            <Reveal key={step.title} delay={0.08 * i} className="relative text-center">
              <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink text-lg font-extrabold text-white">
                {i + 1}
              </div>
              <h3 className="mt-5 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
