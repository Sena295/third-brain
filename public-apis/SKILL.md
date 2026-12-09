---
name: public-apis
description: Catálogo comunitário gigante de APIs públicas gratuitas, organizadas por domínio (clima, geo, finanças, câmbio, mídia, dados abertos etc.), com nota de auth, HTTPS e CORS. Use ao procurar uma API pronta para um projeto — inclusive para escolher provedores do backend do JARVIS (mapa, clima, câmbio).
---

# Public APIs

Lista curada pela comunidade (`public-apis/public-apis`) com centenas de APIs públicas por categoria. Cada entrada informa: descrição, se exige **Auth** (apiKey/OAuth/nenhuma), se tem **HTTPS** e a política de **CORS**.

## Como usar

Não é um serviço para instalar — é uma referência para consultar.

- Índice online: `https://github.com/public-apis/public-apis`
- Cópia local desta sessão: o repositório foi clonado no scratchpad; o conteúdo todo está em `README.md`.

Fluxo típico ao escolher uma API:

1. Ache a categoria (Weather, Geocoding, Currency Exchange, Finance, Open Data…).
2. Filtre pelas colunas: prefira **HTTPS = Yes** e entenda o **Auth** antes de integrar.
3. Abra a doc oficial do provedor — a lista aponta o caminho, mas os detalhes (limite, preço, termos) estão lá.

## Relação com o JARVIS V5

Útil para o backend V5, que já usa provedores substituíveis: ao trocar ou adicionar fonte de mapa, clima, rota ou câmbio, esta lista é o ponto de partida para achar candidatos gratuitos. Lembre das regras do projeto — chave em variável de ambiente, provedor com timeout/cache, e nunca raspar serviço que proíbe automação.

## Ceticismo saudável

- **A lista é curada por voluntários e pode envelhecer.** API listada como gratuita pode ter mudado de tier, exigido cartão ou saído do ar. Confirme na fonte antes de depender dela.
- **"No Auth" não é "sem limite".** Quase toda API pública tem rate limit; leia a política antes de automatizar chamadas.
- **CORS e HTTPS são só o começo.** Para dado que vai para produção, verifique termos de uso, licença do dado e se uso comercial é permitido.
- **O topo do README tem banners patrocinados (APILayer).** É publicidade do mantenedor, não recomendação técnica — julgue pelos seus requisitos.
