---
name: mostima-design
description: >-
  Design system do portfolio de cybersecurity do Ayato, com identidade visual
  baseada na Mostima de Arknights (atmosfera etérea, sombria, azul cobalto, rosa
  azul). Use SEMPRE que criar ou modificar qualquer componente visual — Hero,
  cards, seções, navbar, badges, terminal, SVGs, partículas, animações,
  tokens.css, globals.css ou qualquer JSX/CSS que tenha cor, fonte, borda,
  sombra, hover, glow ou movimento. Ative mesmo que o pedido não mencione
  "design": estilizar um botão, ajustar espaçamento, escolher uma cor, escrever
  keyframes ou animar um elemento já caem aqui. Esta skill é o design system
  apenas — conteúdo, copy, dados de seções e config técnica vivem no BRIEFING.md.
---

# Mostima Design System

A identidade nasce da personagem **Mostima** (Arknights): operadora Caster,
atmosfera etérea e sombria, robe azul/branco, asas negras, olhos brilhantes,
associada às **rosas azuis** e ao "realizar o impossível". O portfolio deve ser
**poético no visual, técnico no conteúdo**. Tudo abaixo existe para sustentar
essa sensação — escuridão profunda iluminada por azul frio, brilho contido,
movimento lento. Quando estiver em dúvida sobre uma escolha visual, pergunte:
*isso parece uma rosa azul brilhando no escuro, ou parece um dashboard genérico?*

---

## Paleta de Cores

Fonte única de verdade. Definir como variáveis CSS em `src/styles/tokens.css` e
**sempre** referenciar via `var(--color-*)` no resto do código — nunca colar o
hex cru em componentes. Isso mantém a paleta trocável num só lugar.

```css
:root {
  --color-abyss:    #050609;    /* fundo principal — quase preto, leve azul */
  --color-night:    #0D0F1A;    /* superfícies / cards */
  --color-shadow:   #1A1F3D;    /* borders / hover states */
  --color-cobalt:   #2D4BCC;    /* accent primário — o robe da Mostima */
  --color-electric: #5B8CFF;    /* glow / destaques ativos */
  --color-frost:    #A8C8FF;    /* títulos / texto primário */
  --color-mist:     #D4E8FF;    /* texto secundário */
  --color-veil:     #FFFFFF0A;  /* superfícies translúcidas (alpha ~4%) */
}
```

**Como usar cada uma:**

| Token | Papel | Onde aparece |
|-------|-------|--------------|
| `--color-abyss` | fundo da página | `body`, fundos de seção |
| `--color-night` | superfície elevada | cards, painel do terminal, navbar |
| `--color-shadow` | borda em repouso | `border` padrão de cards e inputs |
| `--color-cobalt` | accent sólido | barras de progresso, glow do hover, links ativos |
| `--color-electric` | destaque vivo | borda no hover, cor das partículas, glow pulsante |
| `--color-frost` | texto primário | headings, nomes de projeto, labels fortes |
| `--color-mist` | texto secundário | parágrafos, descrições, legendas |
| `--color-veil` | vidro sutil | overlays translúcidos sobre fundo escuro |

A relação entre elas é uma **gradação de profundidade**: `abyss` (mais fundo) →
`night` → `shadow` sobem a superfície; `cobalt` → `electric` → `frost` → `mist`
sobem o brilho do azul. Respeite essa hierarquia: texto nunca usa as cores de
superfície, superfície nunca usa as cores de texto.

---

## Regras Proibidas

Estas existem para proteger a atmosfera. Quebrá-las faz o site parecer genérico.

- **NUNCA usar branco puro (`#fff`, `#ffffff`, `white`).** O branco puro queima a
  atmosfera etérea e mata o azul. Texto claro é **sempre** `--color-frost`
  (primário) ou `--color-mist` (secundário). O único `#FFFFFF` permitido é dentro
  de `--color-veil` (`#FFFFFF0A`), onde é quase totalmente transparente.
