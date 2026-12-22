---
name: pareamento-de-fontes
description: Escolhe um par display + corpo deliberado para uma interface, site ou material, em vez do padrão do framework. Use ao iniciar um design, ao trocar as fontes de um projeto, ou quando o resultado "parece template".
---

# Pareamento de fontes

Duas famílias, no máximo três. Uma para display (títulos, número-herói, o elemento assinatura), uma para corpo (texto corrido, UI, labels). O par precisa ter uma tensão: se as duas parecem a mesma coisa, use só uma com pesos diferentes.

## Regras

- Nunca aceite o default (Inter, Roboto, system-ui, Helvetica) como escolha. Se terminar em uma delas, tem que ser uma decisão declarada, não omissão. Veja `fontes-com-caractere`.
- Contraste por classificação, não por tamanho: grotesca + serifada, serifada de texto + grotesca condensada, geométrica + mono. Duas geométricas neutras juntas = nada.
- A fonte de corpo se prova em 14–16px com muito texto. Teste um parágrafo real antes de decidir, não só o título.
- Defina o par como tokens (`--font-display`, `--font-body`), nunca hardcoded por componente.
- Mono só entra se houver dado, código ou número — e aí vale `numeros-tabulares`.

## Processo

1. Leia o brief (`brief-antes-do-pixel`): o que o produto é, para quem, que tom.
2. Escolha o display primeiro — é ele que assina. Depois procure um corpo que fique quieto embaixo dele.
3. Confira: pesos disponíveis (precisa de pelo menos regular, medium, bold), suporte a acentos em português, licença para web.
4. Ajuste `escala-tipografica` e `hierarquia-de-titulos` com o par já fixado.

## Checagem

Cubra os títulos e leia só o corpo: ainda parece o mesmo projeto? Cubra o corpo e olhe só os títulos: alguém reconheceria a marca? Se as duas respostas forem não, o par está genérico.
