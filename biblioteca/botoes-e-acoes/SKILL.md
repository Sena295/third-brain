---
name: botoes-e-acoes
description: Define hierarquia de botões e mantém o nome da ação constante do início ao fim do fluxo. Use ao desenhar qualquer fluxo com CTAs, formulários, modais ou confirmações.
---

# Botões e ações

O nome da ação é um contrato. Se o botão diz "Criar projeto", o modal se chama "Criar projeto" e o botão de confirmar também diz "Criar projeto". Trocar para "Enviar" no último passo é onde o usuário hesita.

## Hierarquia

- **Primário** (preenchido, cor de acento): um por tela. Veja `cor-de-acento`.
- **Secundário** (contorno ou neutro sólido): ações de apoio.
- **Terciário / ghost / link**: cancelar, voltar, ações raras.
- **Destrutivo**: cor de perigo, e nunca em posição de primário por acidente. Confirmação só quando é irreversível — para o resto, prefira desfazer.

## Regras

- Rótulo em voz ativa, verbo + objeto: "Salvar alterações", não "Enviar" nem "OK". Veja `microcopy-em-voz-ativa`.
- Cancelar nunca é primário e nunca tem a mesma força visual do confirmar.
- Ordem consistente no projeto inteiro (no web, geralmente secundária à esquerda, primária à direita). Escolha uma e nunca alterne.
- `<button>` para ação, `<a>` para navegação. Div com onClick é bug de acessibilidade. Veja `semantica-e-aria`.
- Estado assíncrono: largura fixa, rótulo em gerúndio ("Salvando…"), botão desabilitado, e nada de duplo envio.
- Ícone sozinho exige `aria-label` e tooltip.
- Alvo mínimo 44px em touch.
- Não desabilite o botão de submit por formulário inválido sem explicar o porquê — mostre o erro ao tentar. Botão morto sem motivo é beco sem saída.

## Checagem

Percorra o fluxo anotando o rótulo em cada passo. Alguma palavra mudou pelo caminho? Corrija para uma só.
