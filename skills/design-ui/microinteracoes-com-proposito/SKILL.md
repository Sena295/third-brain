---
name: microinteracoes-com-proposito
description: Adiciona microinterações que confirmam ação, mostram relação ou revelam estado — e corta as decorativas. Use ao dar acabamento a componentes interativos ou ao revisar excesso de animação.
---

# Microinterações com propósito

Toda animação precisa responder a uma pergunta do usuário. Se não responde nenhuma, ela é enfeite — e enfeite espalhado é cara de IA na hora.

## As perguntas legítimas

1. **"Funcionou?"** — feedback de ação: botão que responde ao toque, item que entra na lista, check que aparece ao salvar.
2. **"De onde veio isso?"** — origem e destino: menu que cresce do botão que o abriu, detalhe que expande do card clicado. Isso é o que evita a sensação de teletransporte.
3. **"O que mudou?"** — direciona a atenção para o que se alterou na tela, especialmente longe do ponto do clique.
4. **"Está acontecendo algo?"** — progresso e espera. Veja `estados-de-componente`.

## Regras

- Uma animação certa vale dez espalhadas. Escolha os 2–3 momentos que importam no produto e deixe o resto instantâneo.
- Animação nunca atrasa o usuário: entrada rápida (120–200ms), saída ainda mais rápida. Veja `easing-e-timing`.
- Interrompível e reversível: se a pessoa clica de novo no meio, a animação obedece.
- Anime `transform` e `opacity`. Animar `width`, `top` ou `box-shadow` custa layout e engasga.
- Feedback tátil (haptics) e som: só quando o contexto pede, e sempre desativável.
- Toda microinteração tem versão estática sob `reduced-motion`.
- Se a microinteração é a marca do produto, ela é o `elemento-assinatura` — e aí é uma só.

## Checagem

Desligue todas as animações. A interface fica pior, ou só fica mais rápida? O que só ficou mais rápido pode sumir de vez.
