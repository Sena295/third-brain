---
name: shadcn-ui
description: Usa shadcn/ui como base de componentes acessíveis e os customiza via tokens, sem cair no visual padrão. Use ao montar UI em React/Next com Tailwind, ou ao acelerar um MVP sem perder acessibilidade.
---

# shadcn/ui

Base acessível de graça (Radix por baixo: foco, teclado, ARIA, portal). O risco é o oposto do de sempre: o default do shadcn é reconhecível. Você usa a base e troca a pele.

## Uso

- `npx shadcn@latest add <componente>`. O código entra no seu repo — edite à vontade, é seu.
- Não instale os 40 componentes. Adicione sob demanda.
- Mantenha `components/ui` como camada primitiva. Componentes de produto ficam em outra pasta e compõem os primitivos. Não espalhe regra de negócio dentro de `ui/`.
- Use `cva` para variantes e o helper `cn` para merge de classes.

## Tirar a cara de shadcn

1. Reescreva os tokens (`--background`, `--foreground`, `--primary`, `--radius`) com sua paleta. Veja `tokens-de-cor` e `paleta-por-hue`.
2. Troque a fonte — o default é o maior denunciador. Veja `fontes-com-caractere`.
3. Mexa no `--radius`: o 0.5rem padrão é o mais reconhecível. Vá para 0 (seco) ou 12–16px (macio), com coerência.
4. Refaça sombra e borda: a maioria dos projetos fica melhor com uma das duas, não as duas.
5. Ajuste altura e padding dos controles para a densidade que você escolheu. Veja `densidade-e-respiro`.
6. Substitua os ícones do Lucide default onde a marca pede outra coisa. Veja `iconografia-coerente`.

## Regras

- Não remova `focus-visible`, `aria-*` nem `sr-only` ao estilizar. É o que você foi buscar ali.
- Todo componente precisa cobrir `estados-de-componente`.
- Ao atualizar shadcn, diff antes de sobrescrever — suas customizações vivem no mesmo arquivo.
