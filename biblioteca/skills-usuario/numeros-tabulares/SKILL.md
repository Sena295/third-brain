---
name: numeros-tabulares
description: Formatar números em tabelas, dashboards, preços, timers e métricas para que alinhem e sejam comparáveis. Use sempre que a tela mostrar dado numérico em coluna, valor monetário ou contador que atualiza.
---

# Números tabulares

Número em coluna que não alinha é o defeito mais visível e mais barato de corrigir de toda interface de dados.

## A regra

```css
.numeric, td, .metric, .price, .timer {
  font-variant-numeric: tabular-nums;
  /* opcional, quando a fonte suporta: */
  font-feature-settings: "tnum" 1, "lnum" 1;
}
```

Sem isso, cada dígito tem largura própria (proporcional) e a coluna vira serrilhado. Com isso, todo dígito ocupa a mesma caixa.

Nem toda fonte tem `tnum`. Se a display escolhida não tiver, use a mono do projeto para os números — é solução legítima e costuma ficar melhor.

## Alinhamento

- Números: **alinhados à direita**, sempre. Assim as unidades ficam sob as unidades.
- Texto: alinhado à esquerda.
- Cabeçalho da coluna segue o alinhamento do conteúdo — cabeçalho à esquerda sobre números à direita é erro clássico.

## Formatação

Use `Intl.NumberFormat`, nunca concatenação manual:

```js
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const pct = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const compacto = new Intl.NumberFormat('pt-BR', { notation: 'compact' }); // 1,2 mi
```

Regras de leitura:

- **Casas decimais constantes na coluna inteira.** `1,5` e `1,50` na mesma coluna é ruído. Escolha uma precisão e preencha com zero.
- Milhar sempre separado acima de 4 dígitos.
- Grande volume: notação compacta (1,2 mi) no card de destaque, valor exato na tabela e no tooltip.
- Unidade (R$, %, ms) em peso menor ou cor secundária — o número é o dado, a unidade é rótulo.

## Sinal e variação

- Positivo/negativo por **cor + símbolo**, nunca só cor (ver [[contraste-minimo-AA]]): `↑ 12,4%` verde, `↓ 3,1%` vermelho.
- Zero e nulo são coisas diferentes. `0` é um valor; ausência é `—`. Nunca mostre `0` para "não sei".
- Em contador que atualiza ao vivo, tabular-nums é obrigatório — senão o layout treme a cada tick.

Relacionado: [[cards-e-listas]], [[densidade-e-respiro]], [[estados-de-cor]]
