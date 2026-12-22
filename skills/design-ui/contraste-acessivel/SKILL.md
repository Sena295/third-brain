---
name: contraste-acessivel
description: Verifica e corrige contraste de texto, ícones e bordas para WCAG AA em tema claro e escuro. Use ao fechar uma paleta, revisar uma tela pronta, ou sempre que houver texto sobre cor, imagem ou gradiente.
---

# Contraste acessível

AA não é meta ambiciosa, é o piso.

## Mínimos

| Elemento | Razão |
|---|---|
| Texto normal (< 18.66px regular / < 24px) | 4.5:1 |
| Texto grande (≥ 24px, ou ≥ 18.66px bold) | 3:1 |
| Ícone, borda de input, componente de UI | 3:1 |
| Focus ring contra o fundo adjacente | 3:1 |
| Texto desabilitado | isento — mas então não pode ser a única pista |

## Regras

- Mede-se contra o fundo **real** renderizado, não contra o branco teórico. Texto sobre card sobre fundo = medir contra o card.
- Texto sobre imagem ou gradiente precisa de camada sólida ou scrim (overlay 40–60%), não de "torcer para dar certo".
- Placeholder não é label, e placeholder cinza-claro é o descumprimento mais comum. Veja `formularios`.
- Cinza `#6b7280` sobre branco dá 4.83:1 — passa. Sobre `#f9fafb` já cai. Verifique cada par.
- Valide **claro e escuro**. Uma cor de acento que passa no claro costuma falhar no escuro; ajuste o token, não o componente. Veja `tema-claro-escuro`.
- Cor nunca é a única portadora de informação: erro tem ícone e texto, não só vermelho.

## Verificação

Use o painel de acessibilidade do DevTools ou calcule via APCA/WCAG antes de commitar a paleta. Documente as razões obtidas junto dos tokens.
