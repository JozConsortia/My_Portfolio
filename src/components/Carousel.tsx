import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from './Icons'

type CarouselProps = {
  /** Accessible name, e.g. "Featured projects" */
  label: string
  /** slides = one item at a time (slideshow); cards = several items per view */
  variant?: 'slides' | 'cards'
  /** Milliseconds between slides. Slideshow only; skipped for reduced-motion users. */
  autoPlay?: number
  children: ReactNode
}

function measure(track: HTMLElement) {
  const first = track.firstElementChild as HTMLElement | null
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0
  const step = first ? first.offsetWidth + gap : track.clientWidth
  return { step, gap }
}

/**
 * Horizontally scrolling carousel built on CSS scroll-snap, so touch swiping and
 * trackpads work natively. Adds arrow buttons, mouse dragging, keyboard arrows,
 * dots/progress and an optional, pausable autoplay.
 */
export function Carousel({ label, variant = 'cards', autoPlay, children }: CarouselProps) {
  const slides = Children.toArray(children)
  const count = slides.length
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0, pointerId: -1 })
  const reducedMotion = usePrefersReducedMotion()

  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(1)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(count <= 1)
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)

  const sync = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const { step, gap } = measure(track)
    const max = track.scrollWidth - track.clientWidth
    setIndex(Math.min(count - 1, Math.round(track.scrollLeft / step)))
    setVisible(Math.max(1, Math.round((track.clientWidth + gap) / step)))
    setAtStart(track.scrollLeft <= 4)
    setAtEnd(track.scrollLeft >= max - 4)
    setProgress(max > 0 ? track.scrollLeft / max : 0)
  }, [count])

  // Keep position, arrows and progress in step with scrolling and resizing
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(sync)
    }
    track.addEventListener('scroll', schedule, { passive: true })
    const observer = new ResizeObserver(schedule)
    observer.observe(track)
    return () => {
      track.removeEventListener('scroll', schedule)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [sync])

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current
      if (!track) return
      const { step } = measure(track)
      track.scrollTo({ left: target * step, behavior: reducedMotion ? 'auto' : 'smooth' })
    },
    [reducedMotion],
  )

  const isSlideshow = variant === 'slides'
  const next = () => (isSlideshow ? goTo((index + 1) % count) : goTo(Math.min(index + visible, count - 1)))
  const prev = () => (isSlideshow ? goTo((index - 1 + count) % count) : goTo(Math.max(index - visible, 0)))

  // Autoplay (slideshow only): pauses on hover, focus, touch, hidden tabs and reduced motion
  const canAutoPlay = isSlideshow && !!autoPlay && count > 1 && !reducedMotion
  const playing = canAutoPlay && !userPaused && !interacting
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      const track = trackRef.current
      if (!track || document.hidden) return
      const current = Math.round(track.scrollLeft / measure(track).step)
      goTo(current + 1 >= count ? 0 : current + 1)
    }, autoPlay)
    return () => window.clearInterval(id)
  }, [playing, autoPlay, count, goTo])

  // Mouse drag to scroll (touch and pens already scroll natively)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      pointerId: e.pointerId,
    }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    const track = trackRef.current
    if (!state.active || !track) return
    const dx = e.clientX - state.startX
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true
      setDragging(true)
      track.setPointerCapture(state.pointerId)
    }
    if (state.moved) track.scrollLeft = state.startScroll - dx
  }
  const endDrag = () => {
    const state = drag.current
    const track = trackRef.current
    if (!state.active || !track) return
    state.active = false
    if (state.moved) {
      setDragging(false)
      goTo(Math.round(track.scrollLeft / measure(track).step))
    }
  }
  // A drag shouldn't also count as a click on the card underneath
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    }
  }

  const thumb = Math.min(100, (visible / Math.max(count, 1)) * 100)

  return (
    <div
      className={`carousel carousel--${variant}${dragging ? ' is-dragging' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setInteracting(false)
      }}
      onTouchStart={() => setUserPaused(true)}
    >
      <div
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        aria-label={`${label}: use the arrow keys to scroll`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {slides.map((slide, i) => (
          <div
            className="carousel-item"
            key={i}
            role="group"
            aria-roledescription={isSlideshow ? 'slide' : 'item'}
            aria-label={`${i + 1} of ${count}`}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="carousel-bar">
          {isSlideshow ? (
            <div className="carousel-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`carousel-dot${i === index ? ' is-active' : ''}`}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
              <span className="carousel-counter" aria-hidden="true">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
            </div>
          ) : (
            <div className="carousel-progress" aria-hidden="true">
              <span style={{ width: `${thumb}%`, left: `${progress * (100 - thumb)}%` }} />
            </div>
          )}

          <div className="carousel-buttons">
            {canAutoPlay && (
              <button
                type="button"
                className="carousel-btn"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {userPaused ? <PlayIcon /> : <PauseIcon />}
              </button>
            )}
            <button
              type="button"
              className="carousel-btn"
              onClick={prev}
              disabled={!isSlideshow && atStart}
              aria-label="Previous"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={next}
              disabled={!isSlideshow && atEnd}
              aria-label="Next"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
