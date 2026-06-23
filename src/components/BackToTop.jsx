import { useEffect, useState } from 'react'
import { ArrowUpIcon } from './icons.jsx'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-xl transition-colors hover:bg-gold-500"
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  )
}
