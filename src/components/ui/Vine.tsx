/**
 * Galho com espinhos — detalhe decorativo dark fantasy da Mostima.
 * Usado flanqueando o separador de rosa e nos cantos de seção.
 * Só traço azul frio; sem preenchimento. `flip` espelha p/ o lado oposto.
 */
export default function Vine({
  width = 160,
  flip = false,
  className,
}: {
  width?: number
  flip?: boolean
  className?: string
}) {
  return (
    <svg
      className={className}
      width={width}
      height={(width * 28) / 160}
      viewBox="0 0 160 28"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Caule curvo afinando até a ponta (perto da rosa). */}
      <path
        d="M0 14 C 40 6, 70 22, 100 14 C 120 9, 140 14, 158 14"
        stroke="var(--color-cobalt)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Espinhos. */}
      <g stroke="var(--color-electric)" strokeWidth="1.1" strokeLinecap="round">
        <path d="M44 11 l-6 -6" />
        <path d="M70 17 l6 6" />
        <path d="M100 14 l-5 -7" />
        <path d="M126 12 l5 -6" />
      </g>
      {/* Folhinhas/brotos. */}
      <g fill="var(--color-cobalt)" fillOpacity="0.55">
        <ellipse cx="36" cy="6" rx="4" ry="2" transform="rotate(-30 36 6)" />
        <ellipse cx="132" cy="18" rx="4" ry="2" transform="rotate(20 132 18)" />
      </g>
    </svg>
  )
}
