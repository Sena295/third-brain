---
name: graphify
description: Mapeia um projeto (código, docs, PDFs, imagens) em grafo de conhecimento consultável com graphify, em vez de grepar arquivos. Use para entender uma base desconhecida, rastrear dependências entre conceitos, ou responder o que conecta duas coisas.
---

# graphify

Constrói um grafo de conhecimento do projeto. Código é parseado com tree-sitter — determinístico, local, sem LLM; docs, PDFs e imagens passam por uma etapa semântica que usa modelo.

## Instalação local

- CLI v0.9.46 instalada via `uv tool`: executáveis `graphify` e `graphify-mcp` em `C:\Users\usuario\.local\bin`.
- **Esse diretório não está no PATH.** Rode `uv tool update-shell` uma vez, ou chame pelo caminho completo.
- Para registrar como skill do assistente: `graphify install`.

## Uso

```
/graphify .            # dentro do assistente, mapeia o projeto atual
graphify <caminho>     # pela CLI
```

Saída: os artefatos do grafo e um `graph.html` interativo — força-dirigido, comunidades coloridas, clicável.

## Quando vale

- Entrar numa base grande e desconhecida: o grafo mostra os aglomerados antes de você abrir um arquivo.
- Perguntar "o que quebra se eu mudar isto", seguindo arestas em vez de grepar nomes.
- Traçar o caminho entre dois conceitos que ninguém documentou.

## Leia as arestas

Cada conexão vem marcada:

- `EXTRACTED` — explícito no código ou documento. Confiável.
- `INFERRED` — resolvido pelo graphify. Trate como hipótese e confirme antes de agir.

Essa distinção é o principal recurso da ferramenta. Ignorá-la é tratar inferência como fato.

## Limites

- Não é índice vetorial: espere travessia de grafo, não busca semântica difusa.
- A parte de docs/PDF/imagem consome modelo. Em repositório grande, comece só pelo código.
- O grafo é um retrato do momento; re-rode depois de mudanças grandes.

Repo: https://github.com/Graphify-Labs/graphify
