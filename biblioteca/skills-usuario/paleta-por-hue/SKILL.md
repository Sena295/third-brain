---
name: paleta-por-hue
description: Derivar uma paleta inteira a partir de uma cor de marca usando OKLCH, em vez de escolher tons avulsos. Use ao criar o sistema de cor de um projeto, ao gerar rampas de tons, ou quando a paleta parece "suja" ou desconexa.
---

# Paleta por hue

Uma paleta coerente não é um conjunto de cores bonitas. É **uma cor** vista em vários níveis de luminosidade, mais neutros que compartilham o mesmo matiz.

## Por que OKLCH e não HSL

HSL mente. `hsl(60 100% 50%)` (amarelo) e `hsl(240 100% 50%)` (azul) têm a mesma "lightness" declarada e brilho percebido completamente diferente — por isso rampas em HSL ficam com degraus irregulares.

OKLCH é perceptualmente uniforme: `L` igual significa brilho igual de verdade.

```css
--brand: oklch(0.55 0.18 265);  /* L lightness · C chroma · H hue */
```

## Gerar a rampa

Fixe o hue, varie L numa curva, e **reduza o chroma nas pontas** (cores muito claras ou muito escuras não sustentam saturação alta — ignorar isso é o que deixa a paleta com aparência de plástico):

| Degrau | L | C |
|---|---|---|
| 50 | 0.97 | 0.02 |
| 100 | 0.94 | 0.04 |
| 200 | 0.88 | 0.07 |
| 300 | 0.80 | 0.11 |
| 400 | 0.70 | 0.15 |
| 500 | 0.62 | 0.18 |
| 600 | 0.55 | 0.18 |
| 700 | 0.47 | 0.16 |
| 800 | 0.39 | 0.12 |
| 900 | 0.30 | 0.08 |
| 950 | 0.20 | 0.05 |

Em CSS moderno dá para derivar sem ferramenta: `oklch(from var(--brand) 0.88 0.07 h)`.

## Neutros não são cinza puro

Cinza `oklch(L 0 0)` ao lado de uma marca colorida parece morto. Dê ao neutro **um traço do hue da marca**: chroma 0.005–0.02 no mesmo H. A tela ganha unidade sem ninguém saber por quê.

Para uma marca quente, neutro levemente quente. Para marca fria, neutro frio. Misturar temperatura é o que produz aquele efeito "sujo".

## Cores de estado

Sucesso/erro/aviso não vêm da marca, mas devem ser **ajustadas** a ela: aproxime o hue alguns graus na direção da marca e iguale o L dos degraus com o resto do sistema. Erro em `L 0.55` quando o resto do sistema usa `L 0.62` salta.

## Gamut

`oklch()` alcança cores fora do sRGB. Verifique no navegador ou limite chroma a ~0.20 se precisa de fidelidade em telas antigas. Sempre tenha fallback hex no build.

Relacionado: [[tokens-de-cor]], [[cor-de-acento]], [[contraste-acessivel]]
