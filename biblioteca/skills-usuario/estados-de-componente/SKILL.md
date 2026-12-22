---
name: estados-de-componente
description: Cobrir loading, vazio, erro, parcial e sucesso em todo componente que busca ou envia dados. Use ao construir qualquer tela conectada a API, e ao revisar uma interface que só foi testada com o caminho feliz.
---

# Estados de componente

Todo componente que depende de dado tem no mínimo cinco estados. Design gerado desenha um: o cheio, com dados perfeitos.

## Os cinco

1. **Vazio** — não há dados ainda (nunca houve)
2. **Carregando** — buscando
3. **Erro** — falhou
4. **Parcial** — carregou, mas incompleto/filtrado a zero
5. **Cheio** — o caso feliz

Vazio-inicial e vazio-por-filtro são estados **diferentes** e o texto tem que ser diferente: "Você ainda não tem faturas" vs. "Nenhuma fatura entre 01/03 e 15/03 — limpar filtros".

## Vazio

O estado vazio é a primeira coisa que um usuário novo vê. Trate como onboarding, não como erro:

- Diga o que aparece aqui quando houver dados.
- Ofereça a ação que sai do vazio ("Criar primeira fatura").
- Sem ilustração genérica de caixa vazia. Se couber ilustração, que seja do universo do produto — ver [[imagem-e-textura]].

## Carregando

- **< 300ms:** não mostre nada. Spinner que pisca é pior que espera.
- **300ms – 2s:** skeleton com a **forma real** do conteúdo que vem. Skeleton genérico de três barrinhas cinza causa salto de layout quando o conteúdo chega.
- **> 2s:** progresso com texto do que está acontecendo ("Consultando 3 anos de histórico…").
- Reserve o espaço final (`min-height`, `aspect-ratio`) para não empurrar a página.
- Ação do usuário (submit): desabilite o botão, troque o rótulo para o gerúndio ("Salvando…"), mantenha a largura fixa para não pular.

## Erro

- Diga **o que** falhou e **o que fazer agora**. Ver [[mensagens-de-erro-especificas]].
- Erro em um componente não derruba a tela toda — isole em boundary.
- Ofereça "Tentar de novo" e preserve o que o usuário digitou. Perder o formulário é o pior desfecho possível.
- Distinga: falha de rede (tentar de novo), sem permissão (pedir acesso), não encontrado (voltar), erro do servidor (avisar suporte).

## O teste

Simule cada estado explicitamente. Em Storybook ou numa rota de dev — não "quando acontecer eu vejo".

Dados adversos que precisam ser testados: nome com 80 caracteres, valor negativo, lista com 1 item, lista com 10.000, campo nulo, texto em árabe/RTL, número enorme. Ver [[densidade-e-respiro]].

Relacionado: [[estados-de-cor]], [[mensagens-de-erro-especificas]], [[cards-e-listas]], [[transicoes-de-estado]]
