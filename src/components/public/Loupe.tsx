import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import { images, loupeSpots } from '@/data/images'

const FIRST = loupeSpots[0]
const reducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/**
 * The loupe: a steel-rimmed lens over the hero photo that magnifies the same photo exactly where it rests.
 * It follows a mouse, is dragged sideways with a finger (a vertical swipe still scrolls the page) and moves to
 * a named place with the numbered buttons. Its position is two numbers on the photo, --u and --v (0 to 1);
 * everything it looks like is in src/index.css, and the places are in src/data/images.ts.
 */
export function useLoupe() {
  const stage = useRef<HTMLDivElement>(null)
  /** The named place under the loupe: its button is pressed and its sentence shows. */
  const [near, setNear] = useState(0)
  const now = useRef({ u: FIRST.x, v: FIRST.y })
  const goal = useRef({ u: FIRST.x, v: FIRST.y })
  const frame = useRef(0)
  const last = useRef(0)
  const ease = useRef(150)

  const paint = () => {
    stage.current?.style.setProperty('--u', now.current.u.toFixed(4))
    stage.current?.style.setProperty('--v', now.current.v.toFixed(4))
  }

  const move = useCallback((u: number, v: number, ms: number) => {
    goal.current = { u, v }
    ease.current = ms
    if (reducedMotion()) {
      now.current = { u, v }
      paint()
      return
    }
    if (frame.current) return
    last.current = performance.now()
    const step = (t: number) => {
      const k = 1 - Math.exp(-Math.max(1, t - last.current) / ease.current)
      last.current = t
      const n = now.current
      const g = goal.current
      n.u += (g.u - n.u) * k
      n.v += (g.v - n.v) * k
      const done = Math.abs(g.u - n.u) + Math.abs(g.v - n.v) < 0.0006
      if (done) now.current = { ...g }
      paint()
      frame.current = done ? 0 : requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }, [])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const goTo = useCallback(
    (i: number) => {
      setNear(i)
      move(loupeSpots[i].x, loupeSpots[i].y, 150)
    },
    [move]
  )

  /** Bring the lens to a point on the screen; over a named place, that place's sentence shows. */
  const follow = useCallback(
    (clientX: number, clientY: number, ms: number) => {
      const r = stage.current?.getBoundingClientRect()
      if (!r) return
      const u = clamp((clientX - r.left) / r.width, 0.27, 0.985)
      const v = clamp((clientY - r.top) / r.height, 0.22, 0.95)
      move(u, v, ms)
      let best = -1
      let min = 0.08
      loupeSpots.forEach((s, i) => {
        const d = Math.hypot(s.x - u, ((s.y - v) * r.height) / r.width)
        if (d < min) {
          min = d
          best = i
        }
      })
      if (best >= 0) setNear(best)
    },
    [move]
  )

  return { stage, now, near, goTo, follow }
}

export type LoupeState = ReturnType<typeof useLoupe>

/** On phones the photo is wider than the screen (it runs off the right edge), so ask for that width. */
const SIZES = '(min-width: 1024px) 78vw, (min-width: 640px) 112vw, 150vw'

export function Loupe({ loupe, className = '' }: { loupe: LoupeState; className?: string }) {
  const { stage, now, near, goTo, follow } = loupe
  const lens = useRef<HTMLDivElement>(null)
  const grip = useRef<{ dx: number; dy: number } | null>(null)

  // The large photo is fetched after the page has loaded; until then the lens enlarges the one already here.
  const [sharp, setSharp] = useState(false)
  useEffect(() => {
    let live = true
    const load = () => {
      const i = new Image()
      i.onload = () => live && setSharp(true)
      i.src = images.heroLoupe.src
    }
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    return () => {
      live = false
      window.removeEventListener('load', load)
    }
  }, [])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return
    const l = lens.current?.getBoundingClientRect()
    const s = stage.current?.getBoundingClientRect()
    if (!l || !s) return
    // A finger that starts on the lens keeps its grip; one that starts elsewhere calls the lens to it.
    const dx = s.left + now.current.u * s.width - e.clientX
    const dy = s.top + now.current.v * s.height - e.clientY
    grip.current = Math.hypot(dx, dy) <= l.width / 2 ? { dx, dy } : { dx: 0, dy: 0 }
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') follow(e.clientX, e.clientY, 70)
    else if (grip.current) follow(e.clientX + grip.current.dx, e.clientY + grip.current.dy, 40)
  }

  return (
    <div
      ref={stage}
      className={`loupe-stage ${className}`}
      style={{ ['--u' as string]: FIRST.x, ['--v' as string]: FIRST.y }}
    >
      <img
        {...{ fetchpriority: 'high' }}
        src={images.hero.src}
        srcSet={images.hero.srcSet}
        sizes={SIZES}
        width={images.hero.width}
        height={images.hero.height}
        alt={images.hero.alt}
        className="loupe-photo"
      />
      <div ref={lens} className="loupe" aria-hidden="true">
        <div className="loupe-glass">
          <img
            src={sharp ? images.heroLoupe.src : images.hero.src}
            srcSet={sharp ? undefined : images.hero.srcSet}
            sizes={sharp ? undefined : SIZES}
            alt=""
            className="loupe-large"
          />
        </div>
        <svg className="loupe-knurl" viewBox="0 0 200 200" focusable="false">
          <circle className="is-steel" cx="100" cy="100" r="98.4" />
          <circle className="is-cut" cx="100" cy="100" r="98.4" pathLength={720} strokeDasharray="1.2 1.8" />
        </svg>
        <span className="loupe-rim" />
        <span className="loupe-jewel" />
      </div>
      {/* The part of the photo that shows the watch takes the pointer; the empty part leaves the text free. */}
      <div
        className="loupe-field"
        aria-hidden="true"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (grip.current = null)}
        onPointerCancel={() => (grip.current = null)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && goTo(near)}
        onClick={(e) => follow(e.clientX, e.clientY, 90)}
      />
    </div>
  )
}

/** The numbered places, and the one sentence that belongs to the place under the loupe. */
export function LoupePlaces({ loupe }: { loupe: LoupeState }) {
  const { near, goTo } = loupe
  return (
    <div className="hero-places">
      <div role="group" aria-label="Move the loupe to" className="loupe-places">
        {loupeSpots.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={near === i} onClick={() => goTo(i)} className="loupe-place">
            <span className="ring-no tnum" aria-hidden="true">
              {i + 1}
            </span>
            {s.label}
          </button>
        ))}
      </div>
      {/* Every sentence is laid out in the same cell, so nothing moves when the loupe does. */}
      <div className="mt-1.5 grid max-w-[36rem]" aria-live="polite">
        {loupeSpots.map((s, i) => (
          <p key={s.id} className={`col-start-1 row-start-1 text-[16px] leading-[1.45] text-ink-muted ${near === i ? '' : 'invisible'}`}>
            {s.note}
          </p>
        ))}
      </div>
    </div>
  )
}