- **NUNCA usar preto puro (`#000`)** como fundo — o fundo é `--color-abyss`, que
  tem um leve tom azulado. Preto chapado parece um buraco morto, não a noite.
- **Nunca colar hex cru** em componentes para cores que já são tokens. Use
  `var(--color-*)`. Hex direto só para valores derivados com alpha (ex.
  `#2D4BCC40` no glow) que ainda não viraram token.
- **Nunca cores quentes** (vermelho, laranja, amarelo, verde) como accent. A
  paleta é monocromática azul-fria por design. Exceção: estados semânticos do
  terminal/status (ex. `[Em progresso]`) podem ter tinta sutil, mas sempre
  puxando para o frio.
- **Nunca animação rápida ou brusca.** Movimento é lento e flutuante (ver
  Animações). Nada de bounce, nada de ease agressivo.

---

## Tipografia

A tipografia carrega metade da personalidade. A regra de ouro: **fonte
monoespaçada técnica como assinatura, grotesca de caráter para o corpo** — nunca
uma sans neutra de template (Inter, Roboto, Arial, Helvetica). O texto deve
parecer escrito por alguém que vive no terminal, não gerado por um gerador de
landing page.

### Famílias

Duas famílias, carregadas via Google Fonts no `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
```

| Contexto | Fonte | Pesos |
|----------|-------|-------|
| Display / headings (h1–h6) | **JetBrains Mono** | 400 · 500 · 700 |
| Body / parágrafos | **Space Grotesk** | 400 · 500 |
| Labels / badges / terminal / kickers | **JetBrains Mono** | 400 |

**Por quê esse par:** JetBrains Mono (monoespaçada) é a assinatura — carrega o
tom técnico/hacker e dá peso aos títulos e ao terminal. **Space Grotesk**
substitui a Inter no corpo: é uma grotesca com personalidade — formas levemente
estranhas, contraste técnico, parente visual da mono — então o corpo conversa
com os títulos em vez de parecer um template. As duas juntas soam "engenharia
com alma", que é exatamente a Mostima: técnico no conteúdo, poético no visual.
Headings **sempre** em mono — é a marca; nunca troque por sans.

```css
:root {
  --font-display: 'JetBrains Mono', monospace;  /* headings — assinatura */
  --font-body:    'Space Grotesk', sans-serif;  /* corpo — com caráter */
  --font-mono:    'JetBrains Mono', monospace;  /* labels / terminal */
}
```

### Escala modular — Major Third (1.25)

Os tamanhos seguem uma **escala modular de razão 1.25** (Major Third) a partir de
uma base confortável de ~17px. Razão única = ritmo visual coerente; cada degrau é
perceptivelmente diferente do vizinho sem saltos bruscos. Tudo fluido com
`clamp()` para escalar com a viewport sem media queries.

```css
:root {
  /* base 1.0625rem ≈ 17px · razão 1.25 */
  --text-xs:   0.64rem;   /* badges, micro-labels */
  --text-sm:   0.8rem;    /* labels, kickers, terminal, legendas */
  --text-base: clamp(1rem, 0.95rem + 0.25vw, 1.0625rem);     /* corpo 16–17px */
  --text-md:   clamp(1.1rem, 1rem + 0.4vw, 1.25rem);         /* h3 / sub de card */
  --text-lg:   clamp(1.3rem, 1.1rem + 0.7vw, 1.5625rem);     /* destaques */
  --text-2xl:  clamp(1.8rem, 1.4rem + 1.8vw, 2.44rem);       /* h2 seção */
  --text-hero: clamp(3.2rem, 1.5rem + 8vw, 6.5rem);          /* h1 hero */

  /* line-heights — apertado em títulos, arejado no corpo */
  --lh-tight: 0.95;   /* h1 hero */
  --lh-snug:  1.1;    /* h2 / h3 */
  --lh-body:  1.6;    /* parágrafos */

  /* pesos */
  --weight-regular: 400;
  --weight-medium:  500;
  --weight-bold:    700;

  /* tracking — negativo nos títulos grandes (encorpa), positivo nos labels */
  --track-tight: -0.04em;  /* h1 */
  --track-snug:  -0.02em;  /* h2/h3 */
  --track-label:  0.12em;  /* kickers / labels mono em caixa alta */
}
```

