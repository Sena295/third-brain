# 15 prompts de vibe coding (PRD ao skill)

- **Post:** https://www.instagram.com/p/Db0thZSjMKZ/
- **Autor:** @fabianocarvalhojr
- **Publicado em:** 09/08/2026
- **Categoria:** Prompts

## Resumo

PRD, CLAUDE.md, plan mode, spec-driven, plano de implementação, MCP, banco, segurança, debug, testes, código morto, commits, hooks, skill

## Links

- (nenhum link explícito no post)

## Texto completo do post (prompts)

> Texto extraído automaticamente da legenda, da fala (transcrição) e das imagens (OCR). O OCR pode ter pequenos erros de leitura; confira no post original.

### Legenda

15 prompts separam quem vibe coda um app que fica de pé de quem passa a noite consertando o próprio código.
(Já salva esse post pra não esquecer o passo a passo)
Eles cobrem o fluxo inteiro, do PRD até virar skill.
1️⃣ Antes da primeira linha
Um pro PRD completo, um pro CLAUDE.md, um pro plan mode ultra, e um pra desenvolvimento guiado por especificação.
2️⃣ Desenho e encanamento
Briefing de UI e UX, plano de implementação passo a passo, servidor MCP conectado e banco de dados plugado.
3️⃣ A parte que todo mundo pula
Achar falha de segurança, debugar rápido, testar de ponta a ponta, limpar código morto, commit limpo no Git e hooks como proteção.
4️⃣ O que mais muda o dia
Pegar a tarefa que você repete toda semana e transformar numa skill.
Eu rodo esse fluxo na Lasy AI todo dia: planejo antes de codar, revisão de segurança, debug com evidência, e o que repete vira skill.
Comenta USPNR que eu te mando os 15 prompts completos com o setup pra você rodar o fluxo inteiro hoje

### Transcrição do vídeo

[lang=pt] 15 prompos de vibecode em 30 segundos. Para escrever um PRD completo, para criar o seu arquivo cloud.md, para criar um prompt de Plum Mode Ultra, para desenvolvimento guiado por aspecto de recurso, para um briefing completo de design, de YOX, para um plano de implementação, consequência de construção, passo a passo, para conectar um servidor mcp, para plugar o seu banco de dados, para achar falhas de serse bugar um erro rápido, para testar sua aplicação de ponta a ponta, para limpar a código morto, para escrever com o HomeSlink no Git, para configurar hooks como proteção, para transformar uma tarefa repetitiva no SQL, se quer todos esses prompos no lugar só comenta o código da legenda que eu te mando link completo.

### Texto nas imagens (OCR)

