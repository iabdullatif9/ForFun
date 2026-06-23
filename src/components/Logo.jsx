import { useLanguage } from '../context/LanguageContext.jsx'

export default function Logo({ tone = 'dark', className = '' }) {
  const { lang } = useLanguage()
  const color = tone === 'light' ? 'text-white' : 'text-ink'
  const subColor = tone === 'light' ? 'text-white/70' : 'text-ink/60'

  if (lang === 'ar') {
    return (
      <div className={`flex flex-col items-center leading-none font-arabic ${className}`}>
        <span className={`text-[28px] sm:text-[32px] font-bold tracking-tight ${color}`}>رحلة</span>
        <span className={`-mt-0.5 text-[10px] sm:text-[11px] font-medium tracking-[0.25em] ${subColor}`}>وكالة سفر</span>
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center leading-none font-latin ${className}`}>
      <span className={`text-[24px] sm:text-[28px] font-extrabold tracking-[0.18em] ${color}`}>RIHLA</span>
      <span className={`mt-1 text-[9px] sm:text-[10px] font-semibold tracking-[0.45em] ${subColor}`}>TRAVEL AGENCY</span>
    </div>
  )
}
