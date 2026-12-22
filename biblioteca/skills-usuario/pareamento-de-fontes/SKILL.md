---
name: pareamento-de-fontes
description: Escolher um par display + corpo deliberado para uma interface, site ou documento, em vez de aceitar a fonte default. Use ao iniciar qualquer projeto visual, ao definir tipografia, ou quando o resultado "parece template".
---

# Pareamento de fontes

Duas famílias, no máximo três. Uma para display (títulos, o elemento-assinatura), uma para corpo (texto corrido, UI). A terceira só se houver código ou dado — e aí é mono.

## Regra do contraste

Um par funciona quando as duas fontes **discordam claramente** em pelo menos um eixo: classificação (serifada × sem serifa), largura (condensada × normal), ou temperatura (geométrica × humanista). Duas grotescas neutras juntas não são um par, são um acidente.

Um par falha quando discordam **pouco** — Helvetica com Inter, Lato com Open Sans. O olho lê como erro de renderização, não como decisão.

## Método

1. Escolha primeiro a **fonte de corpo**. Ela carrega 90% dos pixels e tem menos liberdade: precisa de boa altura-x, numerais legíveis, itálico real e pelo menos 4 pesos.
2. Escolha a **display** contra ela. Aqui vai a personalidade — ver [[fontes-com-caractere]].
3. Teste no pior caso: título de 8 palavras sobre parágrafo de 4 linhas, em mobile. Se o par só funciona no hero, não é par.

## Pares que não são default

- Serifada editorial + grotesca neutra: Fraunces / Söhne, Newsreader / Inter Tight
- Grotesca com caráter + humanista: Neue Haas Grotesk / Source Serif
- Display condensada + corpo largo: Oswald / Literata, Anton / Karla
- Mono como display: JetBrains Mono / IBM Plex Sans (bom para produto técnico)

## Faça

- Declare o par como token: `--font-display` e `--font-body`. Nunca escreva o nome da fonte solto no CSS.
- Carregue só os pesos que usa. Cada peso extra é payload.
- Defina `font-display: swap` e uma stack de fallback com métricas próximas (`size-adjust`) para não ter salto de layout.

## Não faça

- Não use a display em texto corrido. Ela existe para 1 a 3 blocos por tela.
- Não misture duas fontes só para "dar variedade" — variedade vem de peso, tamanho e cor dentro da mesma família.
- Não aceite Inter/Roboto/system-ui como escolha. É o default, e default é o que dá cara de gerador.

Relacionado: [[escala-tipografica]], [[hierarquia-de-titulos]], [[elemento-assinatura]]
