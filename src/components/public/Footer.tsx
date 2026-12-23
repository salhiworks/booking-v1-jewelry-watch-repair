import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** The name, how to reach the workshop, the hours in short, and the owner's sign-in. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  return (
    <footer className="bg-paper">
      <div className="wrap pb-8 pt-14 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)]">
          <div className="flex items-start gap-4 md:col-span-2 lg:col-span-1 lg:gap-5">
            <BrandMark className="h-12 w-12 shrink-0 lg:h-14 lg:w-14" />
            <p className="min-w-0 max-w-[14ch] break-words pt-1 font-display text-[28px] leading-[1.15] lg:text-[34px]">{name || SITE.fallbackName}</p>
          </div>
          <ul className="text-[16px]">
            {address && (
              <li>
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="plain-link inline-flex min-h-[44px] max-w-[14rem] items-center text-balance break-words leading-snug">
                  {address}
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a href={telHref(phone)} className="plain-link tnum inline-flex min-h-[44px] items-center">
                  {phone}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="plain-link inline-flex min-h-[44px] items-center break-all">
                  {email}
                </a>
              </li>
            )}
          </ul>
          <ul className="text-[16px]">
            {groups.map((g) => (
              <li key={g.label} className="flex min-h-[44px] flex-wrap items-center justify-between gap-x-6">
                <span>{g.label}</span>
                <span className="tnum text-ink-muted">{g.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 border-t border-line pt-4 text-[15px] text-ink-muted lg:mt-16">
          <p>
            © {new Date().getFullYear()} {name || SITE.fallbackName}
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
