---
name: omniroute
description: Usa o OmniRoute como gateway único de IA — um endpoint compatível com OpenAI/Anthropic/Gemini que roteia entre centenas de provedores com fallback, tiers gratuitos e compressão de tokens. Use ao configurar provedores para Claude Code, Cline, Cursor ou qualquer app LLM, e ao reduzir custo por token.
---

# OmniRoute

Gateway que expõe **um** endpoint e roteia por trás para muitos provedores, com fallback automático quando um deles falha ou estoura o limite.

## Instalação local

- Instalado globalmente via npm (`omniroute` v3.8.49) e clonado em `C:\Users\usuario\dev\OmniRoute`.
- Subir: `omniroute` — dashboard e API em **http://localhost:2012**
- Endpoint compatível com OpenAI: `http://localhost:2012/v1`

## Primeiro uso

1. Rode `omniroute` e abra o dashboard.
2. Adicione as chaves dos provedores que você já tem. Vários funcionam sem chave nenhuma, em tier gratuito.
3. Escolha a estratégia de roteamento (menor custo, menor latência, prioridade fixa, round-robin…).
4. Aponte seus clientes para o gateway:
   - **Cline / Cursor / apps OpenAI-compatíveis**: base URL `http://localhost:2012/v1`.
   - **Claude Code**: `ANTHROPIC_BASE_URL` para o endpoint compatível com Anthropic do gateway.
   - **AnythingLLM**: provider "Generic OpenAI" com a mesma base URL.

## O que ele resolve

- **Fallback** — provedor fora do ar ou com rate limit cai para o próximo sem quebrar a sessão.
- **Tiers gratuitos** — agrega o que há de gratuito em vários provedores e mostra o consumo em `/dashboard/free-tiers`.
- **Tradução entre APIs** — o mesmo endpoint atende formato OpenAI, Anthropic e Gemini.
- **Compressão de contexto** — reduz tokens em sessões longas com ferramentas.

## Ceticismo saudável

Os números de marketing do projeto (bilhões de tokens grátis por mês, ~89% de economia) são estimativas do próprio autor, calculadas sobre tiers documentados e re-auditadas periodicamente. Trate como ordem de grandeza, não como garantia: valide o gasto real no seu caso antes de contar com a economia.

Além disso:

- Tier gratuito muda sem aviso e alguns provedores restringem uso comercial nos termos — o dashboard sinaliza os casos, mas a responsabilidade é sua.
- Compressão agressiva de contexto pode degradar a qualidade em tarefas longas. Compare a saída antes de deixar ligado por padrão.
- Rodar tudo por um gateway significa que suas chaves e prompts passam por ele. É local, mas exposto na rede é um único ponto de vazamento — não abra a porta 2012 para fora.

Repo: https://github.com/diegosouzapw/OmniRoute
