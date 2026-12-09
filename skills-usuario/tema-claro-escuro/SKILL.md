---
name: tema-claro-escuro
description: Implementar light e dark mode com tokens semânticos, respeitando preferência do sistema e escolha explícita do usuário. Use ao adicionar dark mode, ao corrigir tema que "pisca" ou fica meio quebrado, ou ao construir artifacts que devem funcionar nos dois temas.
---

# Tema claro e escuro

Dark mode não é inverter as cores. É um segundo conjunto de valores para os **mesmos tokens semânticos** — o que só funciona se [[tokens-de-cor]] já estiver feito.

## Os três estados

O usuário pode estar em: claro explícito, escuro explícito, ou **sistema** (o default, que não marca nada no DOM). Cobrir só dois é o bug mais comum.

```css
/* 1. paleta clara COMPLETA no :root pelado */
:root {
  --bg: #fbfbfa; --surface: #fff; --text: #16161a;
  --text-muted: #6b6b76; --border: #e4e4e7; --accent: oklch(.55 .18 265);
}

/* 2. sistema em escuro, sem escolha explícita de claro */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --bg:#0e0e11; --surface:#17171b; --text:#e7e7e9;
    --text-muted:#a1a1ab; --border:#2a2a31; --accent: oklch(.70 .16 265); }
}

/* 3. escolha explícita de escuro vence em qualquer sistema */
:root[data-theme="dark"] { /* mesmos valores do bloco acima */ }
```

**Nenhuma cor pode ter sua única definição dentro de um `@media` ou `[data-theme]`.** Se tiver, ela some em um dos três estados.

## Ajustes que dark mode exige

- **Nunca #000 nem #fff puros.** Fundo `#0e0e11`, texto `#e7e7e9`. Preto puro com branco puro causa vibração.
- **Reduza o peso da fonte** um degrau no escuro: texto claro sobre fundo escuro parece mais gordo.
- **Aumente o lightness do acento e reduza o chroma.** A cor de marca do light mode quase sempre fica escura demais no dark.
- **Sombra não funciona no escuro.** Substitua elevação por superfície mais clara (`--surface` > `--bg`) e borda sutil.
- **Imagem e ilustração** precisam de tratamento: `filter: brightness(.9)` em foto, ou dois assets para ilustração com fundo branco.
- Declare `color-scheme: light dark` no `:root` — corrige scrollbar, form controls nativos e autofill de graça.

## Sem flash

Aplique o tema **antes do primeiro paint**, num script inline no `<head>`:

```html
<script>
  const t = localStorage.theme;
  if (t) document.documentElement.dataset.theme = t;
</script>
```

Sem isso, o usuário em dark mode leva um flash branco a cada navegação.

## Testar

Os três estados × as telas principais. E `body` sempre com `background: var(--bg)` explícito — fundo transparente herda o do host e quebra em contextos embutidos.

Relacionado: [[tokens-de-cor]], [[contraste-acessivel]], [[estados-de-cor]]
