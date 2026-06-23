import { useLanguage } from '../context/LanguageContext.jsx'

const brands = ['CONDÉ NAST TRAVELER', 'TRAVEL+LEISURE', 'LONELY PLANET', 'NATIONAL GEOGRAPHIC', 'AFAR', 'TIME OUT']

export default function TrustBar() {
  const { t } = useLanguage()
  const loop = [...brands, ...brands]

  return (
    <section className="border-y border-ink/5 bg-sand/40 py-8">
      <p className="container-px mx-auto max-w-7xl text-center text-xs font-bold uppercase tracking-widest2 text-ink/40">
        {t('trustedBy')}
      </p>
      <div className="relative mt-5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-16">
          {loop.map((b, i) => (
            <span key={`${b}-${i}`} className="whitespace-nowrap text-lg font-extrabold tracking-tight text-ink/25">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