### Hierarquia (quando usar cada degrau)

| Elemento | Token | Peso | Tracking | Line-height |
|----------|-------|------|----------|-------------|
| **h1 hero** (`ayato`) | `--text-hero` | 700 | `--track-tight` | `--lh-tight` |
| **h2 seção** | `--text-2xl` | 700 | `--track-snug` | `--lh-snug` |
| **h3 card / sub** | `--text-md` | 500 | `--track-snug` | `--lh-snug` |
| **body / parágrafo** | `--text-base` | 400 | normal | `--lh-body` |
| **kicker / índice** (`01 — sobre`) | `--text-sm` | 400 mono | `--track-label` | 1 |
| **label / badge** | `--text-xs` | 400 mono | `0.04em` | 1 |

- **h1** domina sozinho — presença máxima, degradê frio + halo (ver Hero). Nada
  mais na página chega perto do tamanho dele.
- **h2** é impactante mas **não compete** com o h1: fica 2–3 degraus abaixo na
  escala. Use o divisor hairline sob o título e o kicker mono acima para dar
  estrutura sem precisar de mais tamanho.
- **h3** é peso médio (500), legível, nunca grita.

### Capitalização — regras claras

A caixa é semântica aqui, não decorativa. Cada registro tem seu caso:

- **Títulos display (h1, h2)** → **sentence case: primeira letra maiúscula, resto
  minúsculo.** Ex.: `Uma mente orientada a sistemas`, `O que foi construído`.
  Mantém o tom calmo/poético (não é Title Case com toda palavra em maiúscula) mas
  com a primeira letra capitalizada para dar acabamento. Não force UPPERCASE em
  títulos longos em PT — pesa e quebra o tom etéreo.
- **`ayato`** → **sempre minúsculo.** Única exceção à regra acima: decisão de marca
  pessoal (assinatura), não um descuido.
- **Kickers, labels, badges, nav, status do terminal** (tudo em JetBrains Mono) →
  **UPPERCASE com `letter-spacing` positivo** (`--track-label`). É o registro
  técnico/etiqueta — caixa alta + tracking lê como "sistema", combina com a mono.
  Ex.: `01 — SOBRE`, `DISPONÍVEL`, `#crypto`.
- **Subtítulos e corpo** → **sentence case** normal. Legibilidade acima de estilo.

A tensão minúsculo-poético (títulos) × MAIÚSCULO-técnico (labels) é justamente o
contraste "poético no visual / técnico no conteúdo" que define a Mostima. Se um
dia quiser títulos em caixa alta, troque num só lugar adicionando
`text-transform` no `.section__title` — mas a recomendação é manter minúsculo.

### Regras rápidas

- Headings em `--font-display` (mono); corpo em `--font-body` (Space Grotesk).
- Tamanhos **sempre** via tokens `--text-*`, nunca `px`/`rem` cru em componente —
  mesma lógica das cores: escala trocável num lugar só.
- `clamp()` cuida do responsivo; evite media query só para tamanho de fonte.
- Texto claro continua `--color-frost` (primário) / `--color-mist` (secundário).

---

## Arte da Mostima

A arte da personagem tem **dois papéis distintos** — não confunda. O erro mais
comum é tratar toda imagem do mesmo jeito (wash faint em tudo): vira papel de
parede, sem hierarquia, e a identidade visual inteira sussurra. Um portfolio que
se destaca tem **poucos pontos de presença forte + atmosfera de apoio**, nunca
seis imagens fazendo a mesma coisa.

### Papel 1 — Wash de fundo (atmosfera)

Elemento decorativo de fundo. Sugere presença sem competir com o texto. É o papel
"ambiente": muitas seções podem ter, desde que **faint**.

