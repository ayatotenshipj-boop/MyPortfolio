import type { CSSProperties } from 'react'
import './BlueRose.css'

interface BlueRoseProps {
  /** Largura em px. Hero usa grande; separador/rodapé usam pequeno. */
  size?: number
}

/**
 * Rosa azul — símbolo central (a rosa azul · realizar o impossível).
 * Line-art: caule, folhas, pétalas externas/internas, miolo e o halo
 * quebrado (assinatura da Mostima). Traços desenham no load (stroke draw)
 * e os preenchimentos surgem em seguida; o conjunto pulsa em brilho.
 * Portada do portfolio antigo, adaptada à paleta Mostima (tokens).
 */
export default function BlueRose({ size = 140 }: BlueRoseProps) {
  return (
    <svg
      className="blue-rose rose-glow"
      width={size}
      height={Math.round((size * 150) / 120)}
      viewBox="0 0 120 150"
      role="img"
      aria-label="rosa azul"
    >
      {/* caule */}
      <path d="M60 92 C60 110 60 124 60 144" style={{ '--len': 60 } as CSSProperties} />

      {/* folhas — simétricas ao caule */}
      <path className="petal-fill" d="M60 118 C48 112 38 118 36 128 C48 130 58 126 60 118Z" />
      <path d="M60 118 C48 112 38 118 36 128 C48 130 58 126 60 118Z" style={{ '--len': 62 } as CSSProperties} />
      <path className="petal-fill" d="M60 118 C72 112 82 118 84 128 C72 130 62 126 60 118Z" />
      <path d="M60 118 C72 112 82 118 84 128 C72 130 62 126 60 118Z" style={{ '--len': 62 } as CSSProperties} />

      {/* pétalas externas do botão */}
      <path className="petal-fill" d="M60 92 C36 90 22 70 30 48 C44 38 60 52 60 70Z" />
      <path d="M60 92 C36 90 22 70 30 48 C44 38 60 52 60 70Z" style={{ '--len': 120 } as CSSProperties} />
      <path className="petal-fill" d="M60 92 C84 90 98 70 90 48 C76 38 60 52 60 70Z" />
      <path d="M60 92 C84 90 98 70 90 48 C76 38 60 52 60 70Z" style={{ '--len': 120 } as CSSProperties} />

      {/* pétalas internas — espelhadas */}
      <path className="petal-fill" d="M60 88 C44 78 40 56 56 42 C70 34 80 50 74 66Z" />
      <path d="M60 88 C44 78 40 56 56 42 C70 34 80 50 74 66Z" style={{ '--len': 110 } as CSSProperties} />
      <path className="petal-fill" d="M60 88 C76 78 80 56 64 42 C50 34 40 50 46 66Z" />
      <path d="M60 88 C76 78 80 56 64 42 C50 34 40 50 46 66Z" style={{ '--len': 110 } as CSSProperties} />

      {/* miolo — botão central */}
      <path className="petal-fill" d="M60 82 C50 78 48 66 60 58 C72 66 70 78 60 82Z" />
      <path d="M60 82 C50 78 48 66 60 58 C72 66 70 78 60 82Z" style={{ '--len': 88 } as CSSProperties} />
      <path d="M60 76 C56 70 56 64 60 60 C64 64 64 70 60 76Z" style={{ '--len': 36 } as CSSProperties} />

      {/* halo quebrado acima — assinatura da Mostima */}
      <path d="M33 26 C40 13 80 13 87 26" style={{ '--len': 82 } as CSSProperties} />
      <line x1="93" y1="22" x2="102" y2="20" style={{ '--len': 11 } as CSSProperties} />
      <line x1="27" y1="22" x2="18" y2="20" style={{ '--len': 11 } as CSSProperties} />
    </svg>
  )
}
