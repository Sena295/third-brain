---
name: estados-de-cor
description: Deriva cores de hover, active, focus, disabled, selected e erro a partir dos tokens base, de forma sistemática. Use ao construir componentes interativos ou quando os estados estiverem inventados caso a caso.
---

# Estados de cor

Estado não é cor nova. É transformação previsível do token base.

## Derivação

Defina a regra uma vez e aplique a todos os componentes:

- **hover**: 1 degrau mais escuro no tema claro, 1 mais claro no escuro (ou overlay 6% do texto sobre a superfície).
- **active/pressed**: 2 degraus, mais o feedback de escala/sombra. Sem transição na entrada do pressed — resposta imediata.
- **focus-visible**: anel do token de acento, 2px, com 2px de offset. Nunca só mudança de cor de fundo. Veja `foco-visivel-por-teclado`.
- **selected**: fundo do acento a 8–12% de opacidade + borda ou texto no acento sólido.
- **disabled**: opacidade 0.5 no conjunto **ou** tokens `--text-disabled`/`--bg-disabled` — escolha um dos dois e nunca misture. Cursor `not-allowed` e `aria-disabled`.
- **erro / sucesso / aviso**: token semântico + ícone + texto. Nunca só a borda vermelha. Veja `mensagens-de-erro-especificas`.

## Regras

- Hover só em dispositivo com ponteiro: `@media (hover: hover)`. Em touch, hover grudado é bug.
- Todo estado interativo precisa manter contraste AA — inclusive hover. Veja `contraste-acessivel`.
- A mesma derivação vale nos dois temas, com os tokens trocados. Veja `tema-claro-escuro`.
- Transição de 120–180ms em `background` e `border`, nunca em `all`. Veja `easing-e-timing`.

## Checagem

Navegue a tela inteira só de Tab e depois só de mouse. Todo elemento clicável responde? Todo estado é distinguível sem cor?
