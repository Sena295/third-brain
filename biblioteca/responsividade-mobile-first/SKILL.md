---
name: responsividade-mobile-first
description: Constrói layout partindo do mobile e ampliando por breakpoints, com alvos de toque e tipografia adequados. Use ao implementar qualquer layout ou ao corrigir telas quebradas em telas pequenas.
---

# Responsividade mobile-first

Comece na tela pequena. Ampliar é fácil; espremer um layout de desktop é o que produz aquele mobile empilhado sem hierarquia.

## Regras

- CSS parte do mobile; `@media (min-width: …)` adiciona. Nunca `max-width` como base.
- Breakpoints pelo conteúdo, não pelo aparelho: quando a linha passa de 75 caracteres ou o card fica estreito demais, quebre. 3–4 breakpoints bastam (640, 768, 1024, 1280).
- Prefira intrínseco a breakpoint: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`, `clamp()` para tipografia e padding, `flex-wrap`. Metade dos media queries some.
- Alvo de toque mínimo 44×44px, com 8px de folga entre alvos.
- Nada de hover como único caminho: em touch não existe hover. Veja `estados-de-cor`.
- Ordem visual = ordem no DOM. Reordenar com `order`/`grid-area` quebra a navegação por teclado e leitor de tela. Veja `semantica-e-aria`.
- Trate os extremos: `320px` de largura e zoom de 200% ainda precisam funcionar (é requisito de acessibilidade).
- `dvh` em vez de `vh` para telas com barra de navegador; `env(safe-area-inset-*)` em iOS.
- Imagens com `srcset`/`sizes` e `aspect-ratio` fixo para não pular layout (CLS).

## Checagem

Teste em 320, 390, 768, 1024 e 1440. Nenhuma dessas larguras pode gerar scroll horizontal — nem por um pixel.
