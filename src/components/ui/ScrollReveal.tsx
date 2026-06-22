import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  /** Atraso em segundos — usar escalonado (0.1s) em listas de cards. */
  delay?: number
  className?: string
}

/**
 * Revela o conteúdo ao entrar na viewport: opacity 0→1 + translateY 20→0.
 * `once: true` — anima uma vez só. Movimento lento e suave (design system).
 */
export default function ScrollReveal({
  children,
  delay = 0,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
