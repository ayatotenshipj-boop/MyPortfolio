import type { ReactNode } from 'react'
import ScrollReveal from '../ui/ScrollReveal'
import DecorArt from '../ui/DecorArt'
import './sections.css'
import './Contact.css'

/* Ícones — traço fino, cor herdada (currentColor) p/ seguir a paleta. */
const icons: Record<string, ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  discord: (
    <>
      <path d="M8 12a1 1 0 1 0 0-.01M16 12a1 1 0 1 0 0-.01" />
      <path d="M7 18c-2-1-3-3-3-7 0-2 1-3 2-4l2-1 1 2h4l1-2 2 1c1 1 2 2 2 4 0 4-1 6-3 7" />
    </>
  ),
  github: (
    <path d="M9 19c-4 1.5-4-2-5-2m10 4v-3.5c0-1 .3-1.7-.5-2.5 2.3-.3 4.5-1.2 4.5-5a4 4 0 0 0-1-2.7 3.7 3.7 0 0 0-.1-2.7s-1 0-2.5 1.5a11 11 0 0 0-6 0C6.5 4.5 5.5 4.5 5.5 4.5a3.7 3.7 0 0 0-.1 2.7A4 4 0 0 0 4.5 10c0 3.8 2.2 4.7 4.5 5-.6.6-.6 1.2-.5 2.5V21" />
  ),
  tryhackme: (
    <>
      <path d="M12 3 4 6v5c0 4 3.5 7.5 8 9 4.5-1.5 8-5 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4" />
    </>
  ),
  cv: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M5 19h14" />
    </>
  ),
}

interface ContactLink {
  label: string
  handle: string
  href: string
  icon: keyof typeof icons
  external?: boolean
  soon?: boolean
}

const LINKS: ContactLink[] = [
  { label: 'Email', handle: 'ayatotenshipj@gmail.com', href: 'mailto:ayatotenshipj@gmail.com', icon: 'mail' },
  { label: 'Discord', handle: 'discord.gg/wphm8zhj', href: 'https://discord.gg/wphm8zhj', icon: 'discord', external: true },
  { label: 'GitHub', handle: 'github.com/ayatotenshipj-boop', href: 'https://github.com/ayatotenshipj-boop', icon: 'github', external: true },
  { label: 'TryHackMe', handle: 'tryhackme.com/p/ayatotenshipj', href: 'https://tryhackme.com/p/ayatotenshipj', icon: 'tryhackme', external: true },
  { label: 'LinkedIn (em breve)', handle: 'em breve', href: '#', icon: 'linkedin', soon: true },
  { label: 'Baixar CV (em breve)', handle: 'em breve', href: '#', icon: 'cv', soon: true },
]

export default function Contact() {
  return (
    <section className="section section--art" id="contact">
      {/* banner landscape full-bleed = horizonte/despedida no fecho */}
      <DecorArt src="images/banner1.webp" variant="section" parallax />
      <ScrollReveal>
        <p className="section__index">06 — contato</p>
        <h2 className="section__title">Vamos quebrar algo — de forma responsável.</h2>
      </ScrollReveal>

      <div className="contact__links">
        {LINKS.map((link, i) => (
          <ScrollReveal key={link.label} delay={0.1 * (i + 1)}>
            <a
              className={`contact__link${link.soon ? ' contact__link--soon' : ''}`}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              {...(link.soon ? { 'aria-disabled': true } : {})}
            >
              <span className="contact__icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[link.icon]}
                </svg>
              </span>
              <span className="contact__text">
                <span className="contact__label">{link.label}</span>
                <span className="contact__handle">{link.handle}</span>
              </span>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
