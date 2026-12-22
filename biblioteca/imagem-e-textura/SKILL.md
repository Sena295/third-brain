---
name: imagem-e-textura
description: Usa imagens, materiais e texturas do universo do assunto em vez de stock genérico, mockups flutuantes e blobs abstratos. Use ao escolher o visual de landing pages, seções de marca e conteúdo editorial.
---

# Imagem e textura

Stock de gente sorrindo em escritório, blob 3D, mesh gradient roxo e mockup de laptop flutuando são as quatro imagens que dizem "não tínhamos nada para mostrar".

## Faça

Use os **materiais do universo do assunto**:

- Contabilidade → papel de razão, carimbo, fita de calculadora, tinta.
- Logística → contêiner, pallet, etiqueta, mapa impresso.
- Ciência → gráfico de caderno, grade milimetrada, notação à mão.
- Software de dev → terminal real, diff real, log real.

Se o assunto tem objeto físico, fotografe ou represente o objeto. Se não tem, mostre o artefato que ele produz.

## Regras

- Foto de verdade do que existe (produto, equipe, oficina, tela real) vence qualquer stock.
- Textura sutil ganha de textura decorativa: grão de papel, ruído leve, papel quadriculado a 4% de opacidade dão profundidade sem virar enfeite.
- Um tratamento só para todas as imagens: mesma temperatura, mesmo recorte, mesmo grau de saturação. Coerência de tratamento é o que faz parecer direção de arte.
- Se usar ilustração, que ela tenha mão: um estilo específico, não a boneca corporativa de sempre.
- Nunca deixe texto crítico sobre imagem sem scrim. Veja `contraste-acessivel`.
- Técnica: formato moderno (AVIF/WebP), `srcset`, `aspect-ratio` reservado, `loading="lazy"` fora da primeira dobra, `alt` descritivo (ou vazio se decorativa).
- No dark mode, imagens claras precisam de tratamento. Veja `tema-claro-escuro`.

## Checagem

Cada imagem responde: por que **essa** imagem, e só ela, cabe aqui? Se serviria para qualquer outra empresa, troque ou tire.
