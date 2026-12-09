# Colibri - roda GLM-5.2 (744B) em CPU sem GPU

- **Post:** https://www.instagram.com/p/DeKD6UxH_2c/
- **Autor:** @fabianocarvalhojr
- **Publicado em:** 06/10/2026
- **Categoria:** Repositorios

## Resumo

Engine em C que mantém experts ativos na RAM (~10GB) e faz streaming do resto do disco; coli chat / coli serve (API OpenAI)

## Links

- https://github.com/JustVugg/colibri -- Motor de inferência para rodar modelos MoE gigantes em CPU/RAM

## Legenda original

Comente "KLNPR" e eu te mando o link do GitHub e o guia completo de instalação no seu direct.
Um modelo de 744 bilhões de parâmetros rodando num computador sem placa de vídeo, offline, sem conta de token e sem nada sair da sua máquina.
Se chama Colibri, é aberto, escrito em C, e roda o GLM-5.2 da Z.ai. O truque é que o modelo só usa uma parte pequena de cada vez: a parte fixa fica na RAM ocupando uns 10 GB, e o resto fica no disco e é lido conforme o modelo pede. Depois de instalado, o coli chat abre a conversa e o coli serve vira uma API local no mesmo formato da OpenAI.
O preço é disco e paciência. O modelo que o projeto recomenda hoje ocupa 429 GB, e numa máquina comum ele gera menos de 1 token por segundo, então uma resposta pode levar minutos. Ele serve pra documento que não pode sair da empresa, rodando de noite, e não pra substituir a API no dia a dia.
No material eu te mando o requisito real de disco e memória, a instalação em Mac, Linux e Windows, como medir a velocidade na sua máquina, a API local e a conta de quando vale rodar local.
Comenta "KLNPR" que eu te mando no seu direct. Se for a primeira vez, a mensagem chega nas solicitações de mensagem.
Salva esse post pro dia que você precisar processar dado sigiloso.
