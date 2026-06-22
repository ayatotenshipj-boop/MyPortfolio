import './Particles.css'
import type { CSSProperties } from 'react'

const MAX_PARTICLES = 20 // sutil e leve (design system permite ≤30)

interface Particle {
  left: number
  top: number
  size: number
  delay: number
  duration: number
  maxOpacity: number
  dx: number
  dy: number
}

const FIREFLY_COUNT = 6 // flashes ocasionais de luz — vaga-lumes azuis

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// Geradas uma vez na carga do módulo — fora do render (pureza de componente).
// Cada partícula tem deriva própria (dx/dy) p/ que o campo não se mova em bloco.
const PARTICLES: Particle[] = Array.from({ length: MAX_PARTICLES }, () => ({
  left: rand(0, 100),
  top: rand(0, 100),
  size: rand(1, 3), // 1–3px
  delay: rand(0, 10),
  duration: rand(14, 26), // lento
  maxOpacity: rand(0.3, 0.4), // 0.3–0.4
  dx: rand(-14, 14),
  dy: rand(-26, -10), // sobe devagar
}))

interface Firefly {
  left: number
  top: number
  size: number
  delay: number
  duration: number
}

// Vaga-lumes: poucos, maiores, com ciclo longo e flash breve+brilhante.
const FIREFLIES: Firefly[] = Array.from({ length: FIREFLY_COUNT }, () => ({
  left: rand(5, 95),
  top: rand(10, 90),
  size: rand(2, 4),
  delay: rand(0, 12),
  duration: rand(7, 13), // intervalo entre flashes
}))

/**
 * Poeira/estrelas azuis flutuando no Hero — atmosfera etérea.
 * Limites do design system: ≤30 elementos, opacidade 0.3–0.4, 1–3px,
 * cor #5b8cff com blur, deriva lenta e individual + leve cintilar.
 */
export default function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--max-op': p.maxOpacity,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
            } as CSSProperties
          }
        />
      ))}

      {FIREFLIES.map((f, i) => (
        <span
          key={`f${i}`}
          className="firefly"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
