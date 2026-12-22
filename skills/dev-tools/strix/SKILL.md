---
name: strix
description: Roda o Strix, agente autônomo de pentest de código aberto, para achar e ajudar a corrigir vulnerabilidades em código, repositório ou app web. Use SOMENTE em alvos que você tem autorização explícita para testar — pentest consentido, CTF, revisão do próprio código. Requer Docker e uma chave de LLM.
---

# Strix

Agente de IA que testa segurança de forma autônoma: aponta para um alvo e ele explora, encontra vulnerabilidades e sugere correções. Roda tudo num sandbox Docker.

## Uso autorizado — leia antes

Strix executa ataques reais. Só aponte para:

- código, repositório ou aplicação **que você mesmo controla**;
- um alvo com **autorização escrita** do dono (contrato de pentest);
- ambiente de CTF ou laboratório feito para isso.

Testar sistema de terceiro sem permissão é crime na maior parte das jurisdições. A ferramenta não verifica autorização por você — a responsabilidade é sua.

## Instalação

Repositório: `https://github.com/usestrix/strix` (PyPI: `strix-agent`). Não está instalado nesta máquina. Requer Docker rodando.

```bash
curl -sSL https://strix.ai/install | bash
export STRIX_LLM="openai/gpt-5.4"      # provedor/modelo via LiteLLM
export LLM_API_KEY="sua-chave"
# opcionais:
# export LLM_API_BASE="http://localhost:11434"   # modelo local (Ollama/LMStudio)
# export PERPLEXITY_API_KEY="..."                # capacidade de busca
```

A primeira execução baixa a imagem de sandbox do Docker automaticamente.

## Uso

```bash
strix --target ./pasta-do-app                      # código local
strix --target https://github.com/org/repo         # repositório
strix --target https://seu-app.com                 # app web (só se for seu)
strix --target ./openapi.yaml --target https://api.seu-app.com   # API por contrato
strix --target api.seu-app.com --instruction "foque em IDOR e falhas de lógica"
strix --target https://seu-app.com --instruction-file ./instrucao.md
```

Resultados ficam em `strix_runs/<nome-da-run>`.

## Ceticismo saudável

- **Custo de LLM pode escalar rápido.** Um agente autônomo faz muitas chamadas; comece com alvo pequeno e acompanhe o gasto antes de soltar num app inteiro.
- **Falso positivo e falso negativo existem.** Trate os achados como pistas a confirmar manualmente, não como laudo. "Não achou nada" não significa "seguro".
- **O sandbox reduz risco, não elimina.** Um teste black-box contra um alvo ao vivo gera tráfego real e pode derrubar serviço frágil ou disparar alertas. Avise quem opera o sistema.
- **A execução curl|bash instala um script remoto.** Leia `https://strix.ai/install` antes de rodar, ou instale via PyPI e inspecione.
