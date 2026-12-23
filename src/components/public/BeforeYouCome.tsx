import { images } from '@/data/images'

/** What happens between the counter and the finished piece. Plain, honest, easy for the owner to edit here. */
const STEPS = [
  {
    title: 'We look at it together',
    body: 'You tell us what happened. We put the piece under the loupe with you there, and write down what we see.',
  },
  {
    title: 'You get a receipt and a quote',
    body: 'The receipt says what you left with us. The quote says what the repair costs and when it should be ready.',
  },
  {
    title: 'Work starts when you agree',
    body: 'Nothing is repaired before you say yes. If you decide against it, you take the piece home as it is.',
  },
  {
    title: 'You check it at the counter',
    body: 'Try the ring on, wind the watch, close the clasp. Take it home once you have looked it over.',
  },
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[64px] border-y border-line bg-paper lg:scroll-mt-[72px]">
      <div className="wrap piece">
        <h2 id="before-title" className="h2 piece-title">
          What happens to your piece
        </h2>
        <div className="piece-photo">
          <img src={images.movement.src} width={images.movement.width} height={images.movement.height} alt={images.movement.alt} loading="lazy" />
        </div>
        <ol className="piece-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="ring-no tnum" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[23px] leading-[1.2] sm:text-[26px]">{s.title}</h3>
                <p className="mt-2 max-w-[32rem] text-[17px] text-ink-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
