# Instalar as Skills em outro computador

Biblioteca de skills (pastas com `SKILL.md`) que o Claude Code carrega sozinho.

Este repositório contém **só o código**. Segredos (`.env`) e dados pessoais **não estão aqui, de propósito**. Siga os passos na ordem.

## O que você precisa antes

- Git
- Claude Code instalado (ou outro agente que leia skills no mesmo formato)

## Passo a passo

1. Baixe o código:
   ```powershell
   git clone https://github.com/Sena295/third-brain.git
   cd third-brain/biblioteca
   ```
2. Copie todas as skills para a pasta do Claude Code:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\instalar-skills.ps1
   ```
3. Abra o Claude Code de novo. Para conferir, peça: "liste as skills disponíveis".
4. Para instalar só uma, copie a pasta dela para `%USERPROFILE%\.claude\skills\`.

## O que não está no GitHub

- Caches e plugins instalados pelo próprio Claude (`cache/`, `marketplaces/`, `plugins/`) ficam de fora de propósito: o Claude os baixa de novo.
- Arquivos maiores que 50 MB e chaves não foram incluídos.
