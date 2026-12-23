import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'
import { images } from '@/data/images'

/**
 * The services as numbered bench envelopes: the paper envelope a workshop puts each piece in, with its flap,
 * its number, what is to be done and the price. Everything shown comes from the services table.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <div className="wrap pb-20 pt-16 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="env-head">
          <div className="pb-10 lg:pb-14">
            <h2 id="services-title" className="h2">
              Services and prices
            </h2>
            <p className="mt-5 max-w-[30rem] text-[17px] text-ink-muted sm:text-[18px]">
              The price is for the appointment you book. If your piece needs more work than that, you get a written quote first.
            </p>
          </div>
          <img src={images.ring.src} width={images.ring.width} height={images.ring.height} alt={images.ring.alt} loading="lazy" className="env-ring" />
        </div>

        {setup === 'loading' ? (
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the services…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="skeleton h-[252px]" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="border-t border-line pt-8">
            <p>{setup !== 'ready' ? 'The list of services will appear here soon.' : 'No services are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <ul className="env-list">
            {services.map((s, i) => (
              <li key={s.id} className="env">
                <svg className="env-flap" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="M0 0 50 100 100 0" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="ring-no env-no tnum" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="env-name">
                  <ServiceName name={s.name} />
                </h3>
                {s.description && <p className="mt-2 max-w-[27rem] text-[16px] leading-[1.5] text-ink-muted">{s.description}</p>}
                <div className="env-foot">
                  <p className="tnum text-[17px]">
                    <span className="whitespace-nowrap text-ink-muted">{s.duration_minutes} min</span>
                    <span className="whitespace-nowrap font-semibold">{formatFee(s.price) ?? 'Price on request'}</span>
                  </p>
                  <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-secondary env-book" aria-label={`Book ${s.name}`}>
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
