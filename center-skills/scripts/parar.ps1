$port = if ($env:CENTER_SKILLS_PORT) { $env:CENTER_SKILLS_PORT } else { '8842' }
$url = "http://127.0.0.1:$port"
try {
  $health = Invoke-RestMethod -Uri "$url/api/health" -TimeoutSec 2
  if ($health.app -ne 'Center Skills') {
    Write-Output "Porta $port pertence a outro programa. Nada foi encerrado."
    exit 2
  }
  Invoke-RestMethod -Uri "$url/api/shutdown" -Method Post -TimeoutSec 3 | Out-Null
  Start-Sleep -Milliseconds 400
  Write-Output "Center Skills parado com seguranca (porta $port)."
  exit 0
} catch {
  Write-Output "Center Skills nao esta em execucao na porta $port."
  exit 0
}
