import BlueRose from '../hero/BlueRose'
import './Footer.css'

const YEAR = new Date().getFullYear()

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/ayatotenshipj-boop' },
  { label: 'Discord', href: 'https://discord.gg/wphm8zhj' },
  { label: 'Kairos', href: 'https://github.com/ayatotenshipj-boop/Kairos' },
]

/** Rodapé — assinatura e microcopy de identidade ("arch linux · neovim"). */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__rose" aria-hidden="true">
        <BlueRose size={34} />
      </div>

      <p className="footer__sign">
        © {YEAR} Ayato<span className="footer__sign-accent">TENSHI</span> · security researcher
      </p>
      <p className="footer__meta">feito em arch linux · neovim</p>

      <ul className="footer__links">
        {LINKS.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
