---
name: microinteracoes-com-proposito
description: Adicionar animações pequenas apenas quando comunicam causa, estado ou continuidade. Use ao decidir se um elemento merece animação e ao revisar interfaces com movimento decorativo.
---

# Microinteracões com propósito

Toda animação tem que responder a uma pergunta do usuário. Se não responde, é decoração — e decoração animada é o que mais rápido dá cara de IA.

## As perguntas que animação responde

1. **"Meu clique funcionou?"** — feedback imediato (< 100ms) no elemento tocado
2. **"De onde isso veio?"** — origem espacial (menu cresce do botão que o abriu)
3. **"Para onde foi?"** — o item excluído sai da lista e as outras linhas fecham o espaço
4. **"Isso virou aquilo?"** — continuidade entre dois estados do mesmo objeto
5. **"Ainda está funcionando?"** — progresso em espera longa

Se a animação que você vai escrever não responde a nenhuma dessas, apague.

## Onde vale a pena

- Botão que afunda 1px no press
- Checkbox com o traço do check sendo desenhado
- Item novo na lista que entra em fade + pequeno deslocamento
- Item excluído que sai antes das linhas se fecharem
- Toast que entra pela borda mais próxima da ação que o gerou
- Acordeão com altura animada (a mudança é o conteúdo, não o enfeite)
- **Uma** interação que é a assinatura do produto — ver [[elemento-assinatura]]

## Onde não vale

- Fade-in de tudo ao rolar a página. É o efeito mais aplicado e o mais vazio: atrasa a leitura, quebra `Ctrl+F` e não comunica nada.
- Contador que sobe até o número. A pessoa quer o número.
- Hover que faz card levitar 8px e crescer 3%.
- Ícone que gira sem motivo.
- Título aparecendo letra por letra.
- Partículas, gradiente animado, blob que pulsa.

## Regras

- **Rápido.** 100–200ms para feedback, 200–300ms para transição de layout. Ver [[easing-e-timing]].
- **Interruptível.** Se a pessoa clica de novo, a animação cede — nunca bloqueie input esperando animação terminar.
- **Só propriedades baratas:** `transform` e `opacity`. Animar `width`, `height`, `top` ou `box-shadow` causa layout/paint a cada frame e engasga.
- **Nunca segure informação atrás de animação.** O conteúdo já está lá; a animação só acompanha.
- Respeite `prefers-reduced-motion` — ver [[reduced-motion]].

## O teste

Desligue todas as animações do projeto. O que **quebrou de entendimento**? Aquilo era microinteração com propósito. O resto era enfeite — deixe desligado.

Relacionado: [[motion-com-restricao]], [[transicoes-de-estado]], [[easing-e-timing]]
