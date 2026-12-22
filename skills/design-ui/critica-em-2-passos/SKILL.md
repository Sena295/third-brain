---
name: critica-em-2-passos
description: Planeja tokens, critica o plano contra o brief e só então escreve o código. Use antes de implementar qualquer interface, e como revisão de um design pronto.
---

# Crítica em 2 passos

Planejar → criticar → codar. Pular a crítica é como se produz o template.

## Passo 1 — Plano (sem código)

Escreva, em texto:

- Tokens de cor (4–6, nomeados) e a lógica da paleta. Veja `tokens-de-cor`.
- Par tipográfico e escala. Veja `pareamento-de-fontes`.
- Grid, escala de espaçamento, raio.
- A hierarquia da tela: primário, secundário, terciário.
- O `elemento-assinatura`, em uma frase.
- Os três tipos de movimento permitidos. Veja `motion-com-restricao`.

## Passo 2 — Crítica contra o brief

Antes de codar, responda por escrito:

1. Cada decisão do plano aponta para uma linha do `brief-antes-do-pixel`? A que não aponta, corte ou justifique.
2. Trocando logo e texto, este design serviria para outro produto? Se sim, falta assinatura.
3. Qual é o cheiro de IA aqui? Confira a lista: fundo creme + serifada + terracota; preto + verde limão; gradiente roxo + Inter; hero centralizado com mockup flutuante; três cards com ícone colorido; fade-in em toda seção; "Transformando X com Y".
4. Onde está a ousadia? Se está em três lugares, escolha um.
5. O que está genérico por preguiça e o que está neutro de propósito?
6. Passa em contraste, foco por teclado e reduced motion? Veja `contraste-minimo-AA`.
7. Estados vazio, carregando e erro estão previstos? Veja `estados-de-componente`.

Reescreva o plano com as respostas. **Só então** implemente.

## Passo 3 — Revisão do resultado

Compare o construído com o plano. Onde divergiu, foi decisão ou deriva? Deriva volta ao sistema.

## Saída

Um documento curto: plano, crítica, plano revisado. Ele serve de régua para todo PR de UI depois.
