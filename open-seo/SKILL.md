---
name: open-seo
description: Opera o OpenSEO — alternativa open-source a Semrush/Ahrefs — para pesquisa de palavra-chave, rank tracking, backlinks, auditoria de site e visibilidade em IA, via MCP ou skills do agente. Use ao investigar SEO de um site, achar palavras-chave, monitorar posição ou auditar concorrentes, pagando por uso do DataForSEO em vez de assinatura.
---

# OpenSEO

Ferramenta de SEO que você controla: sem assinatura, você traz sua própria chave do DataForSEO e paga só pelo que consultar. Expõe um servidor MCP para o Claude Code usar os dados direto.

## Instalação (auto-hospedada com Docker)

Repositório: `https://github.com/every-app/open-seo`. Não está instalado nesta máquina — os passos abaixo sobem uma instância local.

```bash
git clone https://github.com/every-app/open-seo && cd open-seo
cp .env.example .env
# edite .env: DATAFORSEO_API_KEY=...  (guia em docs/DATAFORSEO_API_KEY.md)
# opcional: OPENROUTER_API_KEY para recursos de IA; PORT (padrão 3001)
docker compose up -d
```

UI em `http://localhost:3001`. A primeira subida compila e leva 1–2 min (`docker compose logs -f`).

> No modo Docker o OpenSEO roda com `AUTH_MODE=local_noauth` — sem checagem de login, admin local `admin@localhost`. Só exponha atrás do seu próprio proxy com auth, túnel ou rede privada. Nunca abra direto na internet.

## Ligar ao Claude Code

O OpenSEO publica um MCP e skills prontas de agente:

- MCP: `https://openseo.so/docs/mcp`
- Skills de agente: `https://openseo.so/docs/skills/setup`

Configure o MCP apontando para a sua instância local e o Claude passa a consultar seus dados de SEO diretamente.

## Fluxos principais

Pesquisa de palavra-chave · rank tracking · insights de concorrente · backlinks · auditoria de site · visibilidade em IA.

## Ceticismo saudável

- **Custo real vem do DataForSEO, não do OpenSEO.** "Pague só pelo que usa" é verdade, mas cada consulta tem preço na API de terceiro — estime o volume antes de automatizar varreduras grandes.
- **`local_noauth` é uma faca.** É conveniente para testar sozinho e perigoso se vazar para a rede. Trate a instância como se qualquer um que a alcançar fosse admin.
- **Versão hospedada é paga** ($10/mês) e existe uma versão em nuvem; a auto-hospedada é a que te dá controle total, ao custo de você operar o Docker.
- **Dados de SEO de terceiro são estimativa.** Volume de busca, dificuldade e backlinks são modelados, não medidos — valide decisões grandes com mais de uma fonte.
