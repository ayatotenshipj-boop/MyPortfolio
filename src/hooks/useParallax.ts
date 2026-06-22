import { useEffect, type RefObject } from 'react'

/**
 * Paralaxe sutil no scroll. Atualiza a CSS var `--py` no elemento conforme ele
 * cruza a viewport; o CSS consome via `translate3d(0, var(--py), 0)`.
 * GPU-safe (só transform), rAF-throttled, listener passivo. Respeita
 * prefers-reduced-motion (não anexa nada).
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  { strength = 26, enabled = true }: { strength?: number; enabled?: boolean } = {},
) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // progresso ~ -1 (acima) .. +1 (abaixo) com base no centro do elemento
      const center = rect.top + rect.height / 2
      const p = (center - vh / 2) / vh
      el.style.setProperty('--py', `${(-p * strength).toFixed(1)}px`)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, strength, enabled])
}
