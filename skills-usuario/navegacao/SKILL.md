---
name: navegacao
description: Estruturar e nomear a navegação pelo que o usuário controla, não pela arquitetura interna do sistema. Use ao definir menu, sidebar, abas, breadcrumb ou estrutura de rotas de um produto.
---

# Navegação

O menu é o mapa mental que o usuário vai formar do seu produto. Se ele espelha o organograma da empresa ou o schema do banco, o usuário herda um modelo mental que não é dele.

## Nomeie pelo que a pessoa controla

| Não | Sim |
|---|---|
| Entidades | Faturas |
| Gerenciamento de recursos | Meus arquivos |
| Configurações do sistema | Preferências |
| Dashboard | Visão geral |
| Módulo de integrações | Conexões |

Substantivo concreto, no vocabulário do usuário. Se o time interno usa uma palavra e o cliente usa outra, ganha a do cliente — mesmo que seja "imprecisa" internamente.

Evite rótulos vazios que servem para qualquer produto: "Recursos", "Soluções", "Plataforma", "Ferramentas". Se o item pode estar em qualquer site do mundo, ele não informa nada.

## Estrutura

- **5 a 7 itens** no nível principal. Acima disso ninguém escaneia — agrupe.
- **Máximo 2 níveis** de profundidade na navegação principal. O terceiro nível vive dentro da página.
- Ordem por **frequência de uso**, não alfabética nem por importância política. O que se usa todo dia fica no topo.
- Coisas de conta e configuração ficam no fim, separadas — nunca no meio das tarefas.

## Estado atual sempre visível

O usuário precisa saber onde está sem pensar:

- Item ativo com **dois** sinais: cor + barra/fundo. Não só cor ([[estados-de-cor]]).
- `aria-current="page"` no item ativo.
- Breadcrumb quando houver hierarquia real de 3+ níveis. Em estrutura rasa, breadcrumb é ruído.
- Título da página bate exatamente com o item de menu que leva a ela. Se o menu diz "Faturas" e a página diz "Gestão de cobranças", você quebrou o vínculo.

## Mobile

- Bottom bar (3–5 itens) para as tarefas principais; drawer para o resto.
- Hambúrguer esconde tudo — aceitável em site, custoso em app de uso diário.
- Não replique a sidebar inteira num drawer e chame de responsivo; escolha o que realmente importa no celular.

## Mecânica

- `<nav>` com `aria-label` quando houver mais de uma (`"principal"`, `"rodapé"`).
- Links de verdade (`<a href>`), navegáveis por teclado, abríveis em nova aba.
- Skip link para pular a navegação — primeiro elemento focável da página. Ver [[semantica-e-aria]].
- Menu suspenso que abre no hover precisa abrir no clique/foco também.

Relacionado: [[microcopy-em-voz-ativa]], [[hierarquia-visual]], [[semantica-e-aria]]
