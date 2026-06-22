# Portfolio — Ayato · Briefing Completo

> Documento de referência para sessões Claude Code.
> Leia este arquivo inteiro antes de qualquer implementação.

---

## Visão Geral

Portfolio pessoal de cybersecurity (foco SOC analyst) com identidade visual
baseada na personagem Mostima de Arknights. Tom: poético no visual, técnico
no conteúdo. Idioma: PT-BR. Estrutura: scroll único.

**URL de destino:** `ayatotenshipj-boop.github.io/portfolio` (substituir atual)
**Referência atual:** `https://ayatotenshipj-boop.github.io/portfolio/`

---

## Stack

```
React 18 + TypeScript
Vite (build)
Framer Motion (animações e scroll reveals)
gh-pages (deploy GitHub Pages)
```

---

## Identidade Visual

### Personagem — Mostima (Arknights)
- Operadora Caster, atmosfera etérea e sombria
- Associada a rosas azuis e ao impossível
- Robe azul/branco, asas negras, olhos brilhantes
- Símbolo central do portfolio: **a rosa azul**
- Tagline: `a rosa azul · realizar o impossível`

### Paleta de Cores
```css
--color-abyss:     #050609    /* fundo principal */
--color-night:     #0D0F1A    /* superfícies / cards */
--color-shadow:    #1A1F3D    /* borders / hover states */
--color-cobalt:    #2D4BCC    /* accent primário — robe da Mostima */
--color-electric:  #5B8CFF    /* glow / destaques ativos */
--color-frost:     #A8C8FF    /* títulos / texto primário */
--color-mist:      #D4E8FF    /* texto secundário */
--color-veil:      #FFFFFF0A  /* superfícies translúcidas */
```

