---
name: semantica-e-aria
description: Usa HTML semântico primeiro e ARIA só quando necessário, com landmarks, labels e live regions corretos. Use ao estruturar páginas e componentes interativos, ou ao corrigir acessibilidade.
---

# Semântica e ARIA

HTML certo antes de ARIA. A primeira regra do ARIA é não usar ARIA: um `<button>` já é acessível; um `<div role="button" tabindex="0">` é você reimplementando teclado, foco e estado — e esquecendo metade.

## Base

- Landmarks: `<header>`, `<nav>`, `<main>` (um só), `<aside>`, `<footer>`. Leitor de tela navega por eles.
- `<button>` para ação, `<a href>` para navegação, `<ul>/<li>` para listas, `<table>` com `<th scope>` para dados tabulares.
- Headings em ordem, sem pular nível. Veja `hierarquia-de-titulos`.
- `<label for>` em todo campo; `<fieldset>/<legend>` em grupos. Veja `formularios`.
- `lang="pt-BR"` no html. `alt` em imagem (vazio se decorativa).
- `<dialog>` nativo ou biblioteca com foco tratado, para modal.

## ARIA quando precisa

- `aria-label` / `aria-labelledby` em controle sem texto visível (botão de ícone, nav, região).
- `aria-expanded`, `aria-controls` em disclosure, menu, accordion.
- `aria-current="page"` no item ativo da navegação.
- `aria-invalid` + `aria-describedby` em campo com erro.
- `aria-live="polite"` para toast, resultado de busca e mudança de estado assíncrono; `assertive` só para erro que interrompe.
- `aria-hidden="true"` em ícone decorativo — nunca em algo focável.

## Regras

- Não mude o `role` de um elemento nativo.
- Conteúdo visualmente escondido mas necessário ao leitor: classe `sr-only`, não `display: none`.
- Ordem do DOM = ordem visual. Veja `foco-visivel-por-teclado`.
- `title` não substitui label.

## Checagem

Rode `axe` e depois navegue com NVDA/VoiceOver. O que o leitor anuncia descreve o que a tela mostra?
