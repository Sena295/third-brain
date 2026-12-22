---
name: paleta-por-hue
description: Deriva a paleta inteira de uma cor de marca usando OKLCH, gerando rampas coerentes em vez de cores escolhidas uma a uma. Use ao criar a identidade cromática de um projeto ou ao expandir uma cor única em sistema.
---

# Paleta por hue

Uma cor de marca entra; a paleta inteira sai dela. É o oposto de escolher dez hex bonitos que não conversam.

## Método (OKLCH)

Trabalhe em `oklch(L C H)` — lightness perceptual, chroma, hue. Diferente de HSL, o L de OKLCH corresponde ao que o olho vê, então a rampa fica uniforme de verdade.

1. Converta a cor de marca para OKLCH. Guarde o H.
2. Gere a rampa variando L em passos fixos: 0.98, 0.95, 0.90, 0.82, 0.72, 0.62, 0.52, 0.42, 0.32, 0.22 → `50` a `900`.
3. Curva de chroma em sino: baixo nas pontas (0.02–0.04), pico no meio (0.14–0.20). Rampa com chroma constante fica lavada clara e neon escura.
4. Neutros = mesmo H, chroma 0.005–0.02. É isso que faz o cinza pertencer à marca.
5. Cores de apoio (sucesso, aviso, erro): mantenha o mesmo L e chroma da rampa principal, mude só o H. Assim elas têm o mesmo "peso" visual.

## Regras

- Uma família de hue dominante. Uma segunda, se houver, fica a 150°–210° de distância — não a 30°.
- Fixe L por degrau em todas as famílias: `brand-600` e `danger-600` devem ter o mesmo L. Isso mantém a hierarquia estável.
- Fallback: emita `#hex` junto com `oklch()` se precisar suportar navegador antigo.
- Feche a rampa em `tokens-de-cor` e valide em `contraste-acessivel`.

## Checagem

Passe a paleta para escala de cinza. Os degraus tinham que ficar visivelmente distintos e na ordem. Se dois se confundem, o L está errado.
