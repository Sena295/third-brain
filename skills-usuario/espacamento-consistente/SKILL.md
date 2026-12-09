---
name: espacamento-consistente
description: Usar uma escala fechada de espaçamento (base 4 ou 8) em vez de valores arbitrários em padding e margin. Use ao construir qualquer componente ou layout, e ao revisar código com números mágicos de espaçamento.
---

# Espaçamento consistente

`padding: 13px` é o defeito mais barato de detectar e o que mais entrega trabalho não sistematizado.

## A escala

Base 4, com os degraus úteis nomeados:

```css
--space-1: 0.25rem;  /*  4 */   --space-6:  1.5rem;  /* 24 */
--space-2: 0.5rem;   /*  8 */   --space-8:  2rem;    /* 32 */
--space-3: 0.75rem;  /* 12 */   --space-12: 3rem;    /* 48 */
--space-4: 1rem;     /* 16 */   --space-16: 4rem;    /* 64 */
--space-5: 1.25rem;  /* 20 */   --space-24: 6rem;    /* 96 */
```

Os degraus crescem: perto de zero você precisa de precisão fina, longe você precisa de saltos grandes. Escala linear (4, 8, 12, 16, 20, 24, 28…) dá degraus indistinguíveis no topo.

**Regra:** todo `padding`, `margin` e `gap` sai daqui. Exceções legítimas: `1px` de borda, alinhamento ótico de ícone, e `-0.5px` para hairline. Todas comentadas.

## Proximidade comunica

Espaço é o principal instrumento de agrupamento. Lei de Gestalt aplicada:

- Rótulo e seu campo: `--space-2`
- Itens dentro de um grupo: `--space-3` a `--space-4`
- Entre grupos: `--space-6` a `--space-8`
- Entre seções da página: `--space-16` a `--space-24`

**O espaço entre grupos precisa ser claramente maior que o espaço dentro do grupo** — pelo menos 2×. Se for parecido, o olho não separa e a tela vira sopa.

Erro clássico: rótulo mais perto do campo de cima do que do campo dele. Aí o formulário inteiro lê errado.

## Onde a inconsistência nasce

- **Margens que colapsam.** Prefira `gap` em flex/grid e `margin-top` só numa direção. Evite margin em dois sentidos disputando.
- **Componente que traz a própria margem externa.** Componente controla o padding interno; **o pai** controla o espaço entre filhos, com `gap`.
- **Empilhamento genérico:**
  ```css
  .stack > * + * { margin-top: var(--space, 1rem); }
  ```
  Uma regra, e o container define `--space`.

## Padding interno consistente

Um card com `padding: 24px` em cima e `20px` embaixo parece errado sem que se saiba por quê. Padding igual nos quatro lados por padrão; se variar, que seja proporção clara (horizontal = 1.5× vertical em botão, por exemplo).

Compensação ótica: texto tem espaço interno nas próprias métricas, então um bloco de texto num card muitas vezes precisa de **menos** padding embaixo. Ajuste só se olhar torto — e então comente.

Relacionado: [[grid-de-12-colunas]], [[densidade-e-respiro]], [[ritmo-vertical]]
