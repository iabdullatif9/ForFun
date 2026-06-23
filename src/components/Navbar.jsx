import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Logo from './Logo.jsx'
import { MenuIcon, CloseIcon, PhoneIcon, GlobeIcon } from './icons.jsx'

const sections = [
  { key: 'home', href: '#home' },
  { key: 'destinations', href: '#destinations' },
  { key: 'packages', href: '#packages' },
  { key: 'experiences', href: '#how-it-works' },
  { key: 'about', href: '#testimonials' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="hidden bg-ink text-white sm:block">
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-2 text-xs">
          <p className="font-medium tracking-wide">{t('topbar.message')}</p>
          <div className="flex items-center gap-1.5 text-white/80">
            <PhoneIcon className="h-3.5 w-3.5" />
            <span>{t('topbar.support')}</span>
          </div>
        </div>
      </div>

      <header
        className={`border-b transition-all duration-300 ${
          scrolled ? 'border-ink/10 bg-white/90 shadow-sm backdrop-blur-md' : 'border-transparent bg-white'
        }`}
      >
        <nav className="container-px mx-auto flex max-w-7xl items-center justify-between py-3">
          <a href="#home" aria-label="Rihla home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {sections.map((s) => (
              <li key={s.key}>
                <a href={s.href} className="text-sm font-semibold text-ink/70 transition-colors hover:text-gold-600">
                  {t(`nav.${s.key}`)}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-xs font-bold text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              <GlobeIcon className="h-4 w-4" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a href="#contact" className="btn-gold">
              {t('nav.bookNow')}
            </a>
          </div>

          <button onClick={() => setOpen(true)} className="p-2 text-ink lg:hidden" aria-label="Open menu">
            <MenuIcon className="h-6 w-6" />
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="container-px flex items-center justify-between py-4">
            <Logo />
            <button onClick={() => setOpen(false)} className="p-2 text-ink" aria-label="Close menu">
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <ul className="container-px flex flex-col gap-1 py-4">
            {sections.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg font-semibold text-ink hover:bg-sand"
                >
                  {t(`nav.${s.key}`)}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-px mt-4 flex flex-col gap-3">
            <button
              onClick={toggleLang}
              className="flex items-center justify-center gap-1.5 rounded-full border border-ink/15 px-4 py-3 text-sm font-bold text-ink"
            >
              <GlobeIcon className="h-4 w-4" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-gold w-full">
              {t('nav.bookNow')}
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
