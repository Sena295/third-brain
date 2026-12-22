---
name: cor-de-acento
description: Define e restringe uma única cor de destaque, usada com moderação para guiar a atenção. Use quando a interface tiver cores demais competindo, ou ao decidir onde a cor forte pode aparecer.
---

# Cor de acento

Uma cor de destaque. Uma. Se tudo é destaque, nada é.

## Regras

- Orçamento: o acento ocupa até ~10% da área colorida da tela. Passou disso, virou cor de fundo e perdeu a função.
- Reserve o acento para a ação primária, o estado ativo e o dado que importa. Nunca para decoração de fundo, ícone genérico ou borda de card.
- Uma ação primária por tela. As demais viram secundária (neutra) ou ghost. Veja `botoes-e-acoes`.
- Erro, sucesso e aviso não são acentos — são cores semânticas, com uso próprio e igualmente restrito.
- O acento precisa de par acessível nos dois temas: uma versão para preencher (fundo com texto claro) e outra para texto sobre fundo (mais escura/clara). Veja `contraste-acessivel`.
- Se o design pede uma segunda cor forte, isso normalmente é sinal de que falta hierarquia, não de que falta cor. Veja `hierarquia-visual`.

## Onde gastar a ousadia

A cor mais forte do projeto deve aparecer no `elemento-assinatura` e em quase nenhum outro lugar. O resto da interface fica em neutros disciplinados. É esse desequilíbrio que faz a tela parecer desenhada por gente.

## Checagem

Print da tela desfocado a 10px: os pontos de acento apontam exatamente para o que o usuário deve fazer? Se aparecem manchas coloridas irrelevantes, corte.
