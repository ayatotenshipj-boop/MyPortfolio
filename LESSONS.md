# Lições — Portfolio Mostima

Erros e decisões aprendidas durante o dev. Consultar antes de refazer algo.

## Blend-mode da arte Mostima: `screen` (não `overlay`)
Decisão da Fase 4. O fundo é `--color-abyss` (#050609, quase preto).
- `screen` clareia conforme a luminância da arte → a personagem "flutua" como
  brilho etéreo sobre o escuro. Integra bem.
- `overlay` vira praticamente `multiply` nas regiões escuras (a maior parte de
  uma imagem sobre fundo quase preto) → a arte some, sobra só uns brancos
  estourados. Fica muddy.
Sobre fundo escuro, **screen** é a escolha. Mantido em `DecorArt.css`.

## Pipeline de imagens
- Origem: `~/Documentos/MostimaPort/images/*.jpg` (criada fora do repo).
- Convertidas p/ `public/images/*.webp` com ImageMagick:
  `magick in.jpg -resize '1920x1920>' -quality {72|82} out.webp`
  (q72 p/ banners 1920×1080; q82 p/ as menores). Maior resultado: 134KB (<300KB).
- Vite só serve `public/` na raiz da URL — imagens precisam estar em
  `public/images/`, não na raiz do projeto. Vite copia p/ `dist/images/` no build.
- Regras de nome (BRIEFING) via `DecorArt`:
  - `banner*` → landscape full-width → `variant="hero"` (lateral hero) ou `"section"` (bg de seção)
  - `normal*` → enfeite casual → `variant="corner"`
  - demais → arte vertical secundária

## Partículas: gerar fora do render
`Math.random()` dentro de `useMemo` quebra a regra `react-hooks/purity` (React 19).
Solução: gerar o array de partículas no escopo do módulo (uma vez, na carga),
não no corpo do componente. Vale p/ qualquer valor aleatório "fixo na montagem".

## Cursor per-char no terminal
O `<input>` real tem `caret-color: transparent` e a largura acompanha o texto
(`width: ${input.length}ch`), então o bloco piscante (CSS `step-end`) fica colado
ao último caractere. Sem isso, com `flex: 1`, o cursor ficava jogado no fim da linha.

## Acessibilidade
`@media (prefers-reduced-motion: reduce)` em globals.css zera animações, pulsos,
deriva de partículas e reveals. Adicionar sempre que entrar movimento novo.
