---
name: foco-visivel-por-teclado
description: Garantir um indicador de foco visível e navegação por teclado funcional em toda a interface. Use ao construir qualquer componente interativo e sempre que encontrar `outline: none` no código.
---

# Foco visível por teclado

`outline: none` sem substituto é o bug de acessibilidade mais comum da web. Quem navega por teclado fica literalmente perdido — sem saber onde está.

## O anel

```css
:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
  border-radius: inherit;
}
:focus:not(:focus-visible) { outline: none; }  /* não aparece no clique de mouse */
```

`:focus-visible` resolve a objeção estética original — o anel aparece para teclado e não para mouse. Não há mais desculpa para removê-lo.

Requisitos:

- **3:1 de contraste contra o fundo adjacente** ([[contraste-acessivel]])
- `outline-offset` positivo, para o anel não sumir dentro da borda do componente
- Nunca `outline: none` sozinho — se trocar por `box-shadow`, lembre que ele some no modo de alto contraste do Windows. Prefira `outline`.
- Sobre fundo colorido, um anel de duas camadas (escuro + claro) funciona em qualquer contexto:
  ```css
  outline: 2px solid #fff; box-shadow: 0 0 0 4px #000;
  ```

## Navegação por teclado

- Tudo que é clicável é focável. `<button>` e `<a href>` já são; `<div onClick>` não é — corrija o elemento, não adicione `tabindex`.
- **Ordem de tab segue a ordem visual.** `order` de flex e `grid-area` mudam o visual sem mudar o DOM — isso quebra o teclado. Reordene o DOM.
- `tabindex` positivo: nunca. Só `0` (entra na ordem) e `-1` (focável por script, fora da ordem).
- **Skip link** como primeiro elemento focável:
  ```html
  <a href="#main" class="skip">Pular para o conteúdo</a>
  ```
  Visível ao receber foco.

## Foco em overlays

- **Modal:** foco vai para dentro ao abrir, fica preso lá (focus trap), e **volta ao elemento que abriu** ao fechar. `Esc` fecha.
- **Menu/dropdown:** setas navegam os itens, `Home`/`End` vão às pontas, `Esc` fecha e devolve o foco ao gatilho.
- **Conteúdo que aparece no hover** precisa aparecer no foco também, e permanecer enquanto o ponteiro percorre o caminho até ele.
- Ao remover um elemento focado (excluir item da lista), mova o foco deliberadamente — senão ele volta ao `<body>` e a pessoa perde o lugar.

Radix/shadcn já implementam isso. Se for fazer à mão, siga o padrão WAI-ARIA correspondente.

## Testar

Guarde o mouse. Percorra o fluxo inteiro com Tab, Shift+Tab, Enter, Espaço, setas e Esc. Você tem que **sempre** saber onde está e **sempre** conseguir sair.

Relacionado: [[semantica-e-aria]], [[estados-de-cor]], [[contraste-minimo-AA]]
