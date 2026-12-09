---
name: combo-dashboard
description: Empilha as 4 skills de design para app ou dashboard — grid-de-12-colunas, estados-de-componente, contraste-acessivel e densidade-e-respiro. Use ao construir interfaces densas de produto, painéis e ferramentas de uso diário.
---

# Combo: app ou dashboard

Empilhe: `grid-de-12-colunas` + `estados-de-componente` + `contraste-acessivel` + `densidade-e-respiro`.

Interface densa que continua legível: o grid organiza, os estados cobrem carregando, vazio e erro, o contraste garante leitura e o respiro evita a sopa de dados. É a base de um produto que dá para usar o dia inteiro.

## Ordem de execução

1. **`grid-de-12-colunas`** — container, colunas, gutter, e as faixas permitidas. Painéis e cards ocupam faixas, nunca larguras avulsas.
2. **`densidade-e-respiro`** — escolha a densidade pelo uso (uso profissional = denso) e concentre o respiro entre grupos, não dentro deles.
3. **`estados-de-componente`** — cada widget nasce com os cinco estados. Skeleton com a forma do conteúdo, vazio com ação, erro com o que fazer.
4. **`contraste-acessivel`** — valide texto muted, bordas, badges e cor de gráfico nos dois temas.

## Complementos que essa pilha quase sempre pede

- `numeros-tabulares` em toda métrica e tabela — dashboard sem isso pisca.
- `hierarquia-visual`: um número principal por painel.
- `foco-visivel-por-teclado`: uso diário é uso por teclado.
- `tema-claro-escuro`: quem passa o dia na tela troca de tema.
- `navegacao`: rótulos pelo que o usuário controla.

## Regras da pilha

- Densidade se sustenta com hierarquia, não com espaço.
- Cor com moderação: em dashboard, cor é dado. Veja `cor-de-acento`.
- Movimento quase zero. Veja `motion-com-restricao`.

## Checagem final

Em 3 segundos, dá para achar o número mais importante da tela? Desligue a rede e esvazie os dados: as telas continuam fazendo sentido?
