import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'

export function Carousel({ slides, autoMs = 4500, className }) {
  const [index, setIndex] = useState(0)
  const startX = useRef(null)
  const dragX = useRef(0)

  const safeSlides = useMemo(() => slides ?? [], [slides])
  const count = safeSlides.length

  useEffect(() => {
    if (count <= 1) return
    const t = setInterval(() => setIndex((i) => (i + 1) % count), autoMs)
    return () => clearInterval(t)
  }, [count, autoMs])

  function prev() {
    setIndex((i) => (i - 1 + count) % count)
  }
  function next() {
    setIndex((i) => (i + 1) % count)
  }

  function onPointerDown(e) {
    startX.current = e.clientX
    dragX.current = 0
  }
  function onPointerMove(e) {
    if (startX.current == null) return
    dragX.current = e.clientX - startX.current
  }
  function onPointerUp() {
    if (startX.current == null) return
    const dx = dragX.current
    startX.current = null
    dragX.current = 0
    if (Math.abs(dx) < 40) return
    if (dx > 0) prev()
    else next()
  }

  if (!count) return null

  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950',
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{ touchAction: 'pan-y' }}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(${-index * 100}%)` }}
      >
        {safeSlides.map((s, i) => (
          <div key={i} className="relative w-full flex-none">
            <div className="absolute inset-0">
              <img src={s.image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />
            </div>
            <div className="relative p-8 sm:p-10 lg:p-14">
              <div className="max-w-xl">
                {s.badge ? (
                  <div className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                    {s.badge}
                  </div>
                ) : null}
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {s.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {s.subtitle}
                </p>
                {s.actions?.length ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {s.actions.map((a) => (
                      <a
                        key={a.label}
                        href={a.href}
                        className={clsx(
                          'inline-flex h-11 items-center rounded-xl px-4 text-sm font-semibold shadow-sm transition active:scale-[0.99]',
                          a.variant === 'primary'
                            ? 'bg-amber-400 text-zinc-900 hover:bg-amber-300'
                            : 'bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15',
                        )}
                      >
                        {a.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/15"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/15"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {safeSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={clsx(
                  'h-1.5 w-6 rounded-full transition',
                  i === index ? 'bg-amber-400' : 'bg-white/30 hover:bg-white/45',
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}

