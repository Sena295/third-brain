---
name: motion-com-restricao
description: Limitar a quantidade total de movimento de um projeto, escolhendo poucos lugares onde animar. Use ao definir o sistema de motion, e sempre que uma interface parecer "animada demais" ou com cara de IA.
---

# Motion com restrição

Efeito espalhado em tudo vira cara de IA na hora. Uma animação certa vale dez espalhadas.

## O orçamento de movimento

Trate motion como recurso escasso e escreva o orçamento antes de animar:

- **1** momento de motion expressivo no produto inteiro — normalmente ligado ao [[elemento-assinatura]]
- **Feedback funcional** em todo lugar que precisa (hover, press, foco) — mas curto e discreto
- **Zero** movimento decorativo

Se você não consegue nomear qual é a única animação expressiva do projeto, provavelmente elas são cinco e nenhuma delas é memorável.

## O que denuncia motion sem critério

- Todo bloco da página aparecendo com fade-in ao rolar
- Card que sobe, cresce e ganha sombra maior no hover
- Números que contam subindo
- Gradiente animado de fundo
- Texto digitando letra por letra
- Ícone que gira, pulsa ou balança
- Bounce em tudo que entra
- Parallax em várias camadas

Cada um isolado pode ser aceitável. **Juntos, são a assinatura de um output automático** — porque a IA aplica todos os efeitos que conhece quando ninguém restringe.

## O default é não animar

Inverta o ônus da prova. Uma animação entra no projeto só se você conseguir responder: *que pergunta do usuário isso responde?* Ver [[microinteracoes-com-proposito]]. Se a resposta é "fica mais bonito", não entra.

## Restrições que ajudam

Fixe no início e não abra exceção:

1. Máximo **2 propriedades** animadas por transição.
2. Máximo **300ms** para qualquer coisa que não seja transição de página.
3. Uma curva para entrada, uma para saída — ver [[easing-e-timing]].
4. Nada anima sozinho: toda animação é resposta a uma ação do usuário ou a uma mudança de dado real.
5. Nada anima duas vezes na mesma tela ao mesmo tempo.

## O teste do desligamento

Rode o produto com todas as animações em `0ms`. Se ficou **melhor** — mais rápido, mais direto, mais sério — você estava usando motion para compensar falta de hierarquia ([[hierarquia-visual]]).

Se ficou **pior**, identifique exatamente qual entendimento se perdeu. Só essas animações voltam.

Relacionado: [[microinteracoes-com-proposito]], [[easing-e-timing]], [[reduced-motion]], [[elemento-assinatura]]
