---
name: fontes-com-caractere
description: Substitui fontes default (Inter, Roboto, system-ui) por famílias com personalidade adequadas ao projeto. Use quando o design "parece IA", ao dar cara de marca a um produto, ou ao revisar escolhas tipográficas.
---

# Fontes com caractere

Inter, Roboto, Open Sans e system-ui não são erradas — são invisíveis. Elas são a assinatura de "ninguém escolheu". Se o projeto precisa parecer de alguém, a fonte tem que ter opinião.

## Como escolher

Procure traços que sobrevivem em tamanho pequeno: terminais cortados em ângulo, `a` de dois andares com barriga marcada, `g` de uma perna, contraste alto entre traço fino e grosso, largura condensada ou extra-larga, itálico verdadeiro (não oblíquo sintético).

Famílias que carregam caractere sem custar legibilidade, por família de tom:

- **Editorial / marca**: Instrument Serif, Fraunces, Newsreader, Source Serif, Bricolage Grotesque
- **Técnico / produto**: Geist, Public Sans, IBM Plex Sans, Space Grotesk
- **Neo-grotesca com sal**: General Sans, Satoshi, Archivo, Sohne-like
- **Mono com voz**: JetBrains Mono, Berkeley Mono, IBM Plex Mono, Commit Mono

Escolha pelo que o brief pede, não pela lista.

## Regras

- Caractere vai no display. O corpo pode ser mais calmo — mas ainda escolhido.
- Uma fonte estranha em texto longo cansa. Teste 400 palavras antes de fechar.
- Confira acentuação portuguesa completa (ã, õ, ç, à) e os pesos que você vai usar.
- Peso variável (`variable font`) sai mais barato que quatro arquivos estáticos.
- Fallback declarado na stack, sempre. E `font-display: swap`.

## Checagem

Mostre um print sem logo para alguém e pergunte de que produto é. Se a resposta for "sei lá, algum SaaS", a fonte não está assinando nada.
