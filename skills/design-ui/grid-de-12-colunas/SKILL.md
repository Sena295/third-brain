---
name: grid-de-12-colunas
description: Estrutura a página num grid de 12 colunas com gutters e container definidos, para alinhar tudo a um sistema. Use ao montar layouts de páginas, dashboards ou seções com múltiplos blocos.
---

# Grid de 12 colunas

12 divide por 2, 3, 4 e 6 — por isso ele aguenta quase qualquer composição sem inventar largura.

## Definição

- Container com `max-width` (1200–1440px em produto, 1100–1280px em editorial) e padding lateral que nunca zera (16px mobile, 24–32px desktop).
- 12 colunas, gutter de 24px (desktop), 16px (tablet), e mobile vira 4 colunas com gutter 16px.
- Em CSS: `display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gutter)`. O `minmax(0, 1fr)` evita o overflow clássico de conteúdo largo.

## Como usar

- Blocos ocupam faixas nomeadas, não larguras avulsas: 12, 8+4, 6+6, 4+4+4, 3+9.
- Assimetria proposital é força: 7+5 tem mais caráter que 6+6 e ainda está no sistema.
- Texto de leitura não passa de 8 colunas, mesmo que haja espaço. Veja `ritmo-vertical`.
- Quebre o grid uma vez, de propósito — uma imagem em full-bleed, um bloco deslocado. Isso é composição; quebrar em todo lugar é bagunça.
- Grid interno de card ou de formulário herda a mesma escala de gap. Veja `espacamento-consistente`.
- Alinhamento à baseline importa mais que alinhamento à caixa: dois cards lado a lado precisam ter os títulos na mesma linha.

## Checagem

Ative o overlay do grid no DevTools. Todo bloco começa e termina numa linha de coluna? Um bloco fora é a origem de "algo está torto e não sei o quê".
