---
name: hierarquia-visual
description: Define para onde o olho vai primeiro, segundo e terceiro numa tela, usando tamanho, peso, cor, contraste e posição. Use ao compor qualquer tela, ou quando tudo parece competir pela atenção.
---

# Hierarquia visual

Antes de estilizar, responda: qual é o **um** elemento que a pessoa deve ver primeiro? Se você não consegue responder, o usuário também não.

## Método

1. Liste os elementos da tela e ordene por importância real (o que faz o usuário avançar), não por importância política.
2. Atribua três níveis: **primário** (1 elemento), **secundário** (2–3), **terciário** (o resto).
3. Cada nível se distingue por pelo menos dois eixos:
   - **Tamanho** — o salto tem que ser óbvio (1.5× ou mais), não 2px.
   - **Peso** — 700 contra 400 diz mais que 600 contra 500.
   - **Cor/contraste** — texto pleno vs. `--text-muted`. Veja `tokens-de-cor`.
   - **Espaço** — isolamento é o recurso mais forte e o menos usado.
   - **Posição** — topo-esquerda e centro da primeira dobra ganham por padrão.
4. Rebaixe ativamente o terciário. Hierarquia se cria tanto abaixando o resto quanto levantando o principal.

## Erros comuns

- Três CTAs do mesmo tamanho e cor. Veja `botoes-e-acoes`.
- Tudo em negrito: negrito em tudo é negrito em nada.
- Card com borda, sombra, fundo e ícone colorido ao mesmo tempo — quatro sinais para uma coisa.

## Checagem

Desfoque o print a 12px. Deve restar uma mancha dominante clara. Se restam cinco manchas iguais, não há hierarquia.
