import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Services and prices' },
  { href: '#before', label: 'How repairs work' },
  { href: '#location', label: 'Hours and location' },
]

export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      <div className="wrap flex min-h-[64px] items-center justify-between gap-3 py-2 lg:min-h-[72px]">
        {/* The full business name, never cut off: it wraps to a second line on the narrowest phones. */}
        <a href="#top" className="flex min-h-[44px] min-w-0 items-center gap-3">
          <BrandMark className="h-9 w-9 shrink-0 lg:h-10 lg:w-10" />
          <span className="min-w-0 break-words font-display text-[18px] leading-[1.15] text-ink lg:text-[20px]">
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden shrink-0 items-center lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-3 whitespace-nowrap xl:ml-5">
            Book an appointment
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <a href="#book" className="btn-primary hidden px-4 sm:inline-flex">
            Book an appointment
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col pb-5 pt-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[56px] items-center border-b border-line font-display text-[21px] text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-5 h-[52px] w-full">
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
