---
name: responsividade-mobile-first
description: Construir layouts que começam no menor tamanho e crescem, usando container queries e unidades fluidas em vez de uma pilha de breakpoints. Use ao implementar qualquer layout web ou ao corrigir telas que quebram em mobile.
---

# Responsividade mobile-first

Comece pelo caso mais restrito. É mais fácil adicionar do que retirar — e é no mobile que o conteúdo essencial se revela.

## Mobile-first na prática

Escreva o CSS base para telas pequenas, sem media query. Depois adicione com `min-width`:

```css
.cards { display: grid; gap: var(--space-4); }               /* 1 coluna */
@media (min-width: 40rem) { .cards { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 64rem) { .cards { grid-template-columns: repeat(3,1fr); } }
```

Breakpoints em `rem`, não px — respeitam o zoom de fonte do usuário.

## Prefira não usar breakpoint nenhum

Muita coisa se resolve sem media query, e fica melhor:

```css
/* galeria que se adapta sozinha */
grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));

/* dois blocos que viram empilhados quando não cabem */
flex-wrap: wrap;  /* + flex: 1 1 20rem nos filhos */

/* tipografia e espaço fluidos */
font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
padding-inline: clamp(1rem, 5vw, 4rem);
```

## Container queries

O breakpoint certo quase nunca é o da tela — é o do **espaço que o componente recebeu**. Um card na sidebar e o mesmo card no conteúdo principal devem se comportar diferente na mesma viewport.

```css
.card-wrap { container-type: inline-size; }
@container (min-width: 30rem) { .card { display: grid; grid-template-columns: auto 1fr; } }
```

Componente que responde ao próprio container é reutilizável de verdade. É a melhoria mais significativa em layout responsivo da última década — use.

## Mobile não é o desktop encolhido

- **Ordem de conteúdo muda.** No mobile, o essencial primeiro; sidebar vai para o fim ou vira drawer.
- **Alvos de toque: mínimo 44×44px** com pelo menos 8px entre eles.
- **Tabela larga:** não encolha a fonte. Ou vira lista de cards, ou rola horizontalmente dentro do próprio container (`overflow-x: auto`, com a primeira coluna fixa se possível).
- **Hover não existe.** Toda informação que só aparece no hover precisa de outro caminho no toque.
- **Áreas seguras:** `padding-bottom: env(safe-area-inset-bottom)` em barra fixa inferior.
- **`100vh` mente no mobile** (barra do navegador). Use `100dvh`.

## Checklist antes de fechar

- [ ] Zero scroll horizontal em 320px de largura
- [ ] Zoom de 200% sem perda de conteúdo ou função
- [ ] Nada com largura fixa em px acima de ~320px
- [ ] Imagens com `max-width: 100%` e `height: auto`
- [ ] Blocos largos (tabela, código, diagrama) com `overflow-x: auto` próprio

Relacionado: [[grid-de-12-colunas]], [[densidade-e-respiro]], [[espacamento-consistente]]
