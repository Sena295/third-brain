param(
  [string]$Destino = (Join-Path $env:USERPROFILE '.claude\skills'),
  [ValidateSet('ativas', 'todas')]
  [string]$Conjunto = 'ativas',
  [switch]$Sobrescrever
)

$raiz = $PSScriptRoot
$grupos = if ($Conjunto -eq 'ativas') {
  @(
    (Join-Path $raiz 'skills\segundo-cerebro'),
    (Join-Path $raiz 'skills\pstack-engenharia'),
    (Join-Path $raiz 'superpowers'),
    (Join-Path $raiz 'biblioteca\synced')
  )
} else {
  @(
    (Join-Path $raiz 'skills'),
    (Join-Path $raiz 'superpowers'),
    (Join-Path $raiz 'biblioteca')
  )
}

if (-not (Test-Path $Destino)) {
  New-Item -ItemType Directory -Path $Destino -Force | Out-Null
}

$copiadas = 0
$puladas = 0
$vistas = @{}

foreach ($origem in $grupos) {
  if (-not (Test-Path $origem)) { continue }
  $arquivos = Get-ChildItem -Path $origem -Filter 'SKILL.md' -Recurse -File -ErrorAction SilentlyContinue
  foreach ($arq in $arquivos) {
    $pastaSkill = $arq.Directory
    $nome = $pastaSkill.Name
    if ($vistas.ContainsKey($nome.ToLower())) { continue }
    $vistas[$nome.ToLower()] = $true
    $alvo = Join-Path $Destino $nome
    if ((Test-Path $alvo) -and (-not $Sobrescrever)) {
      $puladas++
      continue
    }
    if ((Test-Path $alvo) -and $Sobrescrever) {
      Remove-Item -Path $alvo -Recurse -Force
    }
    Copy-Item -Path $pastaSkill.FullName -Destination $alvo -Recurse -Force
    $copiadas++
  }
}

Write-Output "Concluido | Destino: $Destino | Copiadas: $copiadas | Ja existentes (puladas): $puladas"
