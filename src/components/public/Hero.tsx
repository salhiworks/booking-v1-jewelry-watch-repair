import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { Loupe, LoupePlaces, useLoupe } from './Loupe'

/** The bench: a watch lying on the page under a loupe, the headline beside it, and one white strip of facts below. */
export function Hero() {
  const { services, hours, blocked, timeZone } = useBusiness()
  const { address } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const loupe = useLoupe()
  const status = todayStatus(hours, blocked, timeZone)
  // The first look, when it costs nothing: the honest answer to "what will it cost to ask?"
  const free = services.find((s) => s.price !== null && Number(s.price) === 0)

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-24 overflow-hidden">
      <div className="hero-bench">
        <div className="wrap hero-text">
          <h1 id="hero-title" className="hero-title">
            Watch and jewelry repair starts with a close look.
          </h1>
          <div className="hero-aside">
            <p className="hero-lead">Bring the piece in. We look at it together, and you get a written quote before any work starts.</p>
            <a
              href="#book"
              onClick={(e) => {
                const book = document.getElementById('book')
                if (!book) return
                e.preventDefault()
                scrollThenFocus(book, document.getElementById('book-title'))
              }}
              className="btn-primary mt-7 h-[54px] w-full px-8 text-[17px] sm:w-auto"
            >
              Book an appointment
            </a>
            {free && (
              <p className="mt-4 text-[15px] leading-snug text-ink-muted">
                Not sure what it needs?{' '}
                <button type="button" onClick={() => requestBooking({ serviceId: free.id })} className="link hero-free">
                  {free.name}
                </button>{' '}
                <span className="whitespace-nowrap">is {free.duration_minutes} min,</span> <span className="whitespace-nowrap">no charge.</span>
              </p>
            )}
          </div>
        </div>
        <Loupe loupe={loupe} />
      </div>

      <div className="border-y border-line bg-paper">
        <div className="wrap hero-strip">
          <LoupePlaces loupe={loupe} />
          <div className="hero-facts">
            {status && <p className="tnum text-ink">{status}</p>}
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="plain-link inline-flex min-h-[44px] items-center">
                {address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
