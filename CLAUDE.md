# Portfolio — Ayato

Portfolio pessoal de cybersecurity com estética Mostima (Arknights).
React + TypeScript + Vite. Deploy: GitHub Pages.

## Comandos
- dev:    npm run dev
- build:  npm run build
- deploy: npm run deploy

## Stack
React · TypeScript · Vite · Framer Motion · gh-pages

## Arquitetura
- src/components/ → componentes organizados por seção
- src/data/       → todo conteúdo editável em .ts (não hardcode JSX)
- src/styles/     → tokens CSS da paleta Mostima em tokens.css
- public/images/  → arte da Mostima e assets estáticos

## Regras
- Paleta e tipografia: .claude/skills/mostima-design/SKILL.md
- NUNCA usar #fff — sempre --color-frost ou --color-mist
- Todo conteúdo (projetos, skills, timeline) vive em src/data/
- Imagens: WebP, lazy loading, hero com preload
- Erros anteriores: LESSONS.md
- Plano atual: PLAN.md
- Briefing completo: BRIEFING.md (raiz do projeto)
