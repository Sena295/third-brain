---
name: foco-visivel-por-teclado
description: Garante focus ring visível e ordem de foco correta para navegação por teclado. Use ao estilizar componentes interativos, modais e menus, ou ao revisar acessibilidade.
---

# Foco visível por teclado

`outline: none` sem substituto é o bug de acessibilidade mais comum da web. Se você o escreveu, tem que escrever o anel de volta na linha seguinte.

## Implementação

```css
:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
  border-radius: inherit;
}
```

- Use `:focus-visible`, não `:focus` — assim o anel aparece para teclado e não para clique de mouse.
- O anel precisa de 3:1 contra o fundo adjacente. Em fundo escuro e claro. Veja `contraste-acessivel`.
- `outline-offset` positivo evita que o anel se perca na borda do componente.
- Em elemento com `overflow: hidden` o outline pode ser cortado: use `box-shadow: 0 0 0 2px` como alternativa.

## Ordem e armadilhas

- Ordem de foco = ordem do DOM. Nunca use `tabindex` positivo.
- Modal e drawer: foco entra no diálogo ao abrir, fica preso dentro (focus trap), volta ao elemento que abriu ao fechar, e `Esc` fecha.
- Elemento que aparece no hover precisa aparecer também no foco.
- Skip link no topo, visível ao receber foco.
- Item de lista rolável: `scroll-margin` para o foco não ficar embaixo do header fixo.
- Nada de `tabindex="-1"` em elementos que o usuário precisa alcançar.

## Checagem

Guarde o mouse e faça a tarefa principal só com Tab, Shift+Tab, Enter, Espaço e Esc. Em todo momento dá para ver onde está o foco? Se o foco sumiu uma vez, é bug.
