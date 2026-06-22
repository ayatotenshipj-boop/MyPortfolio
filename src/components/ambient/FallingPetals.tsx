import './FallingPetals.css'
import type { CSSProperties } from 'react'

const COUNT = 14 // sutil — neve de pétalas, não tempestade

interface Petal {
  left: number
  size: number
  delay: number
  duration: number
  drift: number
  spin: number
  opacity: number
}

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// Geradas na carga do módulo (fora do render — pureza de componente).
const PETALS: Petal[] = Array.from({ length: COUNT }, () => ({
  left: rand(0, 100),
  size: rand(10, 22),
  delay: rand(0, 16),
  duration: rand(14, 26), // queda lenta, etérea
  drift: rand(-60, 60), // deriva horizontal
  spin: rand(180, 540), // rotação total durante a queda
  opacity: rand(0.12, 0.3),
}))

/**
 * Rosas azuis caindo suavemente pela tela, como neve. Camada ambiente
 * global (fixed, pointer-events none). Pétala = SVG nos azuis da paleta.
 * Movimento lento e contínuo; `prefers-reduced-motion` zera (globals.css).
 */
export default function FallingPetals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`,
              '--op': p.opacity,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id={`petal-grad-${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-electric)" />
                <stop offset="100%" stopColor="var(--color-cobalt)" />
              </linearGradient>
            </defs>
            {/* Pétala em gota — assimétrica, gira ao cair. */}
            <path
              d="M12 2C7 7 5 11 5 14a7 7 0 0 0 14 0c0-3-2-7-7-12Z"
              fill={`url(#petal-grad-${i})`}
              stroke="var(--color-electric)"
              strokeOpacity="0.4"
              strokeWidth="0.6"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}
