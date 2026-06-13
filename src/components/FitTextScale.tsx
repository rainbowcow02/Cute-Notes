import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { isMobileViewport } from '../lib/performance'

const MIN_SCALE = 0.72

type FitTextScaleProps = {
  children: ReactNode
  className?: string
  /** When set, a hidden mirror element measures this string (for inputs whose placeholders overflow). */
  measureText?: string
  /** Re-run measurement when this value changes. */
  watch?: string
}

function measureContainer(el: HTMLElement): HTMLElement | null {
  return (
    el.closest('.stationery-field') ??
    el.closest('.note-card__inner') ??
    el.closest('.note-card__frame') ??
    el.parentElement
  )
}

export function FitTextScale({ children, className, measureText, watch }: FitTextScaleProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const mirrorRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      if (!isMobileViewport()) {
        el.style.removeProperty('--fit-text-scale')
        return
      }

      const container = measureContainer(el)
      if (!container) return

      el.style.setProperty('--fit-text-scale', '1')

      const available = container.clientWidth
      const measureEl = measureText ? mirrorRef.current : el
      if (!measureEl || available <= 0) return

      const needed = measureEl.scrollWidth
      if (needed > available) {
        const scale = Math.max(MIN_SCALE, available / needed)
        el.style.setProperty('--fit-text-scale', String(scale))
      } else {
        el.style.removeProperty('--fit-text-scale')
      }
    }

    fit()

    const ro = new ResizeObserver(fit)
    ro.observe(el)
    const container = measureContainer(el)
    if (container) ro.observe(container)

    window.addEventListener('resize', fit)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [measureText, watch])

  return (
    <span ref={ref} className={className}>
      {measureText != null && (
        <span ref={mirrorRef} className="fit-text-scale__mirror" aria-hidden="true">
          {measureText}
        </span>
      )}
      {children}
    </span>
  )
}
