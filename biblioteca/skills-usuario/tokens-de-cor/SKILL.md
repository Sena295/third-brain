---
name: tokens-de-cor
description: Definir cor como um conjunto pequeno de tokens semânticos nomeados em vez de hex espalhado pelo CSS. Use ao iniciar qualquer projeto visual, ao refatorar estilos inconsistentes, ou antes de implementar tema claro/escuro.
---

# Tokens de cor

Hex solto no CSS é o cheiro número um de código gerado. Se `#3b82f6` aparece em 14 lugares, você não tem uma cor de marca — tem 14 decisões independentes que por acaso coincidiram.

## Duas camadas, sempre

**Camada 1 — primitivos.** A paleta bruta. Nomes descrevem a cor, não o uso.

```css
--indigo-50 … --indigo-900, --neutral-50 … --neutral-950
```

**Camada 2 — semânticos.** O que a UI realmente consome. Nomes descrevem a função.

```css
:root {
  --bg:            var(--neutral-50);
  --surface:       #fff;
  --surface-muted: var(--neutral-100);
  --border:        var(--neutral-200);
  --text:          var(--neutral-900);
  --text-muted:    var(--neutral-500);
  --accent:        var(--indigo-600);
  --accent-fg:     #fff;
}
```

**Nenhum componente lê um primitivo.** Componente lê só semântico. Essa é a regra inteira — é ela que faz [[tema-claro-escuro]] ser uma troca de valores em vez de uma reescrita.

## Quantos

4 a 6 famílias, não mais:

1. Um **neutro** (a maior parte da tela)
2. Uma **cor de marca / acento** — ver [[cor-de-acento]]
3. **Sucesso, erro, aviso** — semânticas de estado
4. No máximo uma secundária, se a marca exigir

Se você precisa de uma sétima família, quase sempre é um degrau a mais de neutro que está faltando.

## Nomear

- Semântico pelo papel: `--text-muted`, `--border-strong`, `--bg-danger-subtle`.
- Nunca pelo valor: `--azul-claro` vira mentira no dark mode.
- Nunca pelo lugar: `--cor-do-header` não é reutilizável.
- Padrão útil: `--{papel}-{variante}` e o par `X` / `X-fg` (fundo e texto que vai sobre ele) para garantir contraste — ver [[contraste-acessivel]].

## Verificar

- `grep -rE '#[0-9a-fA-F]{3,8}' src/` fora do arquivo de tokens deve voltar vazio.
- Toda cor tem par de contraste testado.
- Nenhum token semântico é usado para algo fora do nome dele ("uso `--border` como fundo porque é o cinza certo" — crie o token).

Relacionado: [[paleta-por-hue]], [[tema-claro-escuro]], [[estados-de-cor]], [[contraste-acessivel]]
