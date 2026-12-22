---
name: iconografia-coerente
description: Mantém um só conjunto de ícones com peso, grade e estilo consistentes, e usa ícones apenas onde eles ajudam. Use ao adicionar ícones a uma interface ou ao corrigir mistura de bibliotecas.
---

# Iconografia coerente

Um conjunto. Uma grade. Um peso. Misturar duas bibliotecas é visível na hora, mesmo para quem não sabe explicar por quê.

## Regras

- Escolha uma família (Lucide, Phosphor, Radix, Heroicons, Tabler) e não instale a segunda. Se falta um ícone, desenhe na mesma grade e no mesmo peso.
- Grade e peso fixos: 24px na grade, stroke 1.5–2px, mesmo raio de ponta, mesmo estilo (outline **ou** filled — filled só para estado ativo, se essa for a regra).
- Tamanhos da escala: 16 (inline), 20 (botão), 24 (nav), 32+ (destaque). Nunca escale um ícone de 16 para 40 — o stroke engorda.
- Alinhe ícone e texto pelo eixo óptico, não pela caixa. Geralmente é preciso 1px de ajuste.
- Ícone decorativo: `aria-hidden="true"`. Ícone que carrega significado sozinho: `aria-label`. Veja `semantica-e-aria`.
- Ícone sozinho só quando o símbolo é universal (fechar, buscar, menu). Para o resto, ícone + texto. Ícone bonito e ambíguo custa cliques.
- Cor: herda `currentColor`. Ícone colorido só quando a cor é semântica.
- Não ilustre tudo: uma lista com ícone em cada linha vira ruído. Ícone marca diferença, e diferença exige contraste.

## Checagem

Coloque todos os ícones do produto lado a lado em 20px. Algum tem peso, arredondamento ou densidade diferente? Ele veio de outra biblioteca.
