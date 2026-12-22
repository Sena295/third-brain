---
name: contraste-acessivel
description: Escolher combinações de cor que atinjam WCAG AA desde a definição da paleta, em vez de descobrir o problema no fim. Use ao definir tokens de cor, ao escolher cor de texto sobre fundo colorido, ou ao revisar acessibilidade visual.
---

# Contraste acessível

Contraste não é etapa de revisão. É restrição de projeto — entra junto com a escolha da cor, senão vira retrabalho.

## Os números

| Elemento | Mínimo AA |
|---|---|
| Texto normal (< 18.66px, ou < 24px se bold) | **4.5:1** |
| Texto grande (≥ 24px, ou ≥ 18.66px bold) | **3:1** |
| Ícone, borda de input, divisor funcional | **3:1** |
| Anel de foco contra o fundo adjacente | **3:1** |
| Decoração pura, logo | isento |

AAA (7:1) só quando o produto exige — texto longo de leitura, público com baixa visão.

## Projetar com contraste, não corrigir depois

Trabalhando em OKLCH ([[paleta-por-hue]]), a diferença de `L` prevê o contraste com boa aproximação:

- ΔL ≈ 0.40 → perto de 4.5:1
- ΔL ≈ 0.30 → perto de 3:1

Regra prática: **texto no degrau 700+ sobre fundo 50–100; texto branco sobre degrau 600+.** Verifique o resultado, mas comece daí em vez de tentar por tentativa.

## Onde quase sempre quebra

- **Texto cinza claro** (`--text-muted` em `#9ca3af` sobre branco = 2.5:1). Placeholder e legenda são os campeões de falha.
- **Botão com cor de marca clara + texto branco** — amarelo, laranja, ciano, verde-limão quase nunca passam com branco. Use texto escuro.
- **Texto sobre imagem ou gradiente.** Precisa de overlay sólido ou scrim; não confie na foto.
- **Estado disabled** — pode ir abaixo de 4.5:1, mas ainda precisa ser perceptível; e nunca comunique "desabilitado" só por opacidade.
- **Dark mode** invertido às cegas: branco puro sobre preto puro (21:1) causa halation. Use `#e7e7e9` sobre `#111114`.

## Verificar

```js
// relative luminance → ratio
const L = c => { const s=[...c].map(v=>{v/=255; return v<=.03928? v/12.92 : ((v+.055)/1.055)**2.4});
  return .2126*s[0]+.7152*s[1]+.0722*s[2]; };
const ratio = (a,b) => { const [x,y]=[L(a),L(b)].sort((m,n)=>n-m); return (x+.05)/(y+.05); };
```

Automatize: teste **todo par semântico** `--X` / `--X-fg` no CI, em light e dark. Um teste que roda vale mais que uma auditoria manual anual.

## Cor nunca sozinha

Contraste resolve legibilidade, não daltonismo. Toda informação transmitida por cor precisa de um segundo canal: ícone, texto, forma, padrão. Ver [[estados-de-cor]] e [[contraste-minimo-AA]].

Relacionado: [[tokens-de-cor]], [[contraste-minimo-AA]], [[tema-claro-escuro]]
