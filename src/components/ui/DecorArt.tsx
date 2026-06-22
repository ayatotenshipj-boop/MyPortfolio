import { useRef } from 'react'
import { useParallax } from '../../hooks/useParallax'
import './DecorArt.css'

type Variant = 'hero' | 'section' | 'corner' | 'detail'

interface DecorArtProps {
  /** Caminho relativo a public/, ex.: 'images/banner.webp'. */
  src: string
  variant: Variant
  /** Hero usa eager (peça central + preload no index.html); resto lazy. */
  eager?: boolean
  /** Paralaxe sutil no scroll (decorativos normal/detail). */
  parallax?: boolean
}

/**
 * Arte decorativa da Mostima. Regras de nome (BRIEFING):
 * - banner* → fundo landscape full-width  → variant="hero" | "section"
 * - normal* → enfeite casual/canto/textura → variant="corner"
 * - small*  → detalhe pequeno (≤120px)     → variant="detail"
 *
 * Sempre fundo (blend screen, opacidade baixa, pointer-events none).
 * Build nunca quebra por ausência: onError esconde o elemento.
 */
export default function DecorArt({ src, variant, eager = false, parallax = false }: DecorArtProps) {
  const ref = useRef<HTMLImageElement>(null)
  useParallax(ref, { enabled: parallax })

  return (
    <img
      ref={ref}
      className={`decor-art decor-art--${variant}`}
      src={`${import.meta.env.BASE_URL}${src}`}
      alt=""
      aria-hidden="true"
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      draggable={false}
      onError={(e) => {
        ;(e.currentTarget as HTMLImageElement).style.display = 'none'
      }}
    />
  )
}
