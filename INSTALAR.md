# Instalar as bibliotecas e programas em outro computador

Reinstala programas, pacotes Python e npm e extensões do VS Code a partir dos inventários do computador antigo.

Este repositório contém **só o código**. Segredos (`.env`) e dados pessoais **não estão aqui, de propósito**. Siga os passos na ordem.

## O que você precisa antes

- Windows 10 ou 11 com winget (App Installer)
- PowerShell aberto como administrador

## Passo a passo

1. Baixe o código:
   ```powershell
   git clone https://github.com/Sena295/instalador-de-bibliotecas.git
   cd instalador-de-bibliotecas
   ```
2. Rode o instalador (ele copia para `C:\Instalar` quando estiver numa pasta de rede):
   ```powershell
   .\Instalador.bat
   ```
3. Acompanhe a saída; ao final, reinicie o PowerShell para recarregar o PATH.

## O que não está no GitHub

- Para refazer os inventários no computador de origem, use os comandos dos próprios arquivos em `inventario/`.
- Licenças e logins dos programas não estão aqui.
