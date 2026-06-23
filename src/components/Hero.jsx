import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'
import { CalendarIcon, MapPinIcon, PlaneIcon, SearchIcon, StarIcon, UsersIcon } from './icons.jsx'

export default function Hero() {
  const { t, isRtl } = useLanguage()
  const [tab, setTab] = useState('tours')
  const stats = t('hero.stats')

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-32 sm:pt-40">
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-gold-100 opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 left-[-10%] h-96 w-96 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="container-px relative mx-auto grid max-w-7xl items-center gap-16 pb-16 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow inline-flex items-center gap-2 rounded-full bg-gold-50 px-4 py-2"
          >
            {t('hero.eyebrow')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-latin text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[3.6rem]"
          >
            {t('hero.titleLine1')}
            <br />
            <span className="text-gold-600">{t('hero.titleLine2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink/60"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p dir="ltr" className="text-2xl font-extrabold text-ink sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink/45">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2.5rem] border border-ink/5 bg-gradient-to-br from-gold-500 via-gold-600 to-teal-600 shadow-2xl shadow-gold-500/20">
            <img
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=900&auto=format&fit=crop"
              alt="Marrakech rooftop at golden hour"
              className="h-full w-full object-cover mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -left-8 top-10 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-50 text-gold-600">
              <StarIcon className="h-5 w-5" />
            </div>
            <div>
              <p dir="ltr" className="text-sm font-bold text-ink">4.9 / 5.0</p>
              <p className="text-xs text-ink/50">2,300+ reviews</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="absolute -right-8 bottom-12 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-500/10 text-teal-500">
              <PlaneIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Marrakech</p>
              <p className="text-xs text-ink/50">Trip confirmed ✓</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="container-px relative mx-auto max-w-7xl pb-20"
      >
        <div className="rounded-3xl border border-ink/10 bg-white p-3 shadow-2xl shadow-ink/10 sm:p-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(t('hero.tabs')).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  tab === key ? 'bg-ink text-white' : 'text-ink/60 hover:bg-sand'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 rounded-2xl bg-sand p-4 sm:grid-cols-4">
            <Field icon={<MapPinIcon className="h-5 w-5" />} label={t('hero.form.destination')} value={t('hero.form.destinationPlaceholder')} />
            <Field icon={<CalendarIcon className="h-5 w-5" />} label={t('hero.form.checkIn')} value={isRtl ? '2026 يوليو 12' : '12 Jul 2026'} />
            <Field icon={<CalendarIcon className="h-5 w-5" />} label={t('hero.form.checkOut')} value={isRtl ? '2026 يوليو 19' : '19 Jul 2026'} />
            <Field icon={<UsersIcon className="h-5 w-5" />} label={t('hero.form.travelers')} value={t('hero.form.travelersValue')} />
          </div>

          <button className="btn-gold mt-3 w-full gap-2 sm:w-auto sm:px-10">
            <SearchIcon className="h-4 w-4" />
            {t('hero.form.search')}
          </button>
        </div>
      </motion.div>
    </section>
  )
}

function Field({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
      <span className="text-gold-600">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wide text-ink/40">{label}</p>
        <p className="truncate text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  )
}
