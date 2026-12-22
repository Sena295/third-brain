---
name: numeros-tabulares
description: Aplica tabular-nums e formatação correta a tabelas, métricas, preços, timers e qualquer número que muda ou se alinha. Use ao construir tabelas, dashboards, KPIs, faturas ou contadores.
---

# Números tabulares

Número que dança na tela é o detalhe que separa produto de protótipo.

## Regras

- `font-variant-numeric: tabular-nums` (ou `font-feature-settings: "tnum"`) em toda tabela, coluna de valor, KPI, timer, contador e preço. Em Tailwind: `tabular-nums`.
- Números que só aparecem em texto corrido ficam proporcionais — tabular em prosa parece frio.
- Alinhe valores à direita, rótulos à esquerda. Sempre.
- Casas decimais fixas por coluna. `R$ 1.240,00` e `R$ 90,50` na mesma coluna, nunca `R$ 90,5`.
- Formate com `Intl.NumberFormat('pt-BR', …)`, não com concatenação. Moeda, porcentagem e data têm formatador próprio.
- Abrevie escala só quando o espaço exigir (1,2 mil / 3,4 mi) e mantenha o valor exato no `title`/tooltip.
- Se a fonte de corpo não tiver tabular, use a mono do sistema só para os números — é preferível a números pulando.
- Zero é um valor, não vazio. Mostre `0`, não `—`, quando o dado existe e é zero.

## Checagem

Deixe um contador rodando cinco segundos. Se a largura oscila, falta tabular.