> NUNCA usar branco puro (#fff). Sempre --color-frost ou --color-mist.

### Tipografia
```
Display / headings : JetBrains Mono  (peso 400–700)
Body               : Inter           (peso 400–500)
Labels / badges    : JetBrains Mono  (peso 400)
```

Fontes via Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

---

## Seções (ordem de scroll)

### 1. Hero
- Arte da Mostima como elemento decorativo de fundo
  - `blend-mode: screen` ou `overlay`
  - Opacidade: `0.15` a `0.30`
  - Posicionada à direita, recortada verticalmente
- Rosa azul SVG animada — pétalas abrindo suavemente, brilho pulsante
- Partículas flutuantes sutis (máximo 30 elementos, opacidade 0.4)
  — estrelas/poeira azul, atmosfera etérea
- Terminal interativo semi-real (ver seção Terminal abaixo)
- Copy:
  ```
  ayato
  a rosa azul · realizar o impossível
  Desmontando sistemas, construindo defesas.
  ```

### 2. Sobre
```
Sou um profissional de cybersecurity autodidata baseado em Serra, ES.
Foco em Blue Team, análise de ameaças e desenvolvimento de ferramentas de segurança.
```
Stat cards:
- Arch Linux nativo
- Autodidata
- Blue Team focus

### 3. Skills
Grid por categoria com nível visual (barra de progresso sutil):

**Offensive / Recon**
- nmap, nikto, gobuster, sqlmap, hydra, Burp Suite

**Scripting / Dev**
- Python, Bash, Scapy, Flask

**Sistema / Infra**
- Arch Linux, CachyOS, Hyprland, QEMU/KVM

**Blue Team / SIEM**
- OSINT, log analysis, threat hunting, lab-siem

### 4. Projetos
Cards com border glow azul no hover (`box-shadow: 0 0 20px #2D4BCC40`):

| # | Nome | Linguagem | Descrição | Tags | Link |
|---|------|-----------|-----------|------|------|
| 01 | CipherSec | Python | Toolkit de criptografia e análise | crypto, cli | GitHub |
| 02 | lab-siem | Python/Flask | App vulnerável + monitor SIEM em terminal | siem, blue-team | GitHub |
| 03 | horizon.py | Python | TUI wrapping hping3 e scapy para testes de rede | scapy, tui, network | GitHub |
| 04 | Kairos | Python | App desktop ADHD/ASD-adapted para estudo com pipeline PDF/YouTube → Obsidian | pyside6, llm, desktop | GitHub |

### 5. Timeline de Certificações
Linha do tempo vertical com status:

```
[Em progresso] TryHackMe SOC Level 1
[Próximo]      SAL1 (Security Analytics)
[Futuro]       CompTIA Security+
```

### 6. Blog / Writeups
Placeholder estruturado — cards vazios com mensagem temática:
```
"os registros ainda estão sendo escritos."
```
Estrutura pronta para posts futuros (título, data, tags, link).

### 7. Contato
```
Vamos quebrar algo — de forma responsável.
```
- Discord: `discord.gg/wphm8zhj`
- GitHub: `github.com/ayatotenshipj-boop`

---

## Terminal Interativo

**Estilo:** prompt `ayato@mostima:~$`

**Comandos disponíveis e outputs:**

```
whoami
→ ayato · blue team analyst · autodidata · arch linux enjoyer

help
→ comandos disponíveis: whoami, ls, cat about.txt, nmap, clear

ls projects
→ drwxr-xr-x  ciphersec/
  drwxr-xr-x  lab-siem/
  drwxr-xr-x  horizon.py/
  drwxr-xr-x  kairos/

cat about.txt
→ [exibe texto do sobre em estilo de arquivo de texto]

nmap -sV target
→ Starting Nmap 7.94
  Scanning target (0.0.0.0) [1000 ports]
  PORT     STATE  SERVICE  VERSION
  22/tcp   open   ssh      OpenSSH 9.3
  80/tcp   open   http     nginx 1.25.1
  443/tcp  open   https    nginx 1.25.1
  Nmap done: 1 IP address (1 host up) scanned in 4.23 seconds

clear
→ limpa o terminal
```

**Comportamento:**
- Cursor piscando real (CSS `blink`)
- Histórico de comandos com seta ↑
- Digitação com delay simulado no output (efeito typewriter)
- Comandos não reconhecidos: `comando não encontrado. tente: help`

---

## Assets de Imagem

### Arte da Mostima
```
Arquivo fonte : qualquer PNG/JPG oficial de alta resolução
Exportar como : /public/images/mostima.webp
Resolução     : 1920×1080 máximo (recortar se necessário)
Tamanho alvo  : abaixo de 300KB
Otimização    : Claude Code decide (vite-plugin-imagemin ou similar)
```

Configuração CSS no hero:
```css
.mostima-art {
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: auto;
  mix-blend-mode: screen;  /* ou overlay — testar qual fica melhor */
  opacity: 0.2;
  pointer-events: none;
}
```

### Favicon
```
/public/favicon.ico          (32×32)
/public/apple-touch-icon.png (180×180)
```

### Outras imagens
```
Thumbnails de projetos : 800×450px, WebP, abaixo de 100KB
Todas com loading="lazy", exceto hero
Hero image com <link rel="preload"> no index.html
```

---

## Animações

### Rosa Azul SVG
- Pétalas se abrem suavemente no load (Framer Motion `initial/animate`)
- Brilho pulsante em loop (`opacity: 0.6 → 1.0`, `scale: 0.98 → 1.02`)
- Aparece no hero e como separador sutil entre seções

### Partículas (Hero)
- Máximo 30 elementos
- Movimento lento, flutuante (CSS keyframes ou canvas)
- Opacidade 0.3–0.4
- Tamanho variado: 1px a 3px
- Cor: `#5B8CFF` com blur

### Scroll Reveals
- Todas as seções: `opacity: 0 → 1` + `translateY: 20px → 0`
- Framer Motion `whileInView` com `once: true`
- Delay escalonado nos cards (0.1s entre cada)

### Cards de Projeto
```css
/* hover */
box-shadow: 0 0 20px #2D4BCC40;
border-color: #5B8CFF;
transform: translateY(-2px);
transition: all 0.3s ease;
```

---

## Arquitetura de Arquivos

```
portfolio/
│
├── CLAUDE.md                        ← contexto carregado em toda sessão
├── LESSONS.md                       ← erros aprendidos durante o dev
├── PLAN.md                          ← fases com checkboxes ✅
│
├── .claude/
│   ├── skills/
│   │   ├── mostima-design/
│   │   │   └── SKILL.md             ← design system completo
│   │   └── deploy/
│   │       └── SKILL.md             ← processo de build + gh-pages
│   └── commands/
│       └── deploy.md                ← /deploy slash command
│
├── docs/
│   ├── BRIEFING.md                  ← este arquivo
│   └── ui_reference.html            ← referência visual (se necessário)
│
├── public/
│   ├── images/
│   │   └── mostima.webp
│   ├── favicon.ico
│   └── apple-touch-icon.png
│
├── src/
│   ├── components/
│   │   ├── hero/
│   │   │   ├── Hero.tsx
│   │   │   ├── Terminal.tsx
│   │   │   ├── BlueRose.tsx         ← SVG animado
│   │   │   └── Particles.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Timeline.tsx
│   │   │   ├── Blog.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── NavBar.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── Badge.tsx
│   │       └── ScrollReveal.tsx
│   │
│   ├── data/
│   │   ├── projects.ts              ← dados dos projetos
│   │   ├── skills.ts                ← categorias e níveis
│   │   ├── timeline.ts              ← certificações e status
│   │   ├── blog.ts                  ← posts (placeholder)
│   │   └── terminal-commands.ts     ← outputs do terminal
│   │
│   ├── styles/
│   │   ├── tokens.css               ← variáveis CSS (paleta Mostima)
│   │   └── globals.css
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.ts
│   │   └── useTerminal.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

---

## CLAUDE.md (conteúdo para a raiz do projeto)

```markdown
# Portfolio — Ayato

Portfolio pessoal de cybersecurity com estética Mostima (Arknights).
React + TypeScript + Vite. Deploy: GitHub Pages.

## Comandos
- dev:    npm run dev
- build:  npm run build
- deploy: npm run deploy

## Stack
React 18 · TypeScript · Vite · Framer Motion · gh-pages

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
- Briefing completo: docs/BRIEFING.md
```

---

## SKILL.md — Mostima Design

```markdown
---
name: mostima-design
description: Design system do portfolio baseado na Mostima de Arknights.
  Invocar sempre que criar ou modificar componentes visuais.
---

# Mostima Design System

## Paleta
--color-abyss:    #050609    fundo principal
--color-night:    #0D0F1A    superfícies / cards
--color-shadow:   #1A1F3D    borders / hover
--color-cobalt:   #2D4BCC    accent primário
--color-electric: #5B8CFF    glow / destaques
--color-frost:    #A8C8FF    títulos / texto primário
--color-mist:     #D4E8FF    texto secundário
--color-veil:     #FFFFFF0A  superfícies sutis

## Tipografia
Headings : JetBrains Mono
Body     : Inter
Labels   : JetBrains Mono 400

## Arte da Mostima
- mix-blend-mode: screen (testar overlay se screen não funcionar)
- opacity: 0.15–0.30
- pointer-events: none
- posição: direita do hero, recortada verticalmente

## Rosa Azul
- Elemento SVG animado (BlueRose.tsx)
- Aparece no hero e como separador de seções
- Animação: pétalas abrindo + brilho pulsante em loop

## Partículas
- Máximo 30 elementos
- Opacidade: 0.3–0.4
- Cores: #5B8CFF com blur
- Movimento: lento, flutuante

## Cards
- Fundo: --color-night
- Border: 1px solid --color-shadow
- Hover: box-shadow 0 0 20px #2D4BCC40 + border --color-electric
- Transition: all 0.3s ease
```

---

## PLAN.md (fases de desenvolvimento)

```markdown
# Plano — Portfolio Mostima

## Fase 1 — Setup
- [ ] Inicializar projeto: npm create vite@latest portfolio -- --template react-ts
- [ ] Instalar dependências: framer-motion, gh-pages
- [ ] Configurar vite.config.ts para GitHub Pages (base: '/portfolio/')
- [ ] Criar estrutura de pastas
- [ ] Configurar tokens.css com paleta Mostima
- [ ] Configurar fontes (JetBrains Mono + Inter)

## Fase 2 — Hero
- [ ] Componente Hero com layout base
- [ ] Integrar arte da Mostima (blend mode + opacidade)
- [ ] BlueRose.tsx — SVG animado com Framer Motion
- [ ] Particles.tsx — partículas flutuantes
- [ ] Terminal.tsx — terminal interativo com comandos

## Fase 3 — Seções de Conteúdo
- [ ] NavBar com scroll suave
- [ ] About.tsx
- [ ] Skills.tsx com grid por categoria
- [ ] Projects.tsx com ProjectCard.tsx
- [ ] Timeline.tsx (certificações)
- [ ] Blog.tsx (placeholder)
- [ ] Contact.tsx

## Fase 4 — Animações e Polish
- [ ] ScrollReveal em todas as seções
- [ ] Hover nos cards de projeto
- [ ] Cursor piscando no terminal
- [ ] Testar blend mode da Mostima (screen vs overlay)
- [ ] Ajuste fino de partículas

## Fase 5 — Deploy
- [ ] npm run build — verificar erros TypeScript
- [ ] Testar build local (npm run preview)
- [ ] npm run deploy → GitHub Pages
- [ ] Verificar URL final
```

---

## Configurações Técnicas

### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',  // ajustar se o repo mudar de nome
})
```

### package.json (scripts relevantes)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### tsconfig.json (paths úteis)
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### .gitignore
```
node_modules/
dist/
.env
.claude/skills/mostima-design/assets/
```

---

## Primeira sessão Claude Code

Cole isso no início da primeira sessão:

```
Leia docs/BRIEFING.md inteiro antes de começar.
Ative: /mostima-design

Inicialize o projeto React + TypeScript + Vite seguindo
exatamente a arquitetura descrita no briefing.
Comece pela Fase 1 do PLAN.md e marque ✅ conforme completar.
Não implemente seções de conteúdo ainda — só estrutura e tokens.
```
```
