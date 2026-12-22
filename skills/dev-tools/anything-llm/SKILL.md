---
name: anything-llm
description: Opera o AnythingLLM local em Docker para RAG sobre documentos — workspaces, embeddings, agentes e API de chat. Use ao subir uma base de conhecimento privada, indexar PDFs, ou expor um chat com documentos.
---

# AnythingLLM

Aplicação completa de RAG: ingestão de documentos, embeddings, vetor store e chat, com UI e API.

## Instalação local

- Container `anythingllm` em **http://localhost:3001**
- Storage persistente: `C:\Users\usuario\dev\anythingllm-storage`
- `docker start anythingllm` / `docker stop anythingllm` / `docker logs -f anythingllm`

## Primeiro uso

1. Abra localhost:3001 e escolha o **LLM provider**: Anthropic, OpenAI, Z.AI/GLM, ou local via Ollama. Aceita qualquer endpoint compatível com OpenAI — inclusive o omniroute.
2. Escolha o **embedder** (o nativo funciona offline) e o **vector DB** (o LanceDB embutido dá conta de dezenas de milhares de chunks).
3. Crie um **workspace** por assunto. Workspace é a unidade de isolamento: documentos, histórico e prompt de sistema vivem dentro dele.
4. Suba os documentos e clique em "Save and Embed" — sem esse passo o arquivo fica anexado, mas não indexado.

## Conceitos

- **Workspace vs. thread**: workspace é a base de conhecimento; thread é uma conversa dentro dela.
- **Chat vs. Query**: Query responde só com base nos documentos e admite não saber; Chat mistura o conhecimento do modelo. Para base factual, use Query.
- **Agentes** (`@agent` no chat): navegam na web, resumem páginas, geram gráficos, chamam MCP.
- **Developer API**: ative em Settings → API Keys e use `POST /api/v1/workspace/{slug}/chat` com Bearer token. É assim que você pluga o AnythingLLM em outro produto.

## Armadilhas

- PDF escaneado sem OCR entra vazio. Confira a contagem de chunks depois de embedar.
- Documento atualizado precisa ser re-embedado, e a versão antiga não some sozinha.
- Chunk grande demais piora a resposta: 500–1000 tokens com sobreposição pequena costuma ser melhor.
- O storage é o backup: para migrar, leve a pasta `anythingllm-storage` inteira.

Repo: https://github.com/mintplex-labs/anything-llm
