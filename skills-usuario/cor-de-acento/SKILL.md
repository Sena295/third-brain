---
name: cor-de-acento
description: Usar uma única cor de destaque com disciplina, em vez de espalhar cor pela interface inteira. Use ao definir a paleta, ao revisar uma tela que parece "carnaval", ou quando tudo na página compete por atenção.
---

# Cor de acento

Uma cor. Uma. Se tudo é destaque, nada é.

## A proporção

Modelo 60-30-10, adaptado para UI:

- **~90%** neutro — fundo, superfície, texto, borda
- **~7%** neutro escuro/claro para hierarquia de texto
- **~3%** acento

Se seu acento cobre mais de 10% dos pixels, ele não é acento, é fundo — e você perdeu o instrumento que sinaliza ação.

## Onde o acento pode ir

Ordem de prioridade. Vá descendo só se sobrar necessidade:

1. **A ação primária da tela** (um botão, e só um por tela)
2. Estado ativo/selecionado na navegação
3. Link em texto corrido
4. Anel de foco (ver [[foco-visivel-por-teclado]])
5. A série principal de um gráfico
6. O elemento-assinatura, se ele for cromático (ver [[elemento-assinatura]])

## Onde não pode ir

- Em toda borda de card.
- Em ícone decorativo.
- Em todo título.
- No fundo de seções inteiras "para dar cor".
- Em botão secundário — secundário é neutro com borda, ou fantasma. Ver [[botoes-e-acoes]].

## O teste

Tire um print e converta para escala de cinza. A hierarquia ainda funciona? Se sim, a cor está fazendo o trabalho certo (reforçando). Se a tela vira uma massa indistinta, você usou cor **no lugar de** hierarquia — o problema real está em [[hierarquia-visual]].

Segundo teste: aperte os olhos até desfocar. O único ponto colorido que sobra deve ser o que você quer que a pessoa clique.

## Escolher a cor

- Ela precisa passar contraste **contra o fundo e contra o texto que vai sobre ela**. Ver [[contraste-acessivel]].
- Não pode colidir com as semânticas: se o acento é verde, o "sucesso" precisa de outro sinal; se é vermelho, cuidado com "erro".
- Precisa funcionar nos dois temas — geralmente exige um valor mais claro no dark. Ver [[tema-claro-escuro]].
- Cores quentes puxam mais atenção que frias. Um laranja precisa de menos área que um azul para o mesmo efeito.

## Quando duas cores se justificam

Quando existem dois eixos de significado genuinamente independentes — por exemplo, marca (identidade) e ação (interação). Aí são duas, com papéis escritos, não duas "porque ficou bonito".

Relacionado: [[tokens-de-cor]], [[hierarquia-visual]], [[elemento-assinatura]]
