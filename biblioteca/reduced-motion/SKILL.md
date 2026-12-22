---
name: reduced-motion
description: Respeita prefers-reduced-motion desligando ou substituindo animações sem quebrar o feedback da interface. Use sempre que adicionar animação, parallax, autoplay ou transição de página.
---

# Reduced motion

Quem ativou "reduzir movimento" no sistema muitas vezes o fez por enxaqueca, vertigem ou distúrbio vestibular. Ignorar isso passa mal-estar físico, não só incômodo.

## Implementação

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Isso é a rede de segurança. O bom trabalho é o passo seguinte: **substituir**, não só remover.

## Substituir, não sumir

- Movimento grande (slide, zoom, parallax) → fade curto ou mudança instantânea.
- Feedback essencial (algo salvou, algo entrou na lista) precisa continuar existindo: mantenha a mudança de cor, o ícone ou o texto.
- Carrossel e autoplay: pausam. Sempre há controle de pausa, com ou sem a preferência.
- Nada de parallax, movimento disparado por scroll ou elemento que persegue o cursor sob reduced motion.
- Em JS: `window.matchMedia('(prefers-reduced-motion: reduce)')` antes de animar com biblioteca, e reagir à mudança da preferência.

## Regras gerais que valem para todos

- Nada que pisque mais de 3 vezes por segundo.
- Vídeo em background: sem som, com controle de pausa.

## Checagem

Ative "reduzir movimento" no SO e percorra o fluxo principal. Tudo continua compreensível, nada trava, nada some sem substituto?
