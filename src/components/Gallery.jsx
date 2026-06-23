import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'

const photos = [
  { src: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=700&auto=format&fit=crop', span: 'row-span-2', caption: 'Marrakech' },
  { src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=700&auto=format&fit=crop', span: '', caption: 'Santorini' },
  { src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=700&auto=format&fit=crop', span: '', caption: 'Dubai' },
  { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=700&auto=format&fit=crop', span: 'row-span-2', caption: 'Kyoto' },
  { src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=700&auto=format&fit=crop', span: '', caption: 'Maldives' },
  { src: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=700&auto=format&fit=crop', span: '', caption: 'Istanbul' },
]

export default function Gallery() {
  const { t } = useLanguage()
  const data = t('gallery')

  return (
    <section className="section-pad bg-sand/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="mt-3 font-latin text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{data.title}</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:[grid-template-rows:repeat(2,14rem)]">
          {photos.map((p, i) => (
            <Reveal key={p.caption} delay={0.05 * i} className={`group relative overflow-hidden rounded-2xl ${p.span}`}>
              <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-ink/0 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-bold text-white">{p.caption}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
