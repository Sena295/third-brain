---
name: ritmo-vertical
description: Ajustar entrelinha (leading), medida de linha e alinhamento a uma baseline para que blocos de texto respirem de forma consistente. Use em páginas com texto corrido, artigos, documentação ou qualquer layout que pareça "apertado" ou "solto demais".
---

# Ritmo vertical

Texto legível não é sobre a fonte. É sobre quanto espaço existe entre as linhas e quão longa cada linha é.

## Leading

Entrelinha é **inversamente proporcional** ao tamanho:

| Contexto | line-height |
|---|---|
| Display 40px+ | 1.0 – 1.15 |
| Título 20–32px | 1.2 – 1.3 |
| Corpo 16px | 1.5 – 1.65 |
| Texto pequeno 12–14px | 1.4 – 1.5 |
| UI compacta (botão, label) | 1.2 |

Use valor **sem unidade** (`line-height: 1.5`), nunca px — assim escala junto com o tamanho.

Fonte com altura-x grande precisa de mais leading. Fonte estreita e alta, também. Se o texto parece uma parede, o problema geralmente é leading, não tamanho.

## Medida de linha

**60 a 75 caracteres** por linha para leitura confortável. Abaixo de 45 o olho volta demais; acima de 90 ele perde a linha de retorno.

```css
.prose { max-width: 65ch; }
```

`ch` resolve isso sozinho e se adapta à fonte. Em layout de duas colunas, medida menor (45–60ch) é aceitável.

## Baseline consistente

Não é preciso um baseline grid rígido. Basta que **todo espaço vertical seja múltiplo do mesmo valor** — 4px ou 8px. Ver [[espacamento-consistente]].

Padrão prático:

```css
p + p     { margin-top: 1em; }        /* espaço = 1 linha */
h2        { margin-top: 3rem; margin-bottom: 0.75rem; }
ul, table { margin-block: 1.5rem; }
```

## Detalhes que somem o ruído

- `text-wrap: pretty` em parágrafos e `text-wrap: balance` em títulos — corrige viúvas quase de graça. Ver [[microtipografia]].
- Zere a margem superior do primeiro filho e a inferior do último dentro de qualquer container. Sem isso, o padding do card nunca fecha certo.
- Nunca justifique texto na web sem hifenização. Rios brancos são pior que borda irregular.

Relacionado: [[escala-tipografica]], [[espacamento-consistente]], [[microtipografia]]
