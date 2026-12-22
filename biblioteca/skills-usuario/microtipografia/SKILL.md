---
name: microtipografia
description: Aplicar os detalhes finos do texto — aspas curvas, travessões corretos, viúvas, ligaduras, espaços não-quebráveis. Use ao revisar qualquer texto que vá para tela, especialmente sites editoriais, landing pages e documentos.
---

# Microtipografia

É o capricho que ninguém nota e todo mundo sente. Também é o que mais rápido denuncia texto gerado sem revisão.

## Sinais certos

| Errado | Certo | Onde |
|---|---|---|
| `"aspas"` | `"aspas"` | citação em português/inglês |
| `'apóstrofo'` | `'` (U+2019) | contrações, posse |
| `-` como travessão | `—` (em dash) ou `–` (en dash) | aposto, intervalo |
| `1990-1995` | `1990–1995` | intervalos usam en dash |
| `...` | `…` | reticências |
| `x` | `×` | dimensões, multiplicação |
| `(c)` | `©` | símbolos |

Em português, diálogo e aposto usam travessão `—` com espaço dos dois lados. Intervalo numérico usa `–` sem espaço.

## Espaço não-quebrável

Nunca deixe quebrar linha entre: número e unidade (`10 GB`), valor e moeda (`R$ 40`), abreviação e nome (`Dr. Silva`), número e mês. Use `&nbsp;` ou ` `.

## Viúvas e órfãs

Uma palavra sozinha na última linha de um título estraga a composição.

```css
h1, h2, h3, .lead { text-wrap: balance; }  /* títulos: linhas equilibradas */
p                 { text-wrap: pretty; }   /* parágrafos: evita viúva */
```

Suporte moderno resolve o caso comum. Para título crítico, force com `&nbsp;` entre as duas últimas palavras.

## Recursos OpenType

```css
body { font-feature-settings: "kern" 1, "liga" 1, "calt" 1; }
```

- Ligaduras **padrão** (fi, fl): mantenha ligadas.
- Ligaduras **discricionárias** (`dlig`) e swashes: só em display, e com moderação.
- Em código, ligaduras de seta (`=>`, `!==`) são preferência — desligue se atrapalhar leitura de diff.
- Versalete real (`font-variant-caps: small-caps`), nunca `text-transform: uppercase` + tamanho menor.

## Caixa alta

Se usar caixa alta em label ou eyebrow: acrescente `letter-spacing: 0.06em`, reduza o peso um degrau, e **nunca** passe de 3–4 palavras. Caixa alta em frase inteira não se lê, se soletra.

## Português especificamente

- Acentuação correta é microtipografia. Verifique que a fonte tem `ã õ ç â ê`.
- Não capitalize Toda Palavra Do Título — isso é convenção inglesa. Em português: só a primeira e nomes próprios.

Relacionado: [[ritmo-vertical]], [[microcopy-em-voz-ativa]], [[fontes-com-caractere]]