```css
.mostima-art {
  position: absolute;
  mix-blend-mode: screen;   /* funde com --color-abyss em vez de colar por cima */
  opacity: 0.2;             /* faixa: 0.10 (full-bleed) a 0.18 (canto) */
  pointer-events: none;
  user-select: none;
}
```

- `mix-blend-mode: screen` por padrão (sobre o quase-preto abyss ≈ lighten; não
  some). Trocar p/ `lighten` só se algum caso sumir demais.
- Opacidade **0.10–0.18**. Full-bleed (atrás de seção) puxa p/ 0.10–0.12; canto
  recortado tolera 0.14–0.18 (área menor, menos competição).
- `pointer-events`/`user-select: none` sempre — é fundo.
- Bordas **desvanecem** com `mask-image` (linear/radial) — nunca borda rígida.

### Papel 2 — Feature (presença deliberada)

A personagem **aparece de verdade**, uma ou duas vezes no site no máximo. É um
statement, não wallpaper. Aqui o teto de 0.30 do wash **não se aplica** — feature
pode ir a **0.40–0.45**, porque é tratada como arte intencional e posicionada
onde **não disputa com o texto**.

O que diferencia feature de "wash forte demais" (e justifica furar o teto):

- **Tratamento frio/duotone:** `filter: saturate(1.15–1.25) contrast(1.05–1.1)` —
  recupera o azul do robe que o `screen` lava. Lê como arte, não foto colada.
- **Máscara cirúrgica:** a arte só tem força **onde não há texto** (ex.: faixa
  direita do hero a ~32%, sumindo até ~78%), então a legibilidade fica intacta
  mesmo a 0.42.
- **Entrada própria:** slide+fade no load (`translateX`/opacity, ~1.2s ease-out).

Exemplo (hero — a personagem surgindo das sombras na borda direita):

```css
.decor-art--hero {
  position: absolute; right: 0; top: 0; height: 108%;
  opacity: 0.42;
  object-fit: cover; object-position: top center;
  filter: saturate(1.25) contrast(1.08) brightness(0.96);
  mask-image: linear-gradient(to left, #000 32%, transparent 78%);
  pointer-events: none; user-select: none;
}
```

**Operator-card** (variante de feature emoldurada — estilo ficha Arknights):
moldura retangular (raio 10px), glow cobalto, hairline electric, ticks de canto,
brilho diagonal frio + scrim inferior, label mono (`OP — MSTM`). Use p/ retrato
pequeno (`small*`) quando quiser presença real em vez de um retratinho perdido.

### Curadoria — regras de ouro

- **No máximo 1–2 features** no site inteiro (ex.: hero + operator-card no About).
  Mais que isso e nenhuma é especial.
- **Uma imagem por seção, com razão.** Ligue o asset ao significado da seção
  (vertical sangrando do topo = subida/trilha; landscape full-bleed = horizonte
  no fecho; detalhe no canto = vigia silencioso). Atribuição aleatória se nota.
- **Não repita a personagem na mesma seção.** Se a seção já tem feature, não
  ponha wash junto — vira redundância muddy.
- **Tamanho por nome:** `banner*` = landscape (hero feature ou section wash);
  `normal*` = vertical decorativo (canto wash); `small*` = detalhe ≤120px (operator
  ou `detail`). Nunca estique um `small` p/ preencher área grande.
- Assets em `/public/images/*.webp`. Otimização/formato: decisão técnica (BRIEFING).

---

## Rosa Azul (SVG animado)

O **símbolo central** do portfolio. Componente `BlueRose.tsx`, SVG animado com
Framer Motion. Tagline associada: `a rosa azul · realizar o impossível`.

**Onde aparece:**
- No hero, como ícone-assinatura.
- Como **separador sutil entre seções** (menor, mais discreto).

**Animação:**
- **Pétalas abrindo** suavemente no load — Framer Motion `initial` → `animate`
  (ex. `initial={{ scale: 0.8, opacity: 0 }}` → `animate={{ scale: 1, opacity: 1 }}`
  com pétalas escalonadas).
