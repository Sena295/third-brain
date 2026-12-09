---
name: logo-e-lockup
description: Define uso, tamanhos mínimos, área de proteção e variações do logo em interfaces e materiais. Use ao aplicar um logo em header, favicon, e-mail ou material, ou ao criar um lockup com submarca.
---

# Logo e lockup

O logo não é o design. Ele é uma peça que precisa funcionar em 16px e em outdoor, e o resto do sistema é que carrega a marca.

## Variações mínimas

- Horizontal (header), vertical/empilhada (espaço estreito), símbolo isolado (favicon, avatar, app icon).
- Monocromática positiva e negativa. Se o logo só funciona colorido sobre branco, ele está incompleto.
- Favicon desenhado à parte em 16px — logo reduzido vira mancha.

## Regras

- Área de proteção: uma medida derivada do próprio logo (a altura do símbolo, ou da letra x). Nada encosta ali, nem o menu.
- Tamanho mínimo declarado, com o símbolo assumindo abaixo dele.
- Nunca: esticar, rotacionar, aplicar sombra, gradiente novo, contorno, trocar a fonte do wordmark, recolorir fora da paleta.
- No header, o logo alinha pelo eixo óptico com a navegação, não pela caixa do SVG.
- SVG inline com `currentColor` quando for monocromático — resolve `tema-claro-escuro` de graça.
- Logo é link para a home, com `aria-label` do nome da marca.
- Lockup com submarca ou parceiro: separador fixo, alturas ópticas equalizadas (não alturas de caixa), e ordem sempre a mesma.

## Checagem

Imprima em preto e branco, reduza para 16px e coloque sobre a cor mais escura e a mais clara da paleta. Continua legível e reconhecível nos quatro casos?
