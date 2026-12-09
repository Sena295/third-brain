---
name: ritmo-vertical
description: Ajusta leading, baseline e espaço entre blocos para o texto respirar num ritmo constante. Use quando o texto parece apertado ou solto demais, ou ao montar páginas longas e conteúdo editorial.
---

# Ritmo vertical

Todo espaço vertical da página é múltiplo de uma unidade base. É o que faz uma página parecer composta em vez de empilhada.

## Regras

- Base de 4px (ou 8px em layouts amplos). Todo `margin`, `padding` e `line-height` cai na grade. Veja `espacamento-consistente`.
- Leading por tamanho, não fixo: corpo 1.5–1.65; títulos 1.1–1.25; display 0.95–1.1. Quanto maior o texto, mais apertado.
- Medida de linha entre 45 e 75 caracteres (`max-width: 65ch`). Linha larga demais é o erro mais comum em página de texto.
- Espaço entre parágrafos: um passo da escala, não uma linha em branco dupla. Nunca use `<br>` para espaçar.
- Espaço antes de um título é maior que depois. Sempre.
- Em UI densa o ritmo é mais curto, mas continua sendo o mesmo ritmo. Veja `densidade-e-respiro`.

## Checagem

Tire um print e passe uma régua de 8px por cima. Os blocos caem na grade ou flutuam? Um único bloco fora de grade é o que faz a página parecer "quase certa".
