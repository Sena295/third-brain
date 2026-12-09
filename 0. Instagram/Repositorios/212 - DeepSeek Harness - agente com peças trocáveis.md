# DeepSeek Harness - agente com peças trocáveis

- **Post:** https://www.instagram.com/p/Dco9eZ3D_QU/
- **Autor:** @fabianocarvalhojr
- **Publicado em:** 29/08/2026
- **Categoria:** Repositorios

## Resumo

Harness MIT em que modelo, ferramentas, memória e loop do agente são peças de encaixe; aceita modelo local

## Links

- https://github.com/deepseek-ai/deepseek-harness -- Harness de agente da DeepSeek baseado em plugins

## Legenda original

195 mil estrelas em 11 dias no repositório que troca o modelo do agente por uma linha
Toda ferramenta de agente que você usa hoje te prende no modelo dela. A DeepSeek publicou de graça uma que faz o contrário.
(Já salva esse post se você paga API de modelo todo mês)
Chama DeepSeek Harness, licença MIT, então dá pra usar comercialmente sem pedir licença pra ninguém.
A ideia é que tudo lá dentro é peça de encaixe:
1️⃣ O modelo é peça
Você roda com o que quiser, inclusive modelo local na tua máquina, sem mandar nada pra fora e sem pagar API.
2️⃣ As ferramentas são peça
Tira e põe outra no lugar sem reescrever o resto.
3️⃣ A memória é peça
Troca a forma de guardar contexto sem tocar no agente.
4️⃣ O loop do agente é peça
Esse é o miolo da coisa, e até ele você troca.
O que muda a conta de verdade: o mesmo agente pode usar modelos diferentes em partes diferentes da tarefa. Onde o dinheiro vaza não é no preço do token, é em mandar tudo pro modelo mais caro por comodidade. Renomear arquivo, formatar resposta, checar se um dado existe, nada disso precisa do topo de linha, e é a maior parte das chamadas.
Está em developer preview e quebra compatibilidade com frequência, então o lugar dele hoje é bancada de teste, não produção. E a direção já está dada: agente de código está virando peça de encaixe, e quem amarrou o produto inteiro num fornecedor só vai ser o último a poder mudar de ideia.
Comenta M2EKR que eu te mando o link do repositório e o critério que eu uso pra dividir tarefa entre modelo caro e barato
