/**
 * Thumbnail SVG temático por projeto — sem imagens externas.
 * Paleta Mostima: fundo abyss→night, traços electric/cobalt, glow contido.
 * Keyed pelo id do projeto; fallback = grade neutra.
 */

import type { ReactElement } from 'react'

const glyphs: Record<string, ReactElement> = {
  // CipherSec — cifra: grade de células com um cadeado central.
  '01': (
    <>
      <g stroke="var(--color-electric)" strokeWidth="1.2" opacity="0.35">
        <path d="M20 22h120M20 38h120M20 54h120" />
        <path d="M44 14v48M84 14v48M124 14v48" />
      </g>
      <g
        transform="translate(80 38)"
        stroke="var(--color-frost)"
        strokeWidth="1.6"
        fill="none"
      >
        <rect x="-12" y="-2" width="24" height="18" rx="3" fill="var(--color-shadow)" />
        <path d="M-6 -2v-6a6 6 0 0 1 12 0v6" />
        <circle cx="0" cy="7" r="2" fill="var(--color-electric)" stroke="none" />
      </g>
    </>
  ),
  // lab-siem — monitor: linha de pulso/waveform.
  '02': (
    <>
      <path
        d="M10 40h26l8-20 10 36 8-26 7 16 9-12 8 12h54"
        fill="none"
        stroke="var(--color-electric)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <line x1="10" y1="58" x2="150" y2="58" stroke="var(--color-shadow)" strokeWidth="1" />
      <circle cx="62" cy="56" r="2.5" fill="var(--color-frost)">
        <animate attributeName="opacity" values="1;0.3;1" dur="3s" repeatCount="indefinite" />
      </circle>
    </>
  ),
  // horizon.py — rede: nós conectados (scapy/network).
  '03': (
    <g stroke="var(--color-electric)" strokeWidth="1.2">
      <g opacity="0.5">
        <line x1="30" y1="40" x2="70" y2="20" />
        <line x1="30" y1="40" x2="70" y2="58" />
        <line x1="70" y1="20" x2="120" y2="38" />
        <line x1="70" y1="58" x2="120" y2="38" />
        <line x1="70" y1="20" x2="70" y2="58" />
      </g>
      <g fill="var(--color-cobalt)" stroke="var(--color-frost)">
        <circle cx="30" cy="40" r="5" />
        <circle cx="70" cy="20" r="5" />
        <circle cx="70" cy="58" r="5" />
        <circle cx="120" cy="38" r="6" fill="var(--color-electric)" />
      </g>
    </g>
  ),
  // Kairos — tempo: relógio/órbita (kairos = o momento certo).
  '04': (
    <g fill="none">
      <circle cx="80" cy="38" r="24" stroke="var(--color-shadow)" strokeWidth="1.5" />
      <circle
        cx="80"
        cy="38"
        r="24"
        stroke="var(--color-electric)"
        strokeWidth="1.8"
        strokeDasharray="38 113"
        strokeLinecap="round"
        transform="rotate(-90 80 38)"
      />
      <path d="M80 38V24M80 38l12 6" stroke="var(--color-frost)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="80" cy="38" r="2.5" fill="var(--color-electric)" />
    </g>
  ),
}

export default function ProjectThumb({ id }: { id: string }) {
  return (
    <span className="project-card__thumb" aria-hidden="true">
      <svg viewBox="0 0 160 76" preserveAspectRatio="xMidYMid meet">
        {glyphs[id] ?? (
          <g stroke="var(--color-electric)" strokeWidth="1.2" opacity="0.4">
            <path d="M20 26h120M20 50h120M56 14v48M104 14v48" />
          </g>
        )}
      </svg>
    </span>
  )
}
