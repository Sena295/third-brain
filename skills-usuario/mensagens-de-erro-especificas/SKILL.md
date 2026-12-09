---
name: mensagens-de-erro-especificas
description: Escrever mensagens de erro que dizem o que aconteceu e o que fazer, sem pedir desculpa nem culpar o usuário. Use ao tratar qualquer falha de validação, rede, permissão ou servidor.
---

# Mensagens de erro específicas

Erro é o momento em que o usuário mais precisa de você e o momento em que a maioria das interfaces some.

## A fórmula

**O que aconteceu + por quê + o que fazer agora.** Nessa ordem, em uma ou duas frases.

| Não | Sim |
|---|---|
| Erro ao processar | Não conseguimos cobrar seu cartão — ele expirou em 03/2025. Atualize os dados. |
| Campo inválido | CPF precisa de 11 dígitos — faltam 2. |
| Algo deu errado | O upload falhou porque o arquivo tem 240 MB (limite: 100 MB). |
| Erro 403 | Você não tem acesso a este relatório. Peça ao administrador do time. |
| Falha na conexão | Sem conexão. Salvamos seu rascunho — ele será enviado quando você voltar. |

## Regras

**Não peça desculpa.** "Desculpe, ops, infelizmente" gasta a atenção do usuário sem resolver nada. Seja direto e útil.

**Não culpe o usuário.** "Você digitou errado" → "O e-mail precisa de um @". A frase descreve o requisito, não o defeito da pessoa.

**Não mostre o erro técnico cru.** `NullPointerException at line 428` não ajuda ninguém. Mas ofereça um código curto ou um "detalhes" recolhido — para o suporte, não para a tela principal.

**Nunca perca o trabalho.** Se o envio falhou, o formulário continua preenchido. Isso vale mais que qualquer texto bem escrito.

## Onde a mensagem aparece

- **Erro de campo:** junto ao campo, e o foco vai para ele. Ver [[formularios]].
- **Erro da ação:** perto do botão que a disparou, não em toast que some em 3s.
- **Erro da tela:** no lugar do conteúdo, com ação de recuperação. Ver [[estados-de-componente]].
- **Erro global:** banner persistente no topo.

Toast é o pior lugar para erro que exige ação: some antes de a pessoa ler e não é acessível a quem usa leitor de tela sem `aria-live` correto ([[semantica-e-aria]]).

## Dar saída

Toda mensagem de erro precisa oferecer um caminho:

- "Tentar de novo" (com backoff, e desabilitado enquanto tenta)
- "Voltar para X"
- "Falar com o suporte" com o contexto já preenchido
- Ou simplesmente a instrução exata do que corrigir

Erro sem saída é beco. Se genuinamente não há nada a fazer agora, diga isso e diga quando tentar de novo.

## Prevenir

A melhor mensagem de erro é a que não acontece: valide formato enquanto a pessoa preenche (depois do primeiro blur), aceite variações de formato em vez de exigir uma, mostre limites **antes** ("máx. 100 MB") e desabilite o que não é possível — com o motivo escrito.

Relacionado: [[microcopy-em-voz-ativa]], [[formularios]], [[estados-de-componente]], [[estados-de-cor]]
