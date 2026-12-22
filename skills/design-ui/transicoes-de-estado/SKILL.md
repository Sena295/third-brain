---
name: transicoes-de-estado
description: Anima a passagem entre estados (aberto/fechado, carregando/pronto, página a página) preservando contexto. Use ao implementar modais, abas, listas dinâmicas, accordions e transições de rota.
---

# Transições de estado

A transição existe para o usuário não perder o fio: ela liga o antes e o depois. Quando ela apenas embeleza a troca, ela atrapalha.

## Padrões

- **Abrir/fechar** (modal, drawer, popover): entra com origem no gatilho — `transform-origin` no botão que abriu, escala de 0.96 para 1 + fade. Fecha mais rápido do que abre.
- **Expandir** (accordion, "ver mais"): anime a altura via `grid-template-rows: 0fr → 1fr` ou `max-height` calculado; conteúdo com fade levemente atrasado.
- **Lista que muda** (ordenar, filtrar, remover): item removido sai, os vizinhos deslizam para o lugar. Sem isso, a lista "pula" e o usuário perde a referência. Use FLIP ou `view-transition-name` por item.
- **Carregando → pronto**: skeleton com a mesma forma do conteúdo, e crossfade curto. Nada de spinner que some e conteúdo que salta.
- **Rota**: View Transitions API para elemento compartilhado (imagem do card → imagem da página). Sem elemento compartilhado, fade simples e curto.
- **Troca de aba**: instantânea. Conteúdo de aba não merece animação.

## Regras

- Estado é a fonte da verdade; a animação é consequência, não gatilho. Nunca deixe a UI depender do fim da animação para atualizar dados.
- Reserve o espaço antes da transição para não gerar salto de layout.
- Interrompível: clicar duas vezes rápido não pode deixar a tela num estado morto.
- `will-change` só durante a transição, e com parcimônia.
- Anuncie a mudança para tecnologias assistivas com `aria-live` ou movendo o foco. Veja `semantica-e-aria`.
- Tudo com variante sob `reduced-motion`.

## Checagem

Faça a transição em rede lenta e clicando repetidamente. O estado final está sempre correto?
