import { useEffect, useState } from 'react'
import './NavBar.css'

const LINKS = [
  { id: 'about', label: 'sobre' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projetos' },
  { id: 'timeline', label: 'certs' },
  { id: 'blog', label: 'blog' },
  { id: 'contact', label: 'contato' },
]

/** Navegação fixa com scroll suave (scroll-behavior: smooth no globals).
 *  Scrollspy: marca o link da seção atualmente visível via IntersectionObserver. */
export default function NavBar() {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        // Considera ativa a seção mais visível no momento.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      // Faixa central da viewport — evita troca prematura no topo/base.
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="navbar">
      <a className="navbar__brand" href="#hero">
        Ayato<span className="navbar__brand-accent">TENSHI</span>
        <span className="navbar__brand-dot">·</span>
      </a>
      <ul className="navbar__links">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : undefined}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
