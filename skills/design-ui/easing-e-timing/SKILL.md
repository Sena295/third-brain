---
name: easing-e-timing
description: Escolhe curvas e durações que parecem naturais e as padroniza em tokens de motion. Use ao implementar qualquer animação ou ao corrigir movimento que parece lento, robótico ou elástico demais.
---

# Easing e timing

Duas coisas denunciam animação amadora: `linear` e `0.3s` em tudo.

## Durações

| Caso | Duração |
|---|---|
| Hover, foco, mudança de cor | 100–150ms |
| Entrada de elemento pequeno (tooltip, dropdown) | 150–200ms |
| Modal, drawer, painel | 200–300ms |
| Transição de página / elemento grande | 300–450ms |
| Saída | ~70% da entrada |

Quanto maior a distância percorrida e o elemento, maior a duração. Elemento pequeno com 400ms parece travado; painel inteiro com 100ms parece um corte.

## Curvas

- **Saída de tela / desaparecer**: `ease-in` — acelera saindo.
- **Entrada em tela**: `ease-out` — chega rápido e desacelera. É a curva mais usada e a mais segura.
- **Movimento entre dois pontos na tela**: `ease-in-out`.
- Padrões bons: `cubic-bezier(0.2, 0, 0, 1)` (entrada firme), `cubic-bezier(0.4, 0, 0.2, 1)` (padrão), `cubic-bezier(0.32, 0.72, 0, 1)` (com peso).
- `linear` só para rotação contínua de loading e mudança de opacidade pura.
- Spring (rigidez/amortecimento) para arrastar e gestos, onde o movimento continua o do dedo. Fora disso, quique é ruído.

## Regras

- Tokens: `--dur-fast`, `--dur-base`, `--dur-slow`, `--ease-out`, `--ease-in-out`. Nada de valor solto no componente.
- Nunca `transition: all`. Liste as propriedades.
- Delays acumulados em lista (stagger): 20–40ms por item, e no máximo ~6 itens; depois disso, todo o resto entra junto.
- Sempre com `reduced-motion` tratado.

## Checagem

Grave a tela e assista em 0.25×. O movimento chega e assenta, ou ele para de repente e derrapa?
