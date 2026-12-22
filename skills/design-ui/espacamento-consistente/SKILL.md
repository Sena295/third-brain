---
name: espacamento-consistente
description: Aplica uma escala de espaçamento baseada em 4 e 8px, eliminando valores arbitrários de margin e padding. Use ao construir componentes e páginas, ou ao corrigir layouts com espaçamentos inconsistentes.
---

# Espaçamento consistente

Todo espaço do projeto sai de uma escala fechada. Valor aleatório é o rastro mais visível de layout improvisado.

## A escala

`0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (px) → tokens `space-0` a `space-11`.

Abaixo de 16 os passos são de 4 (ajuste fino dentro de componente); acima, saltam (separação entre blocos). É por isso que a escala não é linear.

## Regras

- `13px`, `18px`, `30px` não existem. Se o design pede, arredonde para o degrau vizinho — ninguém vai notar, e o sistema sobrevive.
- Use `gap` em flex e grid em vez de margens em filhos. Margem em filho vaza e colapsa.
- Espaçamento interno (padding do card) e externo (gap entre cards) vêm da mesma escala, mas raramente do mesmo degrau: interno menor que externo, senão os cards se fundem.
- Proximidade = relação. Elementos relacionados ficam mais perto entre si do que do grupo vizinho. Essa é a regra que mais organiza layout, mais que qualquer borda.
- Espaçamento entre seções: 64–128px desktop, 40–64px mobile. Seção sem respiro vira parede.
- Raio de borda também é escala: `4, 8, 12, 16, full`. E é coerente — card 12 com botão 8 dentro, nunca o contrário.

## Checagem

`grep -oE '(margin|padding|gap)[^;]*: *[0-9]+px'` e confira cada valor contra a escala. Qualquer sobra é dívida de layout.
