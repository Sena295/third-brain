---
name: motion-com-restricao
description: Corta animação excessiva e define um orçamento de movimento para o projeto. Use quando a interface tiver efeito em tudo, ao revisar um design que "parece IA", ou ao definir regras de motion.
---

# Motion com restrição

Menos é mais. Efeito espalhado em tudo vira cara de IA na hora — fade-in em cada seção ao rolar, card que levanta e escala no hover, gradiente animado, texto que aparece letra por letra, ícone que pulsa. Cada um isolado parece bom; juntos são um gerador.

## Orçamento

Defina no início do projeto: **três** tipos de movimento no produto inteiro.

Sugestão de gasto: (1) feedback de ação nos controles, (2) entrada/saída de camadas (modal, menu), (3) o movimento da assinatura, se houver. Acabou o orçamento; o que vier depois só entra se substituir algo.

## Corte primeiro

- Fade-in por scroll em todas as seções. Isso é o efeito mais copiado e o mais vazio: atrasa a leitura e não responde nada.
- Hover que levanta, escala e muda sombra ao mesmo tempo. Escolha um sinal.
- Gradiente animado, blob flutuante, partícula, aurora.
- Contador que sobe do zero, texto digitando sozinho, carrossel automático.
- Ícone com animação em loop fora de estado de carregamento.
- Loop infinito de qualquer coisa fora de foco — movimento periférico eterno cansa.

## Regras

- Movimento é hierarquia: se tudo se move, nada chama atenção. O que se move é o que importa. Veja `hierarquia-visual`.
- Prefira movimento pequeno: 4–12px de deslocamento basta. Grande escala só na assinatura.
- Toda animação sobrevive à pergunta "que pergunta do usuário isso responde?". Veja `microinteracoes-com-proposito`.
- `reduced-motion` sempre.

## Checagem

Conte as animações de uma tela. Mais de três tipos? Corte até três, começando pelas decorativas — e veja se alguém sente falta.
