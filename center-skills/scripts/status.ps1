$port = if ($env:CENTER_SKILLS_PORT) { $env:CENTER_SKILLS_PORT } else { '8842' }
$url = "http://127.0.0.1:$port"
try {
  $res = Invoke-RestMethod -Uri "$url/api/health" -TimeoutSec 2
  if ($res.app -eq 'Center Skills') {
    Write-Output "ATIVO | Center Skills (Sena) | Porta $port | PID $($res.pid) | Uptime $($res.uptimeSec)s | $url"
    exit 0
  }
  Write-Output "OCUPADA | Outro servico responde na porta $port."
  exit 2
} catch {
  Write-Output "PARADO | Center Skills nao esta em execucao na porta $port."
  exit 1
}
