---
name: botoes-e-acoes
description: Definir hierarquia de botões e nomear ações com o mesmo verbo do início ao fim do fluxo. Use ao construir qualquer tela com ações, formulário, modal ou fluxo de várias etapas.
---

# Botões e ações

Duas coisas: quantos botões competem, e como eles se chamam.

## Uma ação primária por tela

| Nível | Aparência | Quantos |
|---|---|---|
| **Primária** | preenchida com o acento | **uma** por tela ou modal |
| **Secundária** | neutra com borda, ou fantasma | quantas fizerem sentido |
| **Terciária** | link, só texto | ações menores |
| **Destrutiva** | vermelha, ou neutra com texto vermelho | só quando é o ato principal |

Dois botões cheios lado a lado anulam-se — a pessoa para para escolher, e essa pausa é um custo que você criou. "Começar agora" cheio + "Ver demo" como link resolve melhor que dois botões iguais.

Em modal de confirmação, a ação **segura** é a secundária visualmente proeminente e a destrutiva fica clara mas não convidativa. Nunca deixe "Excluir" como o botão grande e colorido que a pessoa clica no automático.

## O nome é constante do início ao fim

Se o botão diz **"Criar relatório"**, então: o modal se chama "Criar relatório", o botão de confirmar diz "Criar relatório", e a mensagem de sucesso diz "Relatório criado". Não vire "Gerar", depois "Salvar", depois "Enviar" no meio do caminho.

Trocar o verbo entre a promessa e a confirmação faz a pessoa duvidar de que está no fluxo certo. É a falha de microcopy mais frequente e a mais fácil de corrigir.

## Escrever o rótulo

- **Verbo + objeto**, em voz ativa: "Salvar alterações", "Excluir conta", "Convidar equipe". Ver [[microcopy-em-voz-ativa]].
- "OK", "Enviar", "Continuar", "Confirmar" sozinhos não dizem o que vai acontecer. Em modal de confirmação, o botão deve repetir o ato: "Excluir 3 arquivos", não "Confirmar".
- 1 a 3 palavras. Sentence case, não Caixa Alta.
- Sem ponto final.

## Mecânica

- Alvo mínimo 44×44px no toque; altura 36–40px em desktop denso.
- Largura mínima para não ficar quadradinho: `min-width: 6rem` em botão curto.
- **Largura fixa entre estados.** "Salvar" → "Salvando…" não pode redimensionar o botão.
- Ícone + texto: ícone à esquerda, `gap` de `--space-2`, ícone alinhado opticamente (não pelo bounding box).
- Botão só com ícone **exige** `aria-label` e tooltip. Ver [[semantica-e-aria]].
- `<button>` para ação, `<a>` para navegação. Nunca `<div onClick>`.
- Loading: desabilite e sinalize com `aria-busy`, mas **não** remova o botão do DOM.

## Estados obrigatórios

default, hover, focus-visible, active, disabled, loading. Ver [[estados-de-cor]].

Disabled precisa de motivo: tooltip ou texto abaixo dizendo o que falta. Botão desabilitado sem explicação é um beco sem saída.

Relacionado: [[estados-de-cor]], [[microcopy-em-voz-ativa]], [[cor-de-acento]], [[formularios]]
