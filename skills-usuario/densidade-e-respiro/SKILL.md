---
name: densidade-e-respiro
description: Calibrar quanta informação cabe por tela e onde o whitespace é intencional. Use em dashboards, tabelas e telas densas, ou quando a interface parece "vazia demais" ou "sopa de dados".
---

# Densidade e respiro

Whitespace não é sobra. É decisão. E densidade não é defeito — é requisito de quem usa a ferramenta o dia inteiro.

## Escolha a densidade pelo uso

| Uso | Densidade | Altura de linha em tabela |
|---|---|---|
| Marketing, editorial, onboarding | baixa | — |
| Produto de uso ocasional | média | 44–48px |
| Ferramenta de uso diário (trading, admin, ERP) | alta | 32–36px |

Aplicar densidade de marketing num dashboard é o erro mais comum de design gerado: cards enormes com um número cada, três por tela, e o operador rolando a página o dia inteiro. Quem usa a ferramenta 8h quer **mais** dado por tela, não menos.

Ofereça um toggle de densidade se o público for misto — muda só os tokens de padding.

## Onde o respiro tem que existir, mesmo denso

Densidade alta não significa espaço zero. Significa espaço **realocado**:

- Margem externa da tela pode encolher.
- Padding de célula pode encolher.
- **O espaço entre grupos não encolhe.** É ele que mantém a tela legível. Ver [[espacamento-consistente]].

Em vez de mais espaço, use divisores sutis, superfícies alternadas e alinhamento para separar. Borda de 1px em `--border` custa 1px e faz o trabalho de 16px de gap.

## Whitespace intencional

Espaço grande em um lugar só, com propósito:

- Ao redor do elemento mais importante — isolamento é hierarquia (ver [[hierarquia-visual]]).
- Entre seções da página, para marcar mudança de assunto.
- Nas margens de texto longo, para dar sossego à leitura.

Espaço grande **em todo lugar** é diferente: vira aquela landing arejada e sem personalidade, onde cada seção tem 120px em volta e nada se destaca porque tudo está igualmente isolado.

## Sinais de calibragem errada

**Vazio demais:** você precisa rolar para ver 3 informações; cards com 40% de área ocupada; `min-height` inventado para "encher".

**Denso demais:** não dá para saber onde um item termina; alvos de toque abaixo de 44×44px no mobile; nenhum ponto de descanso para o olho em uma tela inteira.

## Teste

Encha a tela com **dados reais e volumosos** — o nome mais longo, 500 linhas, o texto mais comprido. Layout desenhado com "Lorem ipsum" e três linhas de exemplo sempre quebra em produção. Ver [[estados-de-componente]].

Relacionado: [[espacamento-consistente]], [[hierarquia-visual]], [[cards-e-listas]]
