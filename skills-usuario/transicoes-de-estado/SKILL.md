---
name: transicoes-de-estado
description: Animar a passagem entre dois estados de tela ou componente preservando a continuidade do objeto. Use ao implementar modais, navegação entre páginas, listas que reordenam, ou troca de conteúdo.
---

# Transições de estado

O trabalho da transição é preservar o **contexto**: o usuário precisa entender que o que está vendo agora é a continuação do que estava antes, não uma tela nova sem relação.

## Continuidade de objeto

Se o mesmo objeto aparece nos dois estados, ele deve **se mover**, não sumir e reaparecer. O card da lista que vira o cabeçalho da página de detalhe é o exemplo canônico — a transição diz "é este item que você abriu".

Ferramentas modernas fazem isso sem biblioteca:

```css
/* entre páginas */
@view-transition { navigation: auto; }

/* o elemento compartilhado */
.item-hero { view-transition-name: item-42; }
```

Sem elemento compartilhado, um cross-fade curto (150ms) é suficiente — não invente movimento.

## Origem espacial

O que aparece deve vir de onde foi chamado:

- Dropdown cresce a partir do botão (`transform-origin` no canto correspondente)
- Modal central: escala de 0.96 → 1 + fade, 200ms. Não venha de fora da tela.
- Drawer entra pela borda em que ele mora
- Toast entra pela borda mais próxima da ação que o disparou

Direção também tem gramática: avançar move para a esquerda, voltar move para a direita. Inverter isso desorienta.

## Entrada e saída são diferentes

- **Entrada:** um pouco mais lenta, `ease-out` — desacelera ao chegar, parece que está pousando.
- **Saída:** mais rápida (~60–70% da duração de entrada), `ease-in`. Ninguém quer esperar algo desaparecer.
- **Saída pode ser interrompida** a qualquer momento por uma nova ação.

## Listas que mudam

Quando itens entram, saem ou reordenam, animar a **posição** dos que ficam é o que evita a sensação de teletransporte. Técnica FLIP, ou `transition-behavior: allow-discrete` + `@starting-style` no CSS moderno.

Ordem: primeiro o item sai (fade + collapse), **depois** os outros se movem. Simultâneo confunde.

## Modal e popover

```css
dialog { opacity: 0; transform: scale(.96);
  transition: opacity 200ms, transform 200ms, overlay 200ms allow-discrete, display 200ms allow-discrete; }
dialog[open] { opacity: 1; transform: scale(1); }
@starting-style { dialog[open] { opacity: 0; transform: scale(.96); } }
```

O backdrop entra junto, um pouco mais rápido.

## Cuidados

- Não anime a troca de conteúdo de texto — só a caixa que o contém.
- Layout shift durante a transição é pior que transição nenhuma. Reserve o espaço final antes.
- Transições encadeadas (uma espera a outra) multiplicam a espera. Sobreponha.
- Ver [[reduced-motion]] e [[easing-e-timing]].

Relacionado: [[microinteracoes-com-proposito]], [[estados-de-componente]], [[easing-e-timing]]
