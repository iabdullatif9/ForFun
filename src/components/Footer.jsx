import { useLanguage } from '../context/LanguageContext.jsx'
import Logo from './Logo.jsx'
import { FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, TwitterIcon, WhatsappIcon } from './icons.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const data = t('footer')
  const year = new Date().getFullYear()

  const socials = [FacebookIcon, InstagramIcon, TwitterIcon, WhatsappIcon]

  return (
    <footer className="bg-ink pt-16 text-white/70">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="light" className="!items-start" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{data.about}</p>
          <div className="mt-5 flex gap-3">
            {socials.map((Ico, i) => (
              <a
                key={i}
                href="#"
                aria-label="social link"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold-500 hover:text-ink"
              >
                <Ico className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">{data.quickLinksTitle}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {data.quickLinks.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-gold-400">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">{data.supportTitle}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {data.supportLinks.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-gold-400">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">{data.contactTitle}</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPinIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-400" /> {data.address}
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneIcon className="h-4 w-4 flex-shrink-0 text-gold-400" /> {data.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <MailIcon className="h-4 w-4 flex-shrink-0 text-gold-400" /> {data.email}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-px mx-auto max-w-7xl text-center text-xs text-white/40">
          © {year} {data.rights}
        </p>
      </div>
    </footer>
  )
}
