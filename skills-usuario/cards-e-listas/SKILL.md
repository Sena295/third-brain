---
name: cards-e-listas
description: Escolher entre card, lista e tabela e construir cada um com hierarquia interna clara. Use ao exibir coleções de itens, feeds, catálogos, resultados de busca ou qualquer conjunto repetido.
---

# Cards e listas

Antes de estilizar, escolha a forma certa. Card é o default preguiçoso e quase sempre a escolha errada para dados.

## Qual usar

| Forma | Quando | Por quê |
|---|---|---|
| **Tabela** | itens comparáveis em muitos atributos | comparação em coluna; só ela permite varrer verticalmente |
| **Lista** | itens com 2–4 informações, ordem importa | densa, rápida de escanear |
| **Card** | item tem imagem/preview, ou poucos atributos heterogêneos | o visual é o conteúdo |

Se o usuário vai **comparar valores**, é tabela — com [[numeros-tabulares]]. Card para dado numérico transforma comparação em caça ao tesouro.

Grid de cards com só texto dentro é quase sempre uma lista mal disfarçada.

## Card com hierarquia interna

Um card também tem primeiro, segundo e terceiro lugar. Ver [[hierarquia-visual]].

- **Uma** informação dominante. As outras ficam quietas.
- Ordem consistente entre todos os cards — o olho aprende o padrão na primeira e reusa nas outras.
- Metadado (data, autor, tag) em `--text-muted` e tamanho menor.
- Máximo **uma** ação visível; o resto em menu de overflow.

Card inteiro clicável: use um link que cobre o card (`::after` com `inset: 0`) e mantenha o texto principal como o link real — assim o leitor de tela anuncia o destino certo, e ainda dá para selecionar texto.

## Superfície

Escolha **um** recurso de separação e use no projeto todo: borda, sombra ou fundo diferente. Card com borda + sombra + fundo + raio grande é o visual de bootstrap de 2016.

- Elevação (sombra) para o que flutua: menu, popover, modal.
- Borda para o que está no plano da página: card, painel, input.
- No dark mode, sombra não aparece — use superfície mais clara. Ver [[tema-claro-escuro]].

## Listas grandes

- **Altura de item consistente** — a lista fica previsível e a virtualização fica possível.
- Ordenação e filtro visíveis, com o estado atual escrito ("Ordenado por: mais recentes").
- Acima de ~100 itens: virtualize ou pagine. "Carregar mais" > scroll infinito quando houver rodapé.
- Separador `1px` em `--border` entre itens vale mais que gap grande em lista densa. Ver [[densidade-e-respiro]].
- Zebra em tabela só acima de ~6 colunas; abaixo disso, hover de linha resolve melhor.

## Não esqueça

Vazio, carregando (skeleton com a forma do card) e erro. Ver [[estados-de-componente]].

Relacionado: [[densidade-e-respiro]], [[grid-de-12-colunas]], [[numeros-tabulares]]
