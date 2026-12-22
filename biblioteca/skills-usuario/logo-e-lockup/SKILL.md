---
name: logo-e-lockup
description: Aplicar logo com área de proteção, tamanhos mínimos, versões e lockups corretos. Use ao colocar um logo em header, rodapé, favicon, e-mail ou material, e ao definir as regras de uso da marca.
---

# Logo e lockup

Logo mal aplicado desmonta um design inteiro, e é sempre por dois motivos: sem área de proteção, ou esticado.

## As versões que você precisa

1. **Principal** — símbolo + palavra, horizontal
2. **Empilhada** — para espaço estreito
3. **Símbolo isolado** — favicon, avatar, app icon
4. **Monocromática** — uma cor sólida, para fundo colorido, fax, gravação
5. **Invertida** — para fundo escuro

Todas em SVG. O SVG do logo deve usar `currentColor` no monocromático, para herdar do tema.

## Área de proteção

Defina em relação a um elemento do próprio logo — geralmente a altura do símbolo ou a altura do "x" da palavra:

```
espaço livre mínimo em todos os lados = altura do símbolo × 0.5
```

Nada entra nessa área: nem texto, nem borda, nem imagem. Logo espremido contra a borda do header é o defeito mais comum.

## Tamanho mínimo

Teste na menor aplicação real e defina o piso: normalmente ~24px de altura em tela, ~10mm em impresso. Abaixo disso, use o símbolo isolado — não o logo completo ilegível.

Favicon precisa funcionar em **16px**. Isso quase sempre significa uma versão simplificada, com detalhes removidos, e não o SVG reduzido.

## Nunca

- Esticar, comprimir ou alterar proporção
- Trocar a cor fora das versões definidas
- Aplicar sombra, contorno, gradiente ou efeito
- Recompor o lockup (mover o símbolo em relação à palavra)
- Rotacionar
- Colocar sobre foto sem contraste suficiente ou sem a versão monocromática

## Lockup com outra marca

Parceria, "powered by", selo:

- Separe por uma régua vertical com a área de proteção de cada lado.
- Equilibre por **peso óptico**, não por altura ou largura iguais — um logo largo e leve precisa de mais área que um compacto e pesado.
- O logo secundário nunca supera o principal em presença.

## No produto

- Header: o logo é link para a home, com `aria-label` se for só o símbolo.
- Não repita o logo grande em toda página. Uma vez no header basta.
- Em produto de uso diário, o logo pode encolher ou virar só símbolo — o usuário já sabe onde está.
- Loading do produto não precisa do logo pulsando. Ver [[motion-com-restricao]].

Relacionado: [[voz-visual-da-marca]], [[iconografia-coerente]], [[espacamento-consistente]]
