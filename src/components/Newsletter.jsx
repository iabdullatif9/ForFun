import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { CheckIcon, MailIcon } from './icons.jsx'

export default function Newsletter() {
  const { t } = useLanguage()
  const data = t('newsletter')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!valid) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <section className="section-pad bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-center sm:px-16">
          <h2 className="font-latin text-3xl font-extrabold text-white sm:text-4xl">{data.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/60">{data.subtitle}</p>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <MailIcon className="pointer-events-none absolute left-4 rtl:left-auto rtl:right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setStatus('idle')
                }}
                placeholder={data.placeholder}
                className="w-full rounded-full bg-white/10 px-11 py-3.5 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/15 transition-shadow focus:ring-2 focus:ring-gold-500"
              />
            </div>
            <button type="submit" className="rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold-300">
              {data.cta}
            </button>
          </form>

          {status === 'success' && (
            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-semibold text-gold-300">
              <CheckIcon className="h-4 w-4" /> {data.success}
            </p>
          )}
          {status === 'error' && <p className="mt-4 text-sm font-semibold text-red-300">Please enter a valid email address.</p>}

          <p className="mt-4 text-xs text-white/35">{data.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  )
}
