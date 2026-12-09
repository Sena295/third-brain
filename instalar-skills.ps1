# Copia cada skill (pasta com SKILL.md) para a pasta de skills do Claude Code.
# Uso: powershell -ExecutionPolicy Bypass -File .\instalar-skills.ps1
param([string]$Destino = "$env:USERPROFILE\.claude\skills")
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path $Destino | Out-Null
$origem = $PSScriptRoot
$n = 0
Get-ChildItem -LiteralPath $origem -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'SKILL.md') } | ForEach-Object {
  $alvo = Join-Path $Destino $_.Name
  Copy-Item -LiteralPath $_.FullName -Destination $alvo -Recurse -Force
  $n++
}
Write-Host "Skills copiadas: $n -> $Destino" -ForegroundColor Green
Write-Host "Abra o Claude Code de novo para ele carregar as skills."
