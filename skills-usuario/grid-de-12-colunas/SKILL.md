---
name: grid-de-12-colunas
description: Estruturar a página sobre um grid explícito de colunas com gutters e larguras máximas definidas. Use ao montar o layout de qualquer página ou dashboard, ou quando os elementos não alinham entre seções.
---

# Grid de 12 colunas

12 divide por 2, 3, 4 e 6 — por isso é o padrão. O valor não está no número, está em **existir um sistema** ao qual todo elemento se prende.

## O container

```css
.container {
  --gutter: clamp(1rem, 4vw, 2.5rem);
  width: 100%;
  max-width: 1200px;              /* conteúdo, não a tela */
  margin-inline: auto;
  padding-inline: var(--gutter);
}
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gutter); }
```

`minmax(0, 1fr)` e não `1fr`: sem isso, conteúdo largo (tabela, `<pre>`, imagem) estoura a coluna. É a causa de 90% dos scrolls horizontais acidentais.

## Larguras que importam

- **Conteúdo de leitura:** 6–8 colunas (~65ch). Nunca 12. Ver [[ritmo-vertical]].
- **Dashboard:** 12 colunas cheias, com cards em 3/4/6.
- **Landing:** alterne. Hero em 12, texto em 6–8 centralizado, features em 4+4+4. A variação de largura é o que dá ritmo à página.
- Max-width do site: 1200–1440px. Acima disso, texto atravessa a tela toda e ninguém lê.

## Quebra responsiva

12 → 6 (tablet) → 4 ou 1 (mobile). Defina os spans por breakpoint, não por elemento:

```css
.col-4  { grid-column: span 4; }
@media (max-width: 900px) { .col-4 { grid-column: span 6; } }
@media (max-width: 600px) { .col-4 { grid-column: span 12; } }
```

Ou pule os breakpoints onde der: `grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr))` resolve galeria de cards sem media query nenhuma. Ver [[responsividade-mobile-first]].

## Quebrar o grid — de propósito

Uma composição inteiramente alinhada é correta e sem graça. O grid existe também para que **uma** quebra tenha significado: uma imagem que sangra para fora (full-bleed), um bloco deslocado, um elemento que atravessa duas colunas de texto.

Uma quebra por página, deliberada. Isso normalmente é o [[elemento-assinatura]]. Quebra em todo lugar não é quebra, é ausência de grid.

## Sinais de que não há grid

- Elementos de seções diferentes com padding lateral diferente.
- `margin-left: 37px` em algum lugar.
- Card mais alto que o vizinho por 3px (falta `align-items: stretch` ou altura de conteúdo não normalizada).
- Scroll horizontal no mobile.

Relacionado: [[espacamento-consistente]], [[responsividade-mobile-first]], [[hierarquia-visual]]
