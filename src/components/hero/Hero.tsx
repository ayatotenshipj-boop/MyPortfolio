import { motion } from 'framer-motion'
import BlueRose from './BlueRose'
import Particles from './Particles'
import Terminal from './Terminal'
import DecorArt from '../ui/DecorArt'
import './Hero.css'

/**
 * Hero — primeira dobra. Arte da Mostima ao fundo (blend + opacidade),
 * partículas, rosa azul, copy e terminal interativo.
 * Asset da arte: /public/images/mostima.webp (entra na fase de assets).
 */
export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Arte da Mostima — banner landscape à direita, blend screen (DecorArt). */}
      <DecorArt src="images/banner.webp" variant="hero" eager />

      <Particles />

      <div className="hero__inner">
        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="hero__status">
            <span className="hero__status-dot" />
            Disponível para colaborações
          </span>
          <BlueRose size={176} />
          <h1 className="hero__name">
            <span className="hero__name-top">Ayato</span>
            <span className="hero__name-bot">TENSHI</span>
          </h1>
          <p className="hero__tagline">A rosa azul · realizar o impossível</p>

          <div className="hero__pitch">
            <p className="hero__sub">Desmontando sistemas, construindo defesas.</p>
            <p className="hero__sub hero__sub--muted">
              Segurança ofensiva, pentesting e ferramentas próprias. Aprendo
              desmontando o que os outros confiam que vai funcionar.
            </p>
          </div>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#projects">
              ver projetos
              <span className="btn__icon" aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#contact">
              falar comigo
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__terminal"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
        >
          <Terminal />
        </motion.div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="rolar para baixo">
        <span className="hero__scroll-label">scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  )
}
