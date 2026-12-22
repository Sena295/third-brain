---
name: crawl4ai
description: Extrai conteúdo de sites em markdown limpo para LLMs com Crawl4AI (crawler assíncrono baseado em Playwright). Use ao raspar páginas, montar datasets de documentação, ou alimentar RAG com conteúdo web.
---

# Crawl4AI

Crawler feito para alimentar LLM: devolve markdown limpo em vez de HTML cru, com filtro de ruído (menu, rodapé, banner).

## Instalação local

- Venv: `C:\Users\usuario\dev\.venvs\crawl4ai` (Python 3.12), `crawl4ai-setup` já executado (browsers do Playwright baixados).
- Rodar: `C:/Users/usuario/dev/.venvs/crawl4ai/Scripts/python.exe script.py`
- CLI: `C:/Users/usuario/dev/.venvs/crawl4ai/Scripts/crwl.exe https://exemplo.com -o markdown`

```python
import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        result = await crawler.arun(url="https://exemplo.com")
        print(result.markdown)

asyncio.run(main())
```

## Recursos que valem conhecer

- **Markdown ajustado (fit markdown)** — versão podada do conteúdo, sem navegação e boilerplate. É quase sempre o que você quer para RAG.
- **Extração por CSS/XPath** — determinística e barata; use antes de recorrer a LLM.
- **Extração por LLM** — passe um schema Pydantic e o crawler devolve JSON estruturado. Custa tokens; reserve para páginas irregulares.
- **Deep crawl** — segue links por profundidade/domínio com filtros. Coloque limite de páginas sempre.
- **Sessões e hooks** — mantém login, injeta JS, espera seletor aparecer antes de extrair (`wait_for`).
- **Cache** — `CacheMode.ENABLED` evita rebaixar o mesmo conteúdo em desenvolvimento.

## Escolha certa entre as ferramentas

- Página estática ou documentação → **crawl4ai**.
- Página que exige raciocínio para navegar (login complexo, fluxo de vários passos, layout que muda) → `browser-use`.
- Fazer o dois é desperdício: crawl4ai já executa JavaScript.

## Armadilhas

- Respeite `robots.txt`, rate limit e termos de uso; use `mean_delay` em crawl amplo.
- Conteúdo carregado por scroll infinito exige `js_code` de scroll + `wait_for`.
- Sempre guarde a URL e a data junto do texto extraído — sem isso o dataset perde rastreabilidade.

Repo: https://github.com/unclecode/crawl4ai
