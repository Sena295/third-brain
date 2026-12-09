---
name: escala-tipografica
description: Define uma type scale com tamanhos, pesos e tracking em tokens, em vez de tamanhos avulsos por componente. Use ao montar o sistema tipográfico de um projeto ou quando os tamanhos de texto estiverem inconsistentes.
---

# Escala tipográfica

Uma escala fechada, nomeada e finita. Todo texto do produto sai de um degrau da escala; se algo não cabe, o degrau é que está errado.

## Regras

- Escolha uma razão e siga: 1.2 (denso, dashboard), 1.25 (padrão), 1.333 ou 1.5 (editorial, poucos níveis). Não misture razões.
- 6 a 8 degraus bastam: `xs, sm, base, lg, xl, 2xl, 3xl, display`. Mais que isso vira tamanho aleatório com nome bonito.
- Tamanho não vem sozinho. Cada degrau carrega três valores: `font-size`, `line-height` (veja `ritmo-vertical`) e `letter-spacing`.
- Tracking inverso ao tamanho: display grande pede tracking negativo (-0.02em a -0.04em); texto pequeno e caixa-alta pedem positivo (+0.02em a +0.08em). Corpo fica em 0.
- Peso é hierarquia, não decoração. Defina quais pesos existem (ex.: 400, 500, 700) e proíba o resto.
- Em UI, use `rem`. Fluid type com `clamp()` só nos degraus de display.

## Entrega

Tokens CSS ou config do Tailwind, com os degraus nomeados por função quando fizer sentido (`--text-body`, `--text-title`), não só por tamanho. Documente qual degrau usar em que caso.

## Checagem

Faça grep dos `font-size` do projeto: todo valor tem que bater com um degrau. Qualquer `font-size: 17px` solto é dívida.
