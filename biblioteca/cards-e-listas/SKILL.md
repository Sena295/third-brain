---
name: cards-e-listas
description: Escolhe entre card, lista e tabela e estrutura cada item com hierarquia interna clara. Use ao exibir coleções de itens, feeds, catálogos ou resultados de busca.
---

# Cards e listas

Primeiro decida o formato; o estilo vem depois.

## Qual formato

- **Tabela** — quando o usuário compara valores entre itens. Colunas alinhadas, `numeros-tabulares`, ordenação.
- **Lista** — quando o usuário varre para encontrar um item. Densa, rápida, uma linha por item, ícone/avatar à esquerda.
- **Card** — quando o item tem imagem ou precisa de várias informações de tipos diferentes. Card é caro em espaço: use quando o visual é parte do conteúdo.
- Grade de cards com 3 linhas de texto e nenhuma imagem quase sempre deveria ser lista.

## Anatomia do item

Máximo três níveis: identificador (título), qualificador (metadado), ação. Todo o resto vai para o detalhe. Veja `hierarquia-visual`.

- Alinhe os títulos entre cards vizinhos — altura de card igual, conteúdo travado no topo.
- Trunque com `line-clamp` e mantenha o texto completo acessível.
- Uma ação primária por card; as demais em menu. Card inteiro clicável **ou** botões dentro dele, nunca os dois (link aninhado quebra).
- Card não precisa de borda **e** sombra **e** fundo. Escolha um separador. Veja `densidade-e-respiro`.

## Coleção

- Estados vazio, carregando (skeleton com a forma do card) e erro. Veja `estados-de-componente`.
- Paginação, "carregar mais" ou scroll infinito — infinito só quando não há necessidade de voltar a um item.
- Ordem padrão explícita e visível ("Mais recentes primeiro").

## Checagem

Teste com título de 3 palavras e de 90 caracteres, sem imagem e com imagem quebrada. O layout aguenta?
