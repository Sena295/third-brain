---
name: microtipografia
description: Corrige aspas curvas, travessões, viúvas, órfãs, ligaduras e espaços em textos de interface e editoriais. Use no polimento final de landing pages, sites editoriais e qualquer texto que vá para produção.
---

# Microtipografia

O capricho que a IA sozinha não põe. Ninguém vê quando está certo; todo mundo sente quando está errado.

## Checklist (português)

- Aspas curvas: “assim”, não "assim". Apóstrofo ’ , não '.
- Travessão — para aparte e diálogo; hífen - só para palavra composta; meia-risca – para intervalo (2020–2024).
- Reticências … como caractere único, não três pontos.
- Viúva: título de duas linhas não pode terminar com uma palavra sozinha. Use `&nbsp;` entre as duas últimas palavras, ou `text-wrap: balance` em títulos e `pretty` em parágrafos.
- Sem espaço antes de `:`, `;`, `!`, `?`, `%`. Com espaço fino ou normal em `R$ 100`.
- `&nbsp;` em unidades e siglas partidas: `10&nbsp;GB`, `Art.&nbsp;5º`.
- Ordinais `º`/`ª` reais, não `o` sobrescrito.
- Ligaduras e kerning ligados por padrão em display; desligue ligaduras em mono e em campos de senha.
- Nada de `text-transform: uppercase` sem tracking positivo.
- Hifenização (`hyphens: auto` + `lang="pt-BR"`) só em coluna estreita justificada. Justificado sem hifenização vira rio branco.

## Checagem

Rode uma busca por `"` , `...` e ` - ` no conteúdo. Cada ocorrência é um erro até prova em contrário.
