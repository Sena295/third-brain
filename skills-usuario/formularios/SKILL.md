---
name: formularios
description: Construir formulários com labels, validação e mensagens que funcionam — incluindo teclado, leitor de tela e autofill. Use ao criar qualquer formulário, checkout, cadastro ou tela de configurações.
---

# Formulários

O formulário é onde o usuário faz o trabalho e onde a interface mais costuma falhar.

## Label sempre

Label visível acima do campo. Sempre.

- **Placeholder não é label.** Ele some quando a pessoa digita, some do leitor de tela, e falha em contraste.
- Label associado de verdade: `<label for="email">` + `id="email"`. Clicar no label tem que focar o campo.
- Placeholder serve para exemplo de formato: `(11) 98765-4321`.
- Ajuda extra vai em texto abaixo do campo, ligado por `aria-describedby` — não em tooltip escondido.

## Estrutura

- **Uma coluna.** Duas colunas quebram a ordem de tabulação e a leitura. Exceção: pares naturalmente curtos (CEP+número, mês+ano).
- Agrupe por assunto com `<fieldset>` + `<legend>`, ou por espaçamento claro. Ver [[espacamento-consistente]].
- **Peça menos.** Todo campo tem custo de conversão. Cada um precisa de justificativa; se ninguém sabe por que aquele campo existe, remova.
- Marque o que é **opcional**, não o que é obrigatório — se quase tudo é obrigatório, o asterisco vira ruído.

## Validação

- **Não valide enquanto digita pela primeira vez.** Marcar erro no e-mail na terceira letra é hostil.
- Valide no **blur**, e depois disso valide ao digitar (para mostrar a correção acontecendo).
- No submit, valide tudo, **foque o primeiro campo com erro** e liste os erros no topo se forem muitos.
- Nunca limpe os dados que a pessoa digitou por causa de um erro.
- Máscara com cuidado: aceite colar em qualquer formato e normalize você mesmo (CPF com ou sem ponto, telefone com ou sem DDD).

## Erro no campo

```html
<input id="cpf" aria-invalid="true" aria-describedby="cpf-err">
<p id="cpf-err" role="alert">CPF precisa de 11 dígitos — faltam 2.</p>
```

Cor vermelha **+ ícone + texto**. O texto diz o que houve e como resolver. Ver [[mensagens-de-erro-especificas]].

## Coisas que o navegador já faz — deixe fazer

- `type="email"`, `"tel"`, `"url"`, `"number"` — teclado certo no mobile.
- `autocomplete="email" | "name" | "cc-number" | "postal-code"` — reduz abandono de verdade.
- `inputmode="numeric"` para código e OTP.
- `<form>` de verdade, com submit no Enter.

## Antes de fechar

- [ ] Navegável só pelo teclado, ordem de tab lógica
- [ ] Foco visível em todo campo ([[foco-visivel-por-teclado]])
- [ ] Alvos ≥ 44px no mobile
- [ ] Submit duplo bloqueado
- [ ] Estado de envio e de erro do envio ([[estados-de-componente]])
- [ ] Sucesso diz o que aconteceu e qual o próximo passo

Relacionado: [[botoes-e-acoes]], [[mensagens-de-erro-especificas]], [[semantica-e-aria]], [[shadcn-ui]]