- **Brilho pulsante em loop** contínuo:
  - `opacity: 0.6 → 1.0`
  - `scale: 0.98 → 1.02`
  - loop infinito, `repeatType: 'reverse'`, easing suave (ex. `easeInOut`),
    duração lenta (~3–4s por ciclo).

**Cor:** desenhada nos azuis da paleta — traço/preenchimento em `--color-electric`
e `--color-cobalt`, glow em `--color-electric`. Nada de outras cores na rosa.

---

## Partículas

Poeira/estrelas azuis flutuando no hero — a "atmosfera etérea". Componente
`Particles.tsx` (CSS keyframes ou canvas).

**Limites rígidos — respeitar para performance e sutileza:**
- **Máximo 30 elementos.** Mais que isso vira ruído e pesa.
- **Opacidade 0.3–0.4.** Sutil; nunca chamativo.
- **Cor:** `#5B8CFF` (`--color-electric`) **com blur** — borda macia, não pontos
  duros.
- **Tamanho variado:** 1px a 3px.
- **Movimento:** lento e flutuante. Deriva suave, sem trajetória óbvia nem
  velocidade perceptível. Sensação de poeira suspensa, não de chuva.

Se em dúvida entre "mais visível" e "mais sutil", escolha sutil — as partículas
são ambiente, não foco.

---

## Cards

Padrão para cards de projeto, stat cards e qualquer superfície elevada.

```css
.card {
  background: var(--color-night);
  border: 1px solid var(--color-shadow);
  transition: all 0.3s ease;
}

/* hover */
.card:hover {
  box-shadow: 0 0 20px #2D4BCC40;   /* glow cobalto, alpha 40 (~25%) */
  border-color: var(--color-electric);
  transform: translateY(-2px);
}
```

**Anatomia:**
- **Fundo:** `--color-night`.
- **Borda em repouso:** `1px solid --color-shadow`.
- **Hover:** glow azul (`box-shadow: 0 0 20px #2D4BCC40`) + borda sobe para
  `--color-electric` + leve elevação (`translateY(-2px)`).
- **Transition:** `all 0.3s ease` — o glow e a elevação entram juntos e suaves.

O glow no hover é a rosa azul "acendendo" ao toque. Mantenha o raio (20px) e o
alpha (`40`) — glow forte demais parece neon, fraco demais não aparece.

---

## Animações (princípios gerais)

- **Scroll reveals:** toda seção entra com `opacity: 0 → 1` + `translateY: 20px → 0`.
  Framer Motion `whileInView` com `once: true` (anima uma vez, não repete a cada
  scroll). Cards dentro de uma seção: **delay escalonado de 0.1s** entre cada,
  criando cascata.
- **Tudo lento e suave.** Easing `ease`/`easeInOut`, durações generosas. O site
  respira; não pisca nem salta. Sem bounce, sem spring agressivo.
- **Glow e pulso** são os recursos de destaque — preferir intensificar brilho a
  mover/redimensionar bruscamente.

---

## Checklist rápido antes de entregar um componente visual

- [ ] Nenhum `#fff` / `#000` / `white` / `black` puro no código.
- [ ] Cores via `var(--color-*)`, não hex cru (exceto alphas derivados tipo `#2D4BCC40`).
- [ ] Headings em JetBrains Mono, body em Space Grotesk; tamanhos via tokens `--text-*`.
- [ ] Texto claro é `--color-frost` ou `--color-mist`.
- [ ] Fundos usam a gradação `abyss → night → shadow`.
- [ ] Hover de card tem glow `0 0 20px #2D4BCC40` + borda `--color-electric` + `translateY(-2px)`.
- [ ] Animações lentas e suaves; partículas ≤30 e opacidade ≤0.4.
- [ ] Arte da Mostima: wash 0.10–0.18 OU feature 0.40–0.45 (com duotone+máscara); 1–2 features no site todo; `pointer-events`/`user-select: none`.
```