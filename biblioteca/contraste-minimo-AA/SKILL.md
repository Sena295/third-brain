---
name: contraste-minimo-AA
description: Audita uma tela ou paleta contra os mínimos WCAG AA e reporta os pares que falham com correção sugerida. Use como verificação final de acessibilidade cromática antes de entregar.
---

# Contraste mínimo AA

Esta é a checagem, não a decisão. A decisão de paleta é `contraste-acessivel`; aqui você audita o que já existe e devolve uma lista de correções.

## Auditoria

Para cada par cor-de-frente / fundo-real renderizado, registre:

| Onde | Frente | Fundo | Razão | Exigido | Passa |
|---|---|---|---|---|---|

Exigido: 4.5:1 texto normal; 3:1 texto grande (≥24px, ou ≥18.66px bold); 3:1 ícone, borda de controle e focus ring.

Cubra: texto de corpo, texto muted, links, placeholder, label, texto em botão primário/secundário/destrutivo, badge, texto sobre imagem, borda de input, focus ring, ícone informativo, texto de gráfico e legenda. Nos **dois temas**.

## Correção

- Ajuste o token, nunca o componente. Veja `tokens-de-cor`.
- Subir/descer um degrau da rampa resolve a maioria dos casos. Veja `paleta-por-hue`.
- Se a cor de marca não passa como fundo de botão, ela vira cor de borda/texto e o botão usa o degrau escuro dela. Não force.
- Texto sobre imagem: scrim sólido, não `opacity` no texto.
- Onde AA for tecnicamente isento (texto desabilitado, logo), garanta uma segunda pista além da cor.

## Automação

Rode `axe`, Lighthouse ou o painel de acessibilidade do DevTools na página inteira e trate cada finding de contraste como bug, não como sugestão.

## Saída

Lista dos pares reprovados, cada um com o valor atual, o valor proposto e o token a mudar.
