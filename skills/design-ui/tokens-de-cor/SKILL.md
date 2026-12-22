---
name: tokens-de-cor
description: Define uma paleta fechada de 4 a 6 cores nomeadas como tokens semânticos, em vez de hex soltos pelo CSS. Use ao começar qualquer projeto visual ou quando as cores estiverem espalhadas e inconsistentes.
---

# Tokens de cor

Cor sem sistema é o cheiro número um de IA. A regra é simples: nenhum hex aparece fora do arquivo de tokens.

## Estrutura

Duas camadas, sempre nessa ordem:

1. **Primitivas** — a paleta crua, nomeada pelo que é: `--brand-500`, `--neutral-900`, `--red-600`. 4 a 6 famílias, no máximo.
2. **Semânticas** — o que a cor significa na UI: `--bg`, `--surface`, `--text`, `--text-muted`, `--border`, `--accent`, `--danger`. Componentes só usam esta camada.

Componente que lê primitiva direto quebra o dark mode. Veja `tema-claro-escuro`.

## Regras

- Uma cor de acento só. Veja `cor-de-acento`.
- Neutros não são cinza puro: puxe-os para o hue da marca (cinza levemente quente ou frio). Cinza `#808080` é o cinza de ninguém.
- Toda cor de texto passa por `contraste-acessivel` antes de entrar na lista.
- Estados (hover, focus, disabled, erro) são tokens derivados, não valores novos. Veja `estados-de-cor`.
- Gradiente não é token de cor. Se houver um, é decisão de `elemento-assinatura`, e é um só.

## Entrega

Um arquivo (`tokens.css`, `theme.ts` ou `@theme` do Tailwind v4) com as duas camadas e um comentário por token semântico dizendo onde usar.

## Checagem

`grep -rE '#[0-9a-fA-F]{3,8}'` fora do arquivo de tokens. Resultado tem que ser zero.
