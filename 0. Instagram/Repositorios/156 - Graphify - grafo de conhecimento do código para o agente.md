# Graphify - grafo de conhecimento do código para o agente

- **Post:** https://www.instagram.com/p/DdPo2pgEeVG/
- **Autor:** @fabianocarvalhojr
- **Publicado em:** 13/09/2026
- **Categoria:** Repositorios

## Resumo

Mapeia o projeto num grafo consultável (/graphify) para o agente não reler tudo; construção local sem custo de modelo

## Links

- https://github.com/Graphify-Labs/graphify -- Transforma código e docs em grafo de conhecimento consultável
- https://graphify.com -- Graphify: contexto compartilhado do código para agentes

## Legenda original

O agente para de reler teu projeto inteiro e passa a consultar um índice
São 116 mil estrelas, licença Apache, e construir o índice não consome crédito de modelo.
(Já salva esse post pra não se esquecer, vai me agradecer depois)
O problema, a solução e os números reais:
1️⃣ O que está te custando hoje
Todo agente começa cada sessão lendo o projeto de novo. Em projeto grande isso queima contexto antes de você pedir qualquer coisa, e você paga por essa leitura toda vez.
2️⃣ A ideia
Montar um grafo de como o código se conecta, uma vez, e depois consultar só o pedaço que importa pra pergunta.
3️⃣ Por que isso não é novidade
É a mesma ideia que banco de dados usa há cinquenta anos: consultar um índice sai mais barato que reler a biblioteca inteira. O novo é aplicar ao contexto do agente.
4️⃣ Construir custa zero de modelo
A tabela do projeto é explícita: crédito de modelo pra construir o grafo, zero. A construção roda local.
5️⃣ O número que circula errado
Fala-se em 70% menos token. Esse número não está na documentação. O que está publicado é ganho de acurácia, de 70,8% pra 82,0%.
6️⃣ A diferença entre os dois
Acurácia maior quer dizer que ele acerta mais. Economia de token quer dizer que gasta menos. São promessas diferentes, e quem adota esperando a segunda pode se frustrar.
7️⃣ Quando não vale
Em projeto de dez arquivos o grafo não tem o que resolver. Ele cobra tempo de construção e só paga em código grande.
Teste com uma pergunta difícil do teu projeto, com e sem o índice, e compara a resposta. Benchmark de terceiro não diz se serve pro teu código.
Comenta WSWNR que eu te mando o link e os benchmarks reais
