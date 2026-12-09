---
name: tema-claro-escuro
description: Implementa light e dark mode com tokens semânticos que trocam de valor, incluindo a opção "sistema". Use ao adicionar dark mode, ao corrigir um tema quebrado, ou ao montar tokens de um novo projeto.
---

# Tema claro e escuro

Dark mode não é inverter. É um segundo conjunto de valores para os mesmos nomes.

## Implementação

- Defina a paleta **clara completa** em `:root` puro. Nenhuma cor pode ter sua única definição dentro de media query ou `[data-theme]`.
- Redefina só os tokens semânticos em dois lugares: `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }` e `:root[data-theme="dark"] { … }`. Assim o toggle vence nos dois sentidos e o padrão "sistema" funciona.
- Três estados: claro, escuro, sistema. O padrão é sistema.
- `color-scheme: light dark` no root para scrollbar e controles nativos acompanharem.
- `<body>` sempre com background de token explícito. Fundo transparente empresta a cor do host.

## Ajustes que o dark mode exige

- Escuro não é preto puro. Use `#0b0d10`–`#14171c` com o hue da marca. Preto absoluto com texto branco cansa a vista.
- Elevação no claro é sombra; no escuro é superfície mais clara. Sombra some no escuro.
- Cores saturadas vibram no escuro: baixe o chroma e suba o L do acento. Veja `paleta-por-hue`.
- Imagens e ilustrações podem precisar de variante ou de `filter: brightness(.9)`.
- Revalide todo par de cor em `contraste-acessivel` — os dois temas.
- Sem flash: aplique o tema num script inline no `<head>`, antes da pintura.

## Checagem

Alterne os dois temas em cada tela. Qualquer elemento que sumir, brilhar demais ou manter cor fixa está lendo primitiva em vez de token semântico.
