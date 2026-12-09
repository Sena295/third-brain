---
name: cline
description: Usa a extensão Cline no VS Code como agente de codificação com aprovação por passo, MCP e múltiplos provedores de modelo. Use ao configurar o Cline, escolher modo Plan/Act, ligar MCPs, ou decidir entre Cline e Claude Code.
---

# Cline

Agente de codificação dentro do VS Code. Diferente do Claude Code (CLI), ele mostra os diffs na interface do editor e pede aprovação a cada passo.

## Instalação local

Extensão `saoudrizwan.claude-dev` v4.1.10, instalada no VS Code 1.132. Abra pelo ícone na barra lateral ou por `Ctrl+Shift+P` → "Cline: Open In New Tab".

## Configuração

1. Escolha o provedor nas configurações da extensão: Anthropic, OpenRouter, Z.AI/GLM, Bedrock, Vertex, ou local via Ollama/LM Studio.
2. Cole a chave de API. Para rotear entre vários provedores, aponte o endpoint compatível com OpenAI para o omniroute local (`http://localhost:8080/v1`). Veja a skill `omniroute`.
3. Crie um `.clinerules` na raiz do projeto — é o equivalente ao `CLAUDE.md`: convenções, comandos de build, o que não tocar.

## Modos

- **Plan** — investiga e propõe um plano sem editar. Use quando você ainda não decidiu como fazer.
- **Act** — executa: edita arquivos, roda comandos, abre o browser.
- **Auto-approve** — liberar leitura é seguro; liberar escrita e comandos sem revisão é o caminho mais curto para um commit ruim. Comece só com leitura.

## MCP

O Cline consome servidores MCP como o Claude Code. Configure no painel "MCP Servers"; ele também instala servidores a partir de um pedido em linguagem natural.

## Quando usar em vez do Claude Code

- Você quer revisar cada diff visualmente antes de aplicar.
- O trabalho gira em torno dos arquivos abertos no editor.
- Você quer trocar de provedor e modelo por tarefa, com custo por token visível na hora.

Repo: https://github.com/cline/cline
