---
name: semantica-e-aria
description: Usar o HTML correto primeiro e ARIA só onde o HTML não alcança. Use ao construir qualquer componente, ao revisar acessibilidade, ou quando encontrar div com onClick e role espalhado pelo código.
---

# Semântica e ARIA

**A primeira regra do ARIA é não usar ARIA.** Um `<button>` nativo já é focável, ativa com Enter e Espaço, anuncia o papel e funciona com voz. Um `<div role="button" tabindex="0">` precisa de tudo isso reimplementado à mão — e nunca está completo.

## Use o elemento certo

| Em vez de | Use |
|---|---|
| `<div onClick>` | `<button>` |
| `<span>` que navega | `<a href>` |
| `<div class="titulo">` | `<h2>` |
| `<div class="lista">` | `<ul><li>` |
| `<div class="tabela">` + grid | `<table><thead><tbody>` |
| `<div class="card">` clicável | `<article>` + link interno |
| janela custom | `<dialog>` |
| accordion custom | `<details><summary>` |

## Estrutura da página

```html
<header>   <nav aria-label="principal">…</nav>   </header>
<main id="main">  <h1>…</h1>  </main>
<aside aria-label="filtros">…</aside>
<footer>…</footer>
```

- Um `<main>`, um `<h1>`.
- Títulos em ordem, sem pular nível. Ver [[hierarquia-de-titulos]].
- `<nav>` repetido precisa de `aria-label` distinto.
- `lang="pt-BR"` no `<html>` — sem isso o leitor de tela lê português com fonética inglesa.

## Onde ARIA é necessário

Quando o HTML não tem o componente: combobox, tabs, tree, menu de aplicação, carrossel. Aí siga o padrão WAI-ARIA correspondente **inteiro** (papéis + teclado + estados) — meia implementação é pior que nenhuma. Ou use Radix/[[shadcn-ui]], que já resolveu isso.

Casos comuns e legítimos:

```html
<button aria-label="Fechar">✕</button>                    <!-- só ícone -->
<nav aria-current="page">                                  <!-- item ativo -->
<input aria-invalid="true" aria-describedby="err">         <!-- erro em campo -->
<button aria-expanded="false" aria-controls="painel">      <!-- disclosure -->
<div role="status" aria-live="polite">3 resultados</div>   <!-- mudança dinâmica -->
<svg aria-hidden="true">                                   <!-- ícone decorativo -->
```

`aria-live` merece atenção: mudança de conteúdo sem recarregar a página (resultado de busca, toast, erro de validação) é invisível ao leitor de tela sem ele. `polite` na maioria dos casos; `assertive` só para erro que interrompe.

## Erros que pioram

- `role` que contradiz o elemento (`<button role="link">`)
- `aria-label` em elemento sem papel interativo — é ignorado
- `aria-hidden="true"` em algo focável — cria um foco fantasma
- `tabindex` positivo
- Texto de link genérico: "clique aqui", "saiba mais". O leitor de tela lista os links fora de contexto.
- `alt` ausente. Decorativa é `alt=""`, não sem atributo.

## Testar

`axe` DevTools + navegação só por teclado ([[foco-visivel-por-teclado]]) pegam a maior parte. Depois disso, ligue um leitor de tela real (NVDA no Windows, VoiceOver no Mac) e percorra o fluxo principal uma vez. Vale mais que dez auditorias automáticas.

Relacionado: [[foco-visivel-por-teclado]], [[formularios]], [[navegacao]], [[contraste-minimo-AA]]