```text
ModoPlanotlirs
CrieseuCLALDE
teOrie
BriefCe
Punodelple
ServidorMCP
umErroRap
15Vibe Coding
Tranofors
TeuteSeuAplicatihe
Promptsem30segundos
Crie o seu CLAUDE.md
Leia todaesta basedecodigo e depois gereum CLAUDE.md.
Inclua:
*0queesteprojetoé,em2linhas
*A stack e as versoes que importam
* ComandoS:[DEV/BUILD /TEST /LINT]
*Arquitetura:onde cada coisa ficae porque
*Convencoes de codigo que vocereaumente detectar no codigo
* Regras rigidas:[SEUS INEGOCIAVEIS] -o que
nunca tocar sem perguntar
* Pegadinhas que um novo engenheiro encontraria na semana 1
Escreva as regras como instrucoes curtas.Nada generico
apenas o que é verdade para EsTE repositorio.Se vocenao
tiver certeza sobre alguma regra,pergunte para mim em vez
deinventa-la.
Desenvolvimento guiado
por especificacao
Nos criamos a especificacao primeiro.Escreva uma
especificacaopara:[FUNCIONALIDADE]
Contexto:[QUEM USA+POR QUE AGORA]
Formato da especificacao:
*Comportamento:dado/quando /entao,todos os casos
caminho feliz,casos extremos e estados de fatha
* Contrato de API:entradas,saidas,formatos de erro,
codigos de status
*Dados:mudancas de esquema +migracoesnecessarias
Estados de UI:carregando,vazio,erro,sucesso
*Nao objetivos:o que esta especificacao deliberadamente
nao cobre
Depois que eu aprovar a especificacao,implLemente EXATAMENTE
a especificacao. Se a reatidade exigir algum desvio,pare,
atualizea especificacao,obtenhameu ok e so entao continue.
Aespecificacao éa fonte daverdade,nao o codigo.
Plano de implementacao
CrieUm plano de implementacao para:[ESPECIFICACAo]
PRD APROVADO)
* Organize as etapas para que o app compile e rode
aposCADA etapa
* Em cada etapa:arquivos alterados,o que muda e
como eu verifico que funcionou
* Sinalize etapas que precisem de migracao ou de
uma nova dependencia
*Coloqueprimeiro as incognitas mais arriscadas
*Tamanho de cada etapa:[P/ M / G]
Entregue uma sequencia numerada de construcao que eu
possa executar uma etapa por vez. Espere meu "vai"
entre as etapas.
Conecte um servidor MCP
Configure Um servidor MCP para:[SERVICo / API]
O que eu preciso que ele faca:[TRABALHOS A SEREM FEITOS]
1.Verifique primeiro se existe um servidor oficial ou
bem mantido-cite sua fonte
2.Se existir:comando exato de instalacao + configuracao
do .mcp.json,escopada paraeste projeto
3.Senao existir:gere umesqueleto com o MCPSDK-
ferramentas,auth,tratamento de erros e respostas tipadas
4.Adicione APENAS as ferramentas que eu realmente
voUUSar[LISTA]
5.Passe os segredos por [VARS DE AMBIENTE],nunca
fixe chaves no arquivo de configuracao
6. Verifique a conexao e execute uma ferramenta de
pontaa ponta,depois memostrea saida
7.Documente cada ferramenta em 1 Linha para que
sessoes futuras saibam quando usa-la
Depure um Erro Rapido
Depure este erro. NAo chute.
ErrO: [COLE O ERRO COMPLETO + STACK TRACE]
Quando acontece:[PASSOS PARA REPRODUZIR]
1.Leia o stack trace,abra os arquivos exatos
envolvidos
2. Diga em 1 linha qual era o comportamento
esperado vs.o real
3.Liste 3hipoteses,em ordem de probabilidade
4.Prove ou descarte cada uma com logs ou um
teste pequeno --evidencia,nao achismo
5.Corrija a causa raiz,nao o sintoma
6.Procure no repositorio o mesmo padrao -- se
pode quebrar aqui,quebra em outro lugar
7. Adicione um teste de regressao que falhe sem
acorrecao
8.Me diga em 2linhas por que quebrou e por que
isso nao pode quebrar desse jeito de novo
Limpe Codigo Morto
Encontre edeletecodigo morto neste repositorio.
ESCOPO:[REPO INTEIRO PASTA ESPECIFICA]
* Exportscomponentes,hooks e utilsnaoutilizados
* Blocos inalcancaveis + trechos comentados
* Dependencias nopackage.jsonque nada importa
*Feature flagsobsoletaspresas emsempre Ligadas ou
sempredesligadas
* Logica duplicada que deveria virar uma so
* Classes css mortas e assets nao utilizados
Verifique com uma busca antes de CADA exclusao -
imports dinamicos e referencias em strings contam.
Delete em commits pequenos,rode [BUILD + TESTES]
apos cada um e informe o total de linhas removidas,
alem de qualquer coisa sobre a qual voce nao tinha
100%de certeza.
Hooks como Trilhos de Seguranca
Configure hooks do Claude Code como trithos de
segurancaaqui.
StaCk: [SEU STACK + GERENCIADOR DE PACOTES]
* PostTooLUse:rode [LINT+TYPECHECK]aposcada
edicao de arquivo e devolva os erros imediatamente
* PreToolUse:bLoqueie edicoes em[CAMINHOS
PROTEGIDOS:MIGRATIONS,.ENV,CONFIG DE PRODUCAO)
* Stop:rode [SUfTE DE TESTES] antes de Uma sessao
terminar
* Notification:me avise com [SoM /SLACK]quando
meu inputfornecessario
Escrevaos scripts doshooks +asentradasno
settings.json.Mantenha cada script com menos de
2o linhas e saia com codigo nao zero,com uma
mensagem clara,para que o agente saiba exatamente
o que corrigir.Depois acione cada hook de proposito
e memostre ele disparando.
PlanodeImplementacio
eusptaro detrplenentaclopara:
SPCCFLCACAO/POD APROMADA)
S.Veririoo we ecivte snserviter ofictst oy
bon notldo prtnstro-dovele tus forte
2. fe ectutirtCosods erate r tntalacho
rude sple Ciaspstee
o.rop-Jece tenflouradspere cirteprejeto
adopatoo:argitvoetocados,oquemuda,
coo verifica ue functonou
ferrpoentas,oeth, tretanento Ce errc.
targiepaaocaque orecisande nigroclo
renpentas tiotdes
urova deperddncla
AelcterssCasas ferranentas qun realndete
Colopie os descorbeciodos mais arriecados
peltairo
Faste sogudos vte vaetels de oeleloste,
Tanachode cadapasso:[P/H/G]
Funce teerteous ehares no erpalve de centig
s Ccrutle e Chahe uns Ferratenta
eutuberourdoos-ls
quer todos
```
