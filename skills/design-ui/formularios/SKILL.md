---
name: formularios
description: Constrói formulários com labels visíveis, validação no momento certo e mensagens claras. Use ao criar cadastros, checkouts, configurações ou qualquer entrada de dados.
---

# Formulários

Formulário é onde o produto pede algo do usuário. Cada campo é um custo — comece cortando campos.

## Estrutura

- Uma coluna. Formulário em duas colunas quebra o fluxo de leitura (exceção: pares curtos e óbvios, como cidade/UF).
- Label visível sempre, acima do campo. Placeholder não é label: some ao digitar, falha em contraste e destrói a revisão do que foi preenchido.
- Placeholder só para exemplo de formato ("(11) 99999-0000"), ou nada.
- Marque o que é **opcional**, não o que é obrigatório — normalmente há menos opcionais.
- Ajuda contextual perto do campo, não em tooltip escondido.
- Agrupe com `<fieldset>`/`<legend>`; conecte com `<label for>`; `autocomplete` correto (`email`, `current-password`, `postal-code`), `inputmode` e `type` certos para o teclado do celular.

## Validação

- Valide no `blur` do campo, não a cada tecla. Erro que aparece enquanto se digita o primeiro caractere é hostil.
- Revalide no submit e leve o foco ao primeiro campo com erro.
- Erro fica ao lado do campo, ligado por `aria-describedby`, com `aria-invalid`. Um resumo no topo só em formulários longos.
- Mensagem diz o que fazer: "A senha precisa de 8 caracteres" > "Senha inválida". Veja `mensagens-de-erro-especificas`.
- Nunca limpe os campos preenchidos após um erro.
- Aceite formatos variados (com e sem máscara, espaços, maiúsculas) e normalize você mesmo.

## Regras

- Estado de envio no botão, com bloqueio de duplo submit. Veja `botoes-e-acoes`.
- Salve rascunho em formulário longo, ou avise antes de sair.
- Erro vermelho + ícone + texto, nunca só cor. Veja `contraste-acessivel`.

## Checagem

Preencha o formulário inteiro só com teclado e depois com um leitor de tela. Consegue saber o que cada campo quer e o que deu errado?
