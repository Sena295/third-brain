---
name: estados-de-cor
description: Definir tokens e regras para hover, focus, active, disabled, selected e estados semânticos (erro, sucesso, aviso). Use ao construir componentes interativos ou quando a interface parece "morta" ao interagir.
---

# Estados de cor

Interface sem estado visual parece quebrada. Estado inventado ad-hoc em cada componente parece amadora. Os dois se resolvem com tokens.

## Estados de interação

Derive de uma cor base, sempre pelo mesmo delta:

| Estado | Regra | Observação |
|---|---|---|
| default | `--accent` | — |
| **hover** | ΔL ≈ −0.05 (light) / +0.05 (dark) | só em ponteiro fino: `@media (hover: hover)` |
| **active/pressed** | ΔL ≈ −0.10, sem transição de saída | tem que ser instantâneo |
| **focus-visible** | anel `2px` + `2px` offset, 3:1 contra o fundo | nunca `outline: none` sem substituto |
| **disabled** | opacidade 0.5 + `cursor: not-allowed` | mais o motivo em texto |
| **selected** | fundo `--accent-subtle` + borda ou barra `--accent` | não só cor de texto |

```css
--accent-subtle:  oklch(from var(--accent) 0.95 0.04 h);
--accent-hover:   oklch(from var(--accent) calc(l - 0.05) c h);
--accent-pressed: oklch(from var(--accent) calc(l - 0.10) c h);
```

Hover em elemento neutro: mude o **fundo** (`transparent` → `--surface-muted`), não o texto. Mudar cor de texto no hover causa micro-tremor de peso.

## Estados semânticos

Cada um precisa de **três** tokens, não um:

```css
--danger:        oklch(.55 .19 25);   /* borda, ícone, texto forte */
--danger-subtle: oklch(.96 .03 25);   /* fundo do alerta */
--danger-fg:     oklch(.35 .12 25);   /* texto sobre o subtle */
```

Repita para `success` (hue ~145), `warning` (~85), `info` (hue da marca). Alinhe todos no mesmo L por papel — ver [[paleta-por-hue]].

Aviso em amarelo é o mais difícil: amarelo saturado não sustenta texto branco nem escuro com folga. Puxe para âmbar (hue ~70) e escureça.

## Cor nunca é o único sinal

Obrigatório, não recomendado:

- Erro = cor **+ ícone + mensagem específica** (ver [[mensagens-de-erro-especificas]])
- Sucesso = cor **+** check
- Item selecionado = cor **+** marca visual (barra, check, borda)
- Série de gráfico = cor **+** rótulo direto ou padrão

Aproximadamente 1 em 12 homens não distingue vermelho de verde. E ninguém distingue cor num print em preto e branco.

## Transição

`120–180ms` em `ease-out` para entrada de hover; saída pode ser um pouco mais lenta. Estado pressed sem transição. Ver [[easing-e-timing]] e [[transicoes-de-estado]].

Relacionado: [[tokens-de-cor]], [[estados-de-componente]], [[foco-visivel-por-teclado]]
