---
name: contraste-minimo-AA
description: Auditar uma interface pronta contra os mínimos de contraste WCAG AA e corrigir o que falha. Use ao revisar acessibilidade, antes de entregar, ou ao configurar checagem automática de contraste no CI.
---

# Contraste mínimo AA

Esta skill é a **verificação**. A escolha das cores é [[contraste-acessivel]] — se aquilo foi feito, esta auditoria passa quase de graça.

## O que auditar

Percorra a interface e liste todo par cor-de-frente / cor-de-fundo:

- [ ] Texto de corpo sobre fundo e sobre superfície — **4.5:1**
- [ ] Texto secundário / legenda / timestamp — **4.5:1** (falha mais comum)
- [ ] Placeholder de input — **4.5:1**
- [ ] Texto sobre botão primário — **4.5:1**
- [ ] Texto sobre badge, chip, alerta colorido — **4.5:1**
- [ ] Título grande (≥24px, ou ≥18.66px bold) — **3:1**
- [ ] Ícone que carrega significado — **3:1**
- [ ] Borda de input e de checkbox — **3:1**
- [ ] Anel de foco contra fundo adjacente — **3:1** ([[foco-visivel-por-teclado]])
- [ ] Barra/linha de gráfico contra o fundo — **3:1**
- [ ] Texto sobre imagem, no ponto mais claro **e** no mais escuro da imagem
- [ ] Tudo acima, repetido em **dark mode**

Estado disabled é isento do mínimo, mas ainda precisa ser perceptível e nunca pode ser o único sinal.

## Automatizar

Manual não escala. Coloque no CI:

```bash
npx @axe-core/cli http://localhost:3000 --rules color-contrast
npx lighthouse http://localhost:3000 --only-categories=accessibility
```

Melhor ainda: um teste unitário que percorre **os pares de tokens** (`--X` / `--X-fg`) nos dois temas e falha abaixo de 4.5. Isso pega o problema na origem, antes de virar tela.

Ferramentas manuais: DevTools (o color picker do Chrome mostra a razão e a linha de corte AA/AAA), APCA Contrast Calculator, Who Can Use.

## Corrigir

Ordem de preferência:

1. **Escurecer/clarear o texto** — quase sempre a correção certa e a mais barata.
2. Escurecer/clarear o fundo.
3. Aumentar o tamanho ou o peso para cair na regra de 3:1 (só serve para título).
4. Adicionar uma superfície sólida atrás do texto (caso de texto sobre imagem).

Não corrija com `text-shadow` — não conta para WCAG e fica sujo.

## Além do AA

- **Cor nunca sozinha.** Todo estado sinalizado por cor precisa de ícone, texto ou forma. Ver [[estados-de-cor]].
- **Teste em escala de cinza** — pega os dois problemas de uma vez.
- **APCA** (o modelo do futuro WCAG 3) modela melhor a percepção real, principalmente em texto claro sobre fundo escuro. Use como segunda opinião quando o AA passar mas o olho discordar.
- Zoom de texto a 200% sem perda de conteúdo é requisito AA também.

Relacionado: [[contraste-acessivel]], [[tema-claro-escuro]], [[semantica-e-aria]]
