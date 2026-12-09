---
name: hierarquia-visual
description: Decidir explicitamente a ordem em que o olho percorre a tela e reforçá-la com tamanho, peso, cor, posição e espaço. Use ao projetar qualquer tela, e sempre que uma página parecer "plana" ou "tudo com o mesmo peso".
---

# Hierarquia visual

Antes de estilizar, responda: **o que a pessoa vê primeiro, segundo e terceiro?** Se não há resposta, não há design — há elementos empilhados.

## Escreva a ordem

Para cada tela, três linhas:

```
1º  <o que é isto / o número que importa>
2º  <a ação principal>
3º  <contexto de apoio>
```

Tudo o mais é quarto lugar e deve ficar visivelmente quieto. Um quarto lugar que compete é um bug.

## Os instrumentos, do mais forte ao mais fraco

1. **Posição** — topo e esquerda (em pt-BR) ganham por default. Nada supera estar primeiro.
2. **Tamanho** — precisa de ≥25% de diferença para registrar.
3. **Contraste de cor** — texto escuro vence texto cinza.
4. **Espaço ao redor** — isolamento cria importância sem aumentar nada. O mais subutilizado.
5. **Peso da fonte** — um degrau já basta.
6. **Cor de acento** — o mais chamativo e o mais limitado; ver [[cor-de-acento]].

Use **dois ou três** por nível, nunca todos. Título grande + negrito + colorido + caixa + ícone é grito, não hierarquia.

## Menos, não mais

Hierarquia se cria tanto rebaixando quanto promovendo — e rebaixar costuma ser melhor. Se o CTA não se destaca, o reflexo é aumentá-lo; a solução geralmente é apagar os três elementos que competem com ele.

## Testes rápidos

- **Desfoque:** aperte os olhos ou aplique blur de 8px. O que ainda se distingue é a sua hierarquia real. Compare com a lista que você escreveu.
- **Escala de cinza:** se some tudo, você estava usando cor no lugar de estrutura.
- **5 segundos:** mostre a tela por 5s e pergunte o que a pessoa lembra.

## Anti-padrões de cara-de-IA

- Três cards idênticos lado a lado, mesmo peso, mesmo tamanho, ícone genérico no topo de cada.
- Número gigante em gradiente que não é o dado mais importante da tela.
- Toda seção da landing com a mesma estrutura: título centralizado + subtítulo cinza + 3 colunas.
- Hierarquia decorativa: coisas grandes porque grande fica bonito, não porque importam.

Relacionado: [[composicao-de-hero]], [[densidade-e-respiro]], [[hierarquia-de-titulos]], [[cor-de-acento]]
