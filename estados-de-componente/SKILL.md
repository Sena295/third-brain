---
name: estados-de-componente
description: Garante que todo componente cubra loading, vazio, erro, parcial e sucesso — não só o caminho feliz. Use ao construir qualquer tela que busca dados, listas, tabelas, formulários ou dashboards.
---

# Estados de componente

Todo componente que toca dado tem cinco estados. Desenhar só um é protótipo.

## Os cinco

1. **Loading** — skeleton com a forma do conteúdo real (não spinner centralizado, não layout que pula). Abaixo de 300ms, não mostre nada; entre 300ms e 3s, skeleton; acima, progresso com contexto ("importando 240 de 1.200").
2. **Vazio** — o estado mais negligenciado e o mais visto por usuário novo. Diga o que é aquilo, por que está vazio e qual é a próxima ação. Vazio por filtro ≠ vazio por não ter nada ainda: são textos diferentes, e o de filtro traz "limpar filtros".
3. **Erro** — o que houve, se é temporário, e o que fazer. Botão de tentar de novo. Veja `mensagens-de-erro-especificas`.
4. **Parcial / degradado** — parte carregou, parte falhou; offline; dado desatualizado. Mostre o que tem e marque o que falta.
5. **Sucesso / preenchido** — o caminho feliz, incluindo o caso de muito conteúdo (200 linhas, nome de 80 caracteres, texto sem espaço).

## Regras

- Reserve o espaço antes de carregar: `min-height` ou `aspect-ratio` evitam salto de layout.
- Botão em ação assíncrona: desabilita, mantém a largura, troca o rótulo por um estado ("Salvando…"). Veja `botoes-e-acoes`.
- Anuncie mudanças de estado assíncrono com `aria-live="polite"`. Veja `semantica-e-aria`.
- Não use o vazio como enfeite: ilustração grande com frase fofa e sem ação é espaço perdido.

## Checagem

Para cada tela, desligue a rede, esvazie o banco e force um 500. As três telas existem e fazem sentido?
