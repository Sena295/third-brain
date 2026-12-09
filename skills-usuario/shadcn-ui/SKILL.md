---
name: shadcn-ui
description: Usar shadcn/ui como base de componentes acessíveis e customizá-la para não parecer o default. Use ao montar um MVP em React, ao escolher biblioteca de componentes, ou ao adaptar shadcn a uma identidade visual própria.
---

# shadcn/ui

Não é uma biblioteca — é código que você copia para o seu repositório. Isso é a vantagem (você edita) e a armadilha (ninguém edita, e todo projeto fica idêntico).

## Por que vale

Acessibilidade que ninguém quer reimplementar: foco preso em modal, navegação por teclado em menu e combobox, `aria` correto, gestão de foco no fechamento, portais. Isso vem do Radix por baixo e é a parte cara de fazer certo.

## Instalar

```bash
npx shadcn@latest init
npx shadcn@latest add button input dialog select toast
```

Adicione **só o que vai usar**. Cada componente é código no seu repo, com custo de manutenção.

## Onde ele entrega o jogo

O default do shadcn é reconhecível à distância: cinza-neutro, `rounded-md`, borda de 1px, `ring` de foco padrão, Inter. Sai da caixa parecendo todo projeto de 2024.

Customize **antes** de construir telas, não depois:

1. **Tokens.** `globals.css` já define `--background`, `--foreground`, `--primary`, `--ring` etc. em camadas light/dark. Troque pelos seus — ver [[tokens-de-cor]] e [[paleta-por-hue]].
2. **Raio.** `--radius` é uma variável só. `0.25rem` (seco), `0.75rem` (amigável) ou `0` mudam o caráter inteiro. O default `0.5rem` é o mais template de todos.
3. **Fonte.** Troque Inter. Ver [[fontes-com-caractere]].
4. **Botão.** Edite `components/ui/button.tsx`: altura, padding horizontal, peso da fonte, o que é `default` vs `secondary`. Ver [[botoes-e-acoes]].
5. **Sombra e borda.** Escolha um: ou o sistema é de bordas, ou é de elevação. O default mistura os dois.
6. **Anel de foco.** Mantenha visível, mas na cor da marca. Ver [[foco-visivel-por-teclado]].

## Regras de uso

- Componente de `ui/` é primitivo. Não coloque regra de negócio nele. Componha por cima em `components/`.
- Ao editar um primitivo, edite via `cva` variants — não adicione `className` condicional espalhado nas telas.
- Não instale um componente para usar uma vez. `<Dialog>` sim; `<Carousel>` provavelmente não.
- Atualizar shadcn sobrescreve seus arquivos. Faça as customizações via tokens e variants sempre que possível, e revise o diff.

## Não é obrigatório

Para um site institucional ou landing, shadcn é peso morto — HTML e CSS resolvem melhor. Ele brilha em app com formulário, tabela, modal e menu.

Relacionado: [[estados-de-componente]], [[tokens-de-cor]], [[formularios]], [[semantica-e-aria]]
