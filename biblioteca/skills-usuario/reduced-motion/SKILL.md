---
name: reduced-motion
description: Respeitar prefers-reduced-motion desativando ou substituindo animações para quem pediu menos movimento. Use sempre que adicionar qualquer animação, transição, parallax, autoplay ou carrossel.
---

# Reduced motion

Movimento não é só estética. Para quem tem distúrbio vestibular, enxaqueca ou sensibilidade sensorial, parallax e transição grande causam náusea de verdade. O sistema operacional oferece a preferência; respeitá-la é obrigação.

## O padrão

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

Serve como rede de segurança. Mas o bom resultado vem de **substituir**, não só apagar.

## Substituir, não remover

Uma animação costuma comunicar algo (isto apareceu / isto virou aquilo). Removê-la remove a informação. Troque o **tipo** de mudança:

| Com movimento | Com reduced motion |
|---|---|
| slide-in lateral | fade curto (100ms) |
| scale up de modal | opacidade apenas |
| parallax | imagem estática |
| número que conta subindo | valor final direto |
| skeleton com shimmer | skeleton estático |
| autoplay de carrossel | parado, com controles |

Opacidade é geralmente segura; **transformação de posição e escala é o que incomoda**.

## Na prática, com tokens

```css
:root { --dur-fast: 120ms; --dur-base: 200ms; --ease: cubic-bezier(.2,0,0,1); }
@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 0.01ms; --dur-base: 0.01ms; }
}
```

Todo componente usa os tokens; a preferência se aplica sozinha.

## Em JS

```js
const reduz = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduz.matches) { /* animar */ }
reduz.addEventListener('change', aplicar);  // o usuário pode mudar durante a sessão
```

Vale para bibliotecas de animação (Framer Motion tem `useReducedMotion`), Lottie, vídeo de fundo e canvas.

## Sempre desligado por padrão, para todos

Independente da preferência:

- **Nada de autoplay** de vídeo ou carrossel sem controle de pausa.
- Nada piscando entre 3 e 55 Hz — risco de convulsão fotossensível, não é preferência.
- Movimento de fundo em página com texto para leitura.
- Scroll sequestrado (scrolljacking).

## Testar

Windows: Configurações → Acessibilidade → Efeitos visuais → Efeitos de animação. macOS: Acessibilidade → Vídeo → Reduzir movimento. Ou force no DevTools (Rendering → Emulate CSS media feature).

Relacionado: [[motion-com-restricao]], [[easing-e-timing]], [[transicoes-de-estado]]
