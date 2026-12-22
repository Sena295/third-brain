---
name: browser-use
description: Automatiza o navegador com um agente LLM usando browser-use (Python + Playwright), sem seletores fixos. Use ao raspar sites que exigem interação, preencher fluxos web, ou testar jornadas ponta a ponta.
---

# browser-use

Dá um navegador ao LLM. Em vez de escrever seletores, você descreve a tarefa e o agente clica, digita e navega.

## Instalação local

- Venv: `C:\Users\usuario\dev\.venvs\browser-use` (Python 3.12), Playwright 1.62 com Chromium baixado.
- Rodar: `C:/Users/usuario/dev/.venvs/browser-use/Scripts/python.exe tarefa.py`

```python
import asyncio
from browser_use import Agent
from browser_use.llm import ChatAnthropic

async def main():
    agent = Agent(
        task="Abra o site X, encontre o preço do plano Pro e devolva o valor",
        llm=ChatAnthropic(model="claude-sonnet-5"),
    )
    print(await agent.run())

asyncio.run(main())
```

Chaves em `.env` (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`…).

## Como tirar bom resultado

- Tarefa específica, com critério de parada e formato de saída. "Pesquise sobre X" entra em loop; "colete os 5 primeiros títulos e devolva em JSON" termina.
- Use saída estruturada quando o resultado alimenta código.
- Limite `max_steps` — sem teto, um site confuso consome tokens sem fim.
- Visão ajuda em layout visual e custa caro. Em página textual, desligue.
- Sessão logada: aponte para um perfil persistente do Chrome em vez de fazer o agente logar toda vez.
- Se a página é estática, **não use isto**: `crawl4ai` ou um fetch simples resolvem por uma fração do custo.

## Armadilhas

- Custo e latência são muito maiores que automação determinística. O valor está em páginas que mudam de estrutura.
- Respeite termos de uso, CAPTCHA e rate limit dos sites.
- Ações destrutivas (comprar, enviar, excluir) pedem confirmação humana no fluxo.
- Headless muda o comportamento de alguns sites; para depurar, rode com janela visível.

Repo: https://github.com/browser-use/browser-use
