---
name: imagem-e-textura
description: Escolher imagens e texturas do universo real do assunto em vez de stock genérico, gradiente ou blob abstrato. Use ao selecionar o material visual de um site, landing ou apresentação.
---

# Imagem e textura

Imagem errada estraga tipografia certa. E existe um repertório de imagens que sinaliza "isto foi montado sem pensar".

## A lista negra

- Foto de banco de imagens com pessoas sorrindo em escritório
- Blob orgânico colorido de fundo
- Gradiente malha roxo-azul
- Mockup de laptop em perspectiva com a tela ilegível
- Ilustração corporativa de figuras sem rosto em cores pastel
- Render 3D genérico de esfera/cubo flutuante
- Grade de pontos ou linhas atrás de tudo

Não é questão de gosto. É que essas imagens **não têm relação com o assunto** — servem para qualquer coisa, logo não dizem nada sobre a sua.

## Use o material do universo do assunto

Pergunte: se essa empresa existisse fisicamente, do que ela seria feita? Que objetos, superfícies, documentos e ferramentas existem no dia a dia do assunto?

- Produto financeiro → papel de extrato, carimbo, tabela impressa, ledger, tinta
- Agricultura → terra, textura de saco de grão, foto real de campo, mapa
- Software de dev → terminal real, diff, log, esquemático
- Saúde → instrumento real, gráfico clínico, textura clínica
- Educação → caderno, marginália, quadro, fichário

Isso é a fonte da [[voz-visual-da-marca]] e frequentemente do [[elemento-assinatura]].

## Tratamento consistente

Todas as imagens do projeto passam pelo mesmo tratamento. Escolha um e aplique sempre:

- Mesmo recorte/aspect-ratio
- Mesma temperatura de cor (ou duotone na paleta da marca)
- Mesma granulação/ruído
- Mesmo tratamento de borda (sangra, moldura, raio)

Tratamento consistente transforma fotos avulsas em um conjunto. É o que separa "banco de imagens" de "acervo da marca".

## Textura com moderação

Ruído sutil (`opacity: .03` de grain) tira o plástico da tela e quase ninguém percebe conscientemente. Papel, tecido e impressão idem. Mas: **em uma camada só**, e nunca atrás de texto pequeno — ver [[contraste-acessivel]].

## Mecânica

- `aspect-ratio` declarado, para não pular layout.
- Formatos modernos (AVIF/WebP) com fallback; `srcset` para densidade.
- `loading="lazy"` fora da primeira dobra; `fetchpriority="high"` na imagem do hero.
- `alt` descritivo do **conteúdo**, não do arquivo. Decorativa: `alt=""`.
- Foto atrás de texto exige scrim sólido ou gradiente escuro — não confie na foto.
- Ilustração com fundo branco quebra no dark mode; ou use SVG com `currentColor`, ou tenha dois assets. Ver [[tema-claro-escuro]].

Relacionado: [[voz-visual-da-marca]], [[elemento-assinatura]], [[composicao-de-hero]]
