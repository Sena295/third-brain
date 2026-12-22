---
name: combo-mvp
description: Empilha as 4 skills de design para MVP rápido — shadcn-ui, tema-claro-escuro, espacamento-consistente e microcopy-em-voz-ativa. Use ao subir um produto rápido sem que ele pareça gerado.
---

# Combo: MVP rápido

Empilhe: `shadcn-ui` + `tema-claro-escuro` + `espacamento-consistente` + `microcopy-em-voz-ativa`.

Para subir rápido sem parecer genérico: shadcn dá a base acessível, o tema resolve claro e escuro, o spacing consistente dá polimento e o microcopy em voz ativa faz parecer produto feito por gente.

## Ordem de execução

1. **`shadcn-ui`** — instale só os componentes que vai usar. A acessibilidade vem de graça; o visual default, não — troque tokens, fonte e raio no primeiro dia.
2. **`tema-claro-escuro`** — tokens semânticos desde o começo. Retrofit de dark mode custa 5× mais depois.
3. **`espacamento-consistente`** — escala de 4/8 e nada fora dela. É o polimento mais barato que existe.
4. **`microcopy-em-voz-ativa`** — "Salvar alterações", não "Enviar". Texto bom disfarça UI simples; texto genérico denuncia UI genérica.

## Os 30 minutos que tiram a cara de gerado

- Troque a fonte (`fontes-com-caractere`) — maior retorno por minuto investido.
- Reescreva os tokens de cor com um acento só (`tokens-de-cor`, `cor-de-acento`).
- Mexa no `--radius` e escolha borda **ou** sombra, não as duas.
- Escreva os estados vazio e de erro de verdade (`estados-de-componente`, `mensagens-de-erro-especificas`).
- Um `elemento-assinatura`, mesmo pequeno.

## Regras da pilha

- Não pule `brief-antes-do-pixel` por pressa: são 10 linhas.
- Não adicione animação. MVP com efeito espalhado parece gerado. Veja `motion-com-restricao`.
- Rode `contraste-minimo-AA` antes de mostrar para alguém.

## Checagem final

Alguém consegue dizer que isso é shadcn puro? Se sim, faltam os 30 minutos acima.
