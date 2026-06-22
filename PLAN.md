# Plano — Portfolio Mostima

## Fase 1 — Setup
- [x] Inicializar projeto: npm create vite@latest . -- --template react-ts
- [x] Instalar dependências: framer-motion, gh-pages
- [x] Configurar vite.config.ts para GitHub Pages (base: '/portfolio/')
- [x] Criar estrutura de pastas
- [x] Configurar tokens.css com paleta Mostima
- [x] Configurar fontes (JetBrains Mono + Inter)

## Fase 2 — Hero
- [x] Componente Hero com layout base
- [x] Integrar arte da Mostima (blend mode + opacidade)
- [x] BlueRose.tsx — SVG animado com Framer Motion
- [x] Particles.tsx — partículas flutuantes
- [x] Terminal.tsx — terminal interativo com comandos

## Fase 3 — Seções de Conteúdo
- [x] NavBar com scroll suave
- [x] About.tsx
- [x] Skills.tsx com grid por categoria
- [x] Projects.tsx com ProjectCard.tsx
- [x] Timeline.tsx (certificações)
- [x] Blog.tsx (placeholder)
- [x] Contact.tsx

## Fase 4 — Animações e Polish
- [x] ScrollReveal em todas as seções
- [x] Hover nos cards de projeto
- [x] Cursor piscando no terminal (+ caret per-char)
- [x] Testar blend mode da Mostima (screen vs overlay) → screen (ver LESSONS.md)
- [x] Ajuste fino de partículas

## Fase 5 — Deploy
- [ ] npm run build — verificar erros TypeScript
- [ ] Testar build local (npm run preview)
- [ ] npm run deploy → GitHub Pages
- [ ] Verificar URL final

## Fase 6 — Revisão cirúrgica (correções + polish)
- [x] BLOCO 1 — Críticos: favicon %BASE_URL% + ícones, OG/description/theme-color, scroll-padding-top + scrollspy navbar, remover autoFocus terminal, hero art eager + preload
- [x] BLOCO 2 — Conteúdo: skills em chips, contato (email/TryHackMe/LinkedIn/CV) com ícones em círculo
- [x] BLOCO 3 — Polish: blur-in nos reveals, typewriter no terminal (já era 120ms/linha), thumbnails SVG nos projetos
- [x] BLOCO 4 — Técnico: transition específico, 100dvh, focus-visible, raio 10px, partículas 20 sem will-change fixo
