---
name: escala-tipografica
description: Definir uma escala de tamanhos, pesos e tracking tipográfico como tokens, em vez de escolher px avulso por elemento. Use ao montar o sistema visual de um projeto ou quando os tamanhos de texto estiverem inconsistentes.
---

# Escala tipográfica

Tamanho de texto não se escolhe por elemento. Escolhe-se uma escala, e cada elemento recebe um degrau dela.

## Montar a escala

Comece pelo corpo (16px em web, 15–16 em app denso) e multiplique por uma razão constante:

- **1.200 (menor terça)** — UI densa, dashboard. Degraus próximos, muita informação.
- **1.250 (terça maior)** — padrão seguro para produto.
- **1.333 (quarta)** — site de marketing, editorial.
- **1.500+** — só com poucos níveis, senão o topo fica absurdo.

Arredonde para inteiros e congele. Exemplo em 1.25 a partir de 16: `12 / 14 / 16 / 20 / 25 / 31 / 39 / 49`.

## Tokens

```css
:root {
  --text-xs: 0.75rem;  --text-sm: 0.875rem; --text-base: 1rem;
  --text-lg: 1.25rem;  --text-xl: 1.563rem; --text-2xl: 1.953rem;
  --text-3xl: 2.441rem; --text-4xl: 3.052rem;
}
```

Se um elemento precisa de um tamanho fora da escala, a escala está errada ou o elemento está errado. Resolva um dos dois — não adicione o valor solto.

## Peso e tracking andam com o tamanho

Não são independentes:

- **Quanto maior, mais apertado.** Título 48px pede `letter-spacing: -0.02em` a `-0.03em`. Texto 16px, `0`. Texto 12px em caixa alta, `+0.06em`.
- **Quanto maior, menos peso é preciso.** Um display 48px em 600 tem mais presença que um 32px em 800. Peso pesado em tamanho grande vira borrão.
- Máximo 3 pesos no projeto inteiro (ex.: 400 / 500 / 700). Mais que isso ninguém percebe e o download cresce.

## Fluido, sem exagero

Para tamanhos grandes, `clamp()` evita título gigante no mobile:

```css
--text-4xl: clamp(2rem, 1.2rem + 3vw, 3.05rem);
```

Só nos degraus de cima. Corpo de texto fluido prejudica leitura — deixe fixo.

Relacionado: [[hierarquia-de-titulos]], [[ritmo-vertical]], [[espacamento-consistente]]
