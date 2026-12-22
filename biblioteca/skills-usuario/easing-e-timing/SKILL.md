---
name: easing-e-timing
description: Escolher curvas e durações de animação que pareçam naturais, com tokens em vez de valores avulsos. Use ao escrever qualquer transição ou animação, e ao corrigir movimento que parece lento, robótico ou elástico demais.
---

# Easing e timing

Duração errada e curva errada são a diferença entre "polido" e "engasgado". Ambos se resolvem com poucos tokens.

## Duração

Movimento na tela imita movimento físico: **quanto maior a distância e o objeto, mais lento**.

| O que | Duração |
|---|---|
| Feedback de estado (hover, cor, press) | **80–150ms** |
| Elemento pequeno entrando (tooltip, checkbox, toast) | **150–200ms** |
| Modal, drawer, painel | **200–300ms** |
| Transição de página inteira | **300–400ms** |
| Saída de qualquer coisa | ~70% da entrada |

Abaixo de ~80ms o olho não percebe transição, percebe salto — o que é ótimo para press. Acima de ~400ms qualquer coisa começa a parecer lentidão do sistema. **Se está na dúvida, encurte.** Interface rápida quase nunca é criticada.

## Curvas

Só três importam, e nenhuma delas é `ease` (o default do CSS, que é anêmico) nem `linear`:

```css
--ease-out:  cubic-bezier(0, 0, 0.2, 1);      /* entra, aparece, expande */
--ease-in:   cubic-bezier(0.4, 0, 1, 1);      /* sai, desaparece */
--ease-both: cubic-bezier(0.4, 0, 0.2, 1);    /* move de A para B, ambos na tela */
```

Regra: **`ease-out` para quase tudo que o usuário provoca.** Ele começa rápido, então a resposta parece imediata, e desacelera ao chegar, então parece física.

`linear` só para rotação contínua de spinner e barra de progresso indeterminada.

## Spring e bounce

Curva elástica (`overshoot`) tem lugar: gesto direto, drag-and-drop, algo que "encaixa". Fora disso, dá ar de brinquedo — e aplicada em tudo é sinal claro de motion sem critério ([[motion-com-restricao]]).

Se usar spring, use uma física só no projeto inteiro. Em CSS moderno: `linear()` gerado, ou uma biblioteca com parâmetros fixos em token.

## Tokens

```css
:root {
  --dur-instant: 80ms;  --dur-fast: 150ms;
  --dur-base: 220ms;    --dur-slow: 320ms;
  --ease-out: cubic-bezier(0,0,.2,1);
  --ease-in:  cubic-bezier(.4,0,1,1);
}
```

Nenhum componente escreve `300ms` na mão. Isso também faz [[reduced-motion]] funcionar em um lugar só.

## Detalhes

- **Nunca `transition: all`.** Anima coisas que você não previu e custa performance. Liste as propriedades.
- Anime só `transform` e `opacity`. `filter` e `clip-path` são aceitáveis com moderação.
- Escalonamento (stagger) de lista: 20–40ms entre itens, no máximo 5 ou 6 itens — depois disso vira espera.
- Delay antes de entrada é quase sempre erro. Delay antes de **saída** de tooltip é acerto (evita piscar ao passar o mouse de raspão).

Relacionado: [[transicoes-de-estado]], [[motion-com-restricao]], [[microinteracoes-com-proposito]]
