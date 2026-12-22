---
name: densidade-e-respiro
description: Calibra whitespace intencional e densidade de informação para telas legíveis, especialmente dashboards e listas. Use quando a interface estiver sufocada ou esparsa demais, ou ao projetar telas com muito dado.
---

# Densidade e respiro

Whitespace não é sobra, é decisão. E densidade não é defeito: um dashboard usado o dia inteiro **precisa** ser denso — o que ele não pode ser é indistinto.

## Regras

- Escolha a densidade pelo uso: consulta rápida e uso profissional → denso (linhas de 32–40px, padding 8–12); marketing e onboarding → arejado (padding 24–48).
- Densidade se sustenta com hierarquia, não com espaço. Em tela densa, use peso, cor e alinhamento para separar. Veja `hierarquia-visual`.
- Respiro concentrado vale mais que respiro distribuído: dê 64px entre grupos e 8px dentro deles, em vez de 24px em tudo.
- Whitespace ao redor do elemento primário é o jeito mais barato de destacá-lo — mais que cor.
- Em tabela: zebra **ou** borda, nunca as duas. E sempre com `numeros-tabulares`.
- Ofereça alternância de densidade (compacto/confortável) quando o usuário fica horas na tela.
- Margem lateral de página nunca some no mobile: 16px mínimo.

## Sinais de erro

Sopa de dados (tudo com o mesmo peso e espaçamento), ilhas flutuantes (blocos sem relação por proximidade), e o "card dentro de card dentro de card" — que é falta de hierarquia disfarçada de organização.

## Checagem

Cronometre: em 3 segundos, dá para achar o número mais importante da tela? Se não, o problema é densidade sem hierarquia.
