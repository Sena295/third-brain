---
name: navegacao
description: Estrutura menus e rótulos pelo que o usuário controla, não pela arquitetura interna do sistema. Use ao definir a navegação de um app ou site, ou quando os usuários não acham funcionalidades.
---

# Navegação

Rótulo de navegação é vocabulário do usuário, não organograma da empresa nem nome de tabela.

- "Cobranças", não "Módulo de Billing".
- "Sua equipe", não "Gestão de entidades".
- "Integrações", não "Webhooks e API Gateway".

Se o item só faz sentido para quem conhece o código, ele está errado.

## Estrutura

- 5 a 7 itens no nível principal. Mais que isso vira lista, e lista ninguém lê.
- Profundidade máxima de 2 níveis em produto. O terceiro nível vive dentro da página.
- Agrupe por tarefa ("o que eu quero fazer"), não por tipo de objeto — a não ser que o produto seja, de fato, sobre os objetos.
- Um lugar só por destino: o mesmo item não aparece em dois menus com nomes diferentes.
- Ações de conta, cobrança e configurações ficam separadas da navegação de trabalho.

## Regras

- Estado ativo sempre visível, e por mais de uma pista (cor + peso + marcador). Veja `estados-de-cor`.
- Breadcrumb quando há hierarquia real; título de página que confirma onde se está.
- `<nav>` com `aria-label`, lista de links reais, `aria-current="page"` no ativo. Veja `semantica-e-aria`.
- Skip link para o conteúdo principal, primeiro item focável da página.
- Mobile: itens principais acessíveis sem abrir menu quando possível; bottom nav com no máximo 5.
- Busca não substitui estrutura ruim — mas em produto com muito conteúdo ela é item de primeira classe.
- URL é navegação: caminho legível, estado em query param, voltar do navegador funcionando.

## Checagem

Peça para alguém achar três funcionalidades sem dicas. Onde a pessoa hesita, o rótulo está na linguagem do sistema.
