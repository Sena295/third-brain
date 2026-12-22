---
name: critica-em-2-passos
description: Planejar tokens e composição, criticar contra o brief, e só então escrever código. Use como processo padrão para qualquer trabalho de design com IA, e para revisar uma tela pronta antes de entregar.
---

# Crítica em 2 passos

Design com IA falha quando pula direto para o código. O modelo escreve muito e rápido — se a decisão não foi tomada antes, ele preenche as lacunas com o default.

## Passo 1 — Planejar, sem código

Produza um **plano em texto** e revise antes de qualquer JSX ou CSS:

```
BRIEF        as 7 linhas (ver brief-antes-do-pixel)
TOKENS       fontes, escala, 5 cores semânticas, escala de espaço, raio
ASSINATURA   a única coisa memorável, e onde ela aparece
HIERARQUIA   1º / 2º / 3º de cada tela principal
ESTRUTURA    seções na ordem, com a largura de cada uma
ESTADOS      vazio, carregando, erro — o que cada um diz
MOTION       o que anima (lista curta) e o que não anima
```

Uma página de texto. Se essa página está genérica, o código vai estar genérico — e é infinitamente mais barato corrigir aqui.

## Passo 2 — Criticar contra o brief

Antes de codar, confronte o plano com o brief. Perguntas, em ordem:

1. **Cubra o nome da marca.** Ainda dá para saber de quem é? ([[elemento-assinatura]])
2. Este plano serviria para o concorrente sem alteração? Onde exatamente ele não serviria?
3. Que decisão aqui é **default** — a que eu tomaria em qualquer projeto? Ela é deliberada ou é preguiça?
4. Cada token responde a uma linha do brief, ou foi escolhido por gosto?
5. O que a pessoa vê primeiro é o que o brief diz que importa?
6. Onde estou gastando ousadia? É em um lugar só?
7. O que dá para **remover** sem perder função? (Quase sempre há três coisas.)

Escreva as respostas. Crítica que não vira texto não vira mudança.

## Só então: codar

Com plano e crítica feitos, o código é execução. E fica bem mais rápido, porque as decisões já foram tomadas.

## Revisão pós-código

Depois de pronto, uma passada final:

- [ ] Desfoque a tela — a hierarquia aparece? ([[hierarquia-visual]])
- [ ] Escala de cinza — ainda funciona? ([[contraste-minimo-AA]])
- [ ] Desligue as animações — ficou pior ou melhor? ([[motion-com-restricao]])
- [ ] Percorra só com teclado ([[foco-visivel-por-teclado]])
- [ ] Preencha com o pior conteúdo real ([[estados-de-componente]], [[densidade-e-respiro]])
- [ ] `grep` por hex e por px de espaçamento fora dos tokens ([[tokens-de-cor]], [[espacamento-consistente]])
- [ ] Leia toda a copy em voz alta ([[microcopy-em-voz-ativa]])

## Por que dois passos e não um

Crítica junto com produção não funciona — quem acabou de escrever defende o que escreveu. Separar planejar de criticar cria a distância necessária. Com IA, isso é ainda mais forte: em uma conversa nova, peça a crítica do plano **contra o brief** antes de pedir a implementação.

Relacionado: [[brief-antes-do-pixel]], [[elemento-assinatura]], [[hierarquia-visual]]
