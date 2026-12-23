import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'

/** The week as plain, well-set lines, with the address, phone and email beside it: all from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-[64px] lg:scroll-mt-[72px]">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-12 py-16 sm:py-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-24 lg:py-28">
        <div>
          <h2 id="location-title" className="h2">
            Hours and location
          </h2>
          {!loading && (
            <address className="mt-8 not-italic lg:mt-10">
              {address && (
                <>
                  <p className="max-w-[20rem] text-balance break-words font-display text-[23px] leading-[1.3] sm:text-[26px]">{address}</p>
                  <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link mt-1 inline-flex min-h-[44px] items-center">
                    Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </>
              )}
              <ul className="mt-5 text-[17px]">
                {phone && (
                  <li>
                    <a href={telHref(phone)} className="plain-link tnum inline-flex min-h-[44px] items-center" aria-label={`Call ${phone}`}>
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
            </address>
          )}
        </div>

        <div>
          {loading ? (
            <div className="space-y-2" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="skeleton h-[50px]" />
              ))}
            </div>
          ) : !known ? (
            <p className="text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="hours">
              <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
              <tbody>
                {days.map((d) => (
                  <tr key={d.dow} className={d.isToday ? 'is-today' : ''}>
                    <th scope="row">
                      {d.name}
                      {d.isToday && <span className="hours-today">Today</span>}
                    </th>
                    <td className={`tnum ${d.open ? '' : 'text-ink-muted'}`}>{d.open ? `${d.opens} – ${d.closes}` : 'Closed'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && closures.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[20px]">Also closed on</h3>
              <ul className="mt-2">
                {closures.map((b) => (
                  <li key={b.id} className="flex flex-wrap gap-x-4 py-1.5">
                    <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                    {b.reason && <span className="text-ink-muted">{b.reason}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
