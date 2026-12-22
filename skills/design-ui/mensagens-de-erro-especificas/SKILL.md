---
name: mensagens-de-erro-especificas
description: Escreve mensagens de erro que dizem o que houve e o que fazer, sem pedir desculpa nem culpar o usuário. Use ao tratar falhas de formulário, API, upload, pagamento ou permissão.
---

# Mensagens de erro específicas

Sem "Ops!", sem "Desculpe", sem "Algo deu errado". Diga o que houve e o que fazer.

## Fórmula

**O que houve** + **por quê (se souber)** + **o que fazer agora**.

- Ruim: "Erro ao processar. Tente novamente mais tarde."
- Bom: "Não conseguimos cobrar o cartão final 4242 — o banco recusou. Use outro cartão ou fale com o seu banco."
- Ruim: "Arquivo inválido."
- Bom: "Este arquivo tem 32 MB. O limite é 25 MB. Comprima o PDF ou envie em partes."

## Regras

- Nunca culpe o usuário: "O e-mail precisa de um @", não "Você digitou errado".
- Nunca exponha stack trace, código interno ou nome de tabela — mas dê um ID de erro copiável quando o suporte for necessário.
- Diga se é temporário. Se é, ofereça tentar de novo (e tente sozinho quando for seguro).
- O erro fica onde o problema está: campo com erro mostra o erro ao lado, não só num toast. Veja `formularios`.
- Toast some; erro que exige ação não pode sumir sozinho.
- Preserve o trabalho do usuário. Erro que apaga o formulário é dois erros.
- Um erro por problema. Cinco toasts para uma falha de rede é ruído.
- Distinga: não encontrado ≠ sem permissão ≠ fora do ar ≠ entrada inválida. Cada um pede texto e ação diferentes.
- Erro visual: ícone + texto + cor, nunca só cor. Veja `contraste-acessivel` e `semantica-e-aria` (`aria-live`, `aria-invalid`).
- Voz ativa e curta. Veja `microcopy-em-voz-ativa`.

## Checagem

Para cada erro do produto, responda: a pessoa sabe o que fazer em seguida? Se a única saída é "tentar de novo mais tarde", o texto ainda não está pronto.
