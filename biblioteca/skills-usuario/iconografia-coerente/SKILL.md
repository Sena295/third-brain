---
name: iconografia-coerente
description: Escolher e usar um conjunto de ícones de família única, com peso, grid e semântica consistentes. Use ao adicionar ícones a uma interface ou ao corrigir iconografia misturada de várias fontes.
---

# Iconografia coerente

Ícone de biblioteca diferente ao lado do outro é como fonte diferente no meio da frase. Todo mundo sente, poucos identificam.

## Uma família só

Escolha uma e não misture:

| Conjunto | Caráter |
|---|---|
| Lucide | linha 2px, neutro, enorme cobertura — o mais seguro |
| Phosphor | 6 pesos, incluindo fill e duotone; ótimo se precisa de variação |
| Radix Icons | 15px, minimalista, casa com [[shadcn-ui]] |
| Heroicons | dois pesos, arredondado, mais amigável |
| Tabler | linha fina, muito completo |

Se faltar um ícone, **desenhe no mesmo grid e peso** da família — não puxe de outra biblioteca.

## Consistência técnica

- **Um grid** (16, 20 ou 24px) para todos. Misturar tamanhos de grid gera pesos ópticos diferentes.
- **Uma espessura de traço.** 1.5px ou 2px, e ela não escala junto com o tamanho: use `vector-effect: non-scaling-stroke` ou ajuste manualmente.
- `currentColor` no `stroke`/`fill`, sempre. Ícone com cor hardcoded quebra em [[tema-claro-escuro]].
- Alinhamento **óptico**, não matemático: ícone ao lado de texto se alinha pelo peso visual, não pelo bounding box. Quase sempre pede 1px de ajuste.
- Tamanho relativo ao texto: `1em` a `1.25em` funciona melhor que px fixo.

## Semântica

- **Um significado por ícone, um ícone por significado.** Se a lupa é buscar, ela nunca é "detalhes".
- Use as convenções estabelecidas: lupa=buscar, engrenagem=configurações, lixeira=excluir, `+`=criar. Reinventar aqui não é personalidade, é atrito.
- **Ícone sozinho quase nunca comunica.** Estudos e prática mostram que só um punhado é universalmente entendido. Se a ação é importante, ponha texto ao lado.
- Ícone sem texto exige `aria-label` + tooltip. Ver [[semantica-e-aria]].
- Ícone puramente decorativo: `aria-hidden="true"`, sempre.

## Onde não usar

- Um ícone genérico no topo de cada card de feature. É o clichê visual mais forte de landing gerada — e nenhum deles significa nada. Ver [[composicao-de-hero]].
- Emoji como ícone de UI. Renderiza diferente em cada sistema e não aceita `currentColor`.
- Ícone para "encher espaço".

Relacionado: [[voz-visual-da-marca]], [[semantica-e-aria]], [[botoes-e-acoes]]
