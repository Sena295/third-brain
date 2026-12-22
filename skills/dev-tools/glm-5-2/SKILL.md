---
name: glm-5-2
description: Referência de uso do modelo GLM-5.2 da Z.AI — endpoints, parâmetros, modo thinking, streaming e function calling. Use ao chamar a API da Z.AI, ao configurar GLM como provedor em ferramentas de código, ou ao comparar com outros modelos.
---

# GLM-5.2 (Z.AI)

Modelo da Z.AI voltado a tarefas longas de código. Contexto de **1M tokens**, saída máxima de **128K**.

## Endpoint

Base URL: `https://api.z.ai/api/paas/v4/`
Autenticação: header `Authorization: Bearer <ZAI_API_KEY>`

É compatível com o SDK da OpenAI — basta trocar a base URL:

```python
from openai import OpenAI

client = OpenAI(api_key=os.environ["ZAI_API_KEY"],
                base_url="https://api.z.ai/api/paas/v4/")

resp = client.chat.completions.create(
    model="glm-5.2",
    messages=[{"role": "user", "content": "..."}],
    max_tokens=4096,
    temperature=0.6,
)
```

Há também SDK oficial (`zai-sdk` em Python, e Java) e chamadas por cURL.

## Parâmetros próprios

- `thinking: {"type": "enabled" | "disabled"}` — liga o raciocínio explícito.
- `reasoning_effort: "max"` — raciocínio estendido, para problema difícil. Custa latência e tokens.
- `temperature` — a documentação sugere 1.0 com thinking ligado e 0.6 para streaming comum.
- `stream: true` — streaming incremental.
- Suporta ainda function calling, cache de contexto e saída estruturada.

## Uso prático

- Como provedor no **Cline**, **Claude Code** (via gateway) ou **AnythingLLM**: qualquer campo "OpenAI-compatible base URL" aceita o endpoint acima.
- Roteando pelo `omniroute`, o GLM entra no pool junto com os demais provedores.
- Com 1M de contexto, a tentação é jogar o repositório inteiro no prompt. Continua valendo selecionar: contexto grande custa dinheiro e dilui atenção.
- A tabela de preços não está na página do modelo; confira em https://docs.z.ai antes de estimar custo.

Docs: https://docs.z.ai/guides/llm/glm-5.2
