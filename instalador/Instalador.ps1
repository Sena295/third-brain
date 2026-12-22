Add-Type -AssemblyName System.Windows.Forms, System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

# ---------- Paleta ----------
$Black = [Drawing.ColorTranslator]::FromHtml('#000000')
$White = [Drawing.ColorTranslator]::FromHtml('#FFFFFF')
$Peach = [Drawing.ColorTranslator]::FromHtml('#F2C9B0')
$Taupe = [Drawing.ColorTranslator]::FromHtml('#6E625A')
$Panel = [Drawing.ColorTranslator]::FromHtml('#141211')

# ---------- Catalogo ----------
# t = w (winget) | n (npm -g) | p (pip) | s (script/tweak)   d = marcado por padrao
$Catalogo = New-Object System.Collections.ArrayList
function A($cat,$nome,$t,$id,$d=$false,$cmd=''){ [void]$Catalogo.Add([pscustomobject]@{Cat=$cat;Nome=$nome;T=$t;Id=$id;D=$d;Cmd=$cmd}) }

$g='IA e Terminal'
A $g 'Claude Code (terminal)' w 'Anthropic.ClaudeCode' $true
A $g 'Antigravity + comando agy (Google)' w 'Google.Antigravity' $true
A $g 'Claude Desktop' w 'Anthropic.Claude' $true
A $g 'ChatGPT Desktop' w 'OpenAI.ChatGPT'
A $g 'OpenAI Codex CLI' n '@openai/codex'
A $g 'OpenCode (terminal)' n 'opencode-ai' $true
A $g 'OpenBot' w 'SynthetifyLabs.OpenBot' $true
A $g 'Grok Bot' w 'xAI.GrokBot'
A $g 'Orca' w 'StablyAI.Orca'
A $g 'Ollama (IA local)' w 'Ollama.Ollama'
A $g 'Gemini CLI' n '@google/gemini-cli'
A $g 'Cursor' w 'Anysphere.Cursor'
A $g 'Grok CLI' n '@vibe-kit/grok-cli'
A $g 'Higgsfield CLI' n '@higgsfield/cli'
A $g 'Windows Terminal' w 'Microsoft.WindowsTerminal' $true
A $g 'PowerShell 7' w 'Microsoft.PowerShell'

$g='Desenvolvimento'
A $g 'Git' w 'Git.Git' $true
A $g 'GitHub CLI' w 'GitHub.cli' $true
A $g 'Node.js 24' w 'OpenJS.NodeJS.24' $true
A $g 'Python 3.13' w 'Python.Python.3.13' $true
A $g 'Miniforge (Conda)' w 'CondaForge.Miniforge3'
A $g 'Bun' n 'bun'
A $g 'Deno' w 'DenoLand.Deno'
A $g 'OpenJDK 25' w 'Microsoft.OpenJDK.25'
A $g 'Visual Studio Code' w 'Microsoft.VisualStudioCode' $true
A $g 'PostgreSQL 18' w 'PostgreSQL.PostgreSQL.18'
A $g 'WSL' w 'Microsoft.WSL'
A $g 'Docker Desktop' w 'Docker.DockerDesktop'
A $g 'Godot Engine' w 'GodotEngine.GodotEngine'
A $g 'Power BI Desktop' w 'Microsoft.PowerBI' $true
A $g 'Notepad++' w 'Notepad++.Notepad++'
A $g 'Postman' w 'Postman.Postman'
A $g 'VirtualBox' w 'Oracle.VirtualBox'
A $g 'Visual Studio Build Tools 2022' w 'Microsoft.VisualStudio.2022.BuildTools'
A $g 'ImageMagick' w 'ImageMagick.ImageMagick'
A $g 'Sysinternals Process Explorer' w 'Microsoft.Sysinternals.ProcessExplorer'
A $g 'ripgrep' w 'BurntSushi.ripgrep.MSVC'
A $g 'cloudflared' w 'Cloudflare.cloudflared'
A $g 'Tesseract OCR' w 'UB-Mannheim.TesseractOCR'
A $g 'FFmpeg' w 'Gyan.FFmpeg'
A $g 'yt-dlp' w 'yt-dlp.yt-dlp'

$g='Bibliotecas Python'
A $g 'RESTAURAR TUDO: todos os 248 pacotes pip deste PC' s 'tweak' $false 'python -m pip install -r "$PSScriptRoot\inventario\pip-requirements.txt"'
A $g 'Extensoes do VS Code (25 deste PC)' s 'tweak' $false 'Get-Content "$PSScriptRoot\inventario\vscode-extensoes.txt" | Where-Object { $_.Trim() } | ForEach-Object { code --install-extension $_.Trim() --force | Out-Null }'
A $g 'pandas + openpyxl + xlsxwriter' p 'pandas openpyxl xlsxwriter' $true
A $g 'numpy + matplotlib + scipy' p 'numpy matplotlib scipy'
A $g 'requests + beautifulsoup4 + httpx' p 'requests beautifulsoup4 httpx'
A $g 'jupyter + streamlit' p 'jupyterlab streamlit'
A $g 'scikit-learn + seaborn + plotly' p 'scikit-learn seaborn plotly'
A $g 'xlwings + python-docx + python-pptx' p 'xlwings python-docx python-pptx'
A $g 'sqlalchemy + psycopg2 + pyodbc' p 'sqlalchemy psycopg2-binary pyodbc'
A $g 'boto3 + google-cloud-storage' p 'boto3 google-cloud-storage'
A $g 'yt-dlp + gTTS' p 'yt-dlp gTTS'
A $g 'playwright + selenium' p 'playwright selenium'
A $g 'pywin32 + comtypes (Excel/COM)' p 'pywin32 comtypes'
A $g 'fastapi + uvicorn' p 'fastapi uvicorn'
A $g 'gradio' p 'gradio'
A $g 'PyTorch (CPU)' p 'torch torchvision torchaudio'
A $g 'transformers + datasets + accelerate' p 'transformers datasets accelerate huggingface_hub'
A $g 'faster-whisper + edge-tts' p 'faster-whisper edge-tts'
A $g 'pytesseract + opencv + pillow' p 'pytesseract opencv-python pillow'

$g='Runtimes e Drivers'
A $g 'Visual C++ 2015-2022 x64' w 'Microsoft.VCRedist.2015+.x64' $true
A $g 'Visual C++ 2015-2022 x86' w 'Microsoft.VCRedist.2015+.x86' $true
A $g 'Visual C++ 2013 x64' w 'Microsoft.VCRedist.2013.x64'
A $g 'Visual C++ 2012 x64' w 'Microsoft.VCRedist.2012.x64'
A $g 'DirectX Runtime' w 'Microsoft.DirectX' $true
A $g '.NET Desktop Runtime 8' w 'Microsoft.DotNet.DesktopRuntime.8' $true
A $g '.NET Desktop Runtime 9' w 'Microsoft.DotNet.DesktopRuntime.9'

$g='Games'
A $g 'Steam' w 'Valve.Steam' $true
A $g 'Epic Games Launcher' w 'EpicGames.EpicGamesLauncher' $true
A $g 'Battle.net' w 'Blizzard.BattleNet'
A $g 'EA app' w 'ElectronicArts.EADesktop'
A $g 'Ubisoft Connect' w 'Ubisoft.Connect'
A $g 'Rockstar Games Launcher' w 'RockstarGames.Launcher'
A $g 'Hydra Launcher' w 'HydraLauncher.Hydra'
A $g 'Discord' w 'Discord.Discord' $true
A $g 'OBS Studio' w 'OBSProject.OBSStudio'

$g='Utilitarios'
A $g 'Google Chrome' w 'Google.Chrome' $true
A $g 'WinRAR' w 'RARLab.WinRAR' $true
A $g '7-Zip' w '7zip.7zip'
A $g 'Spotify' w 'Spotify.Spotify'
A $g 'Obsidian' w 'Obsidian.Obsidian'
A $g 'Flow Launcher' w 'Flow-Launcher.Flow-Launcher'
A $g 'CrystalDiskInfo' w 'CrystalDewWorld.CrystalDiskInfo'
A $g 'HWiNFO' w 'REALiX.HWiNFO'
A $g 'Display Driver Uninstaller' w 'Wagnardsoft.DisplayDriverUninstaller'
A $g 'PowerToys' w 'Microsoft.PowerToys'
A $g 'Microsoft Teams' w 'Microsoft.Teams'
A $g 'Mozilla Firefox' w 'Mozilla.Firefox'
A $g 'Brave' w 'Brave.Brave'
A $g 'VLC' w 'VideoLAN.VLC'
A $g 'Everything (busca rapida)' w 'voidtools.Everything'
A $g 'Telegram' w 'Telegram.TelegramDesktop'
A $g 'Zoom' w 'Zoom.Zoom'
A $g 'AnyDesk' w 'AnyDesk.AnyDesk'
A $g 'Tailscale' w 'Tailscale.Tailscale'
A $g 'Notion' w 'Notion.Notion'
A $g 'Figma' w 'Figma.Figma'
A $g 'GIMP' w 'GIMP.GIMP.3'
A $g 'Inkscape' w 'Inkscape.Inkscape'
A $g 'Audacity' w 'Audacity.Audacity'
A $g 'HandBrake' w 'HandBrake.HandBrake'
A $g 'qBittorrent' w 'qBittorrent.qBittorrent'
A $g 'Rufus' w 'Rufus.Rufus'
A $g 'Microsoft 365 (Office)' w 'Microsoft.Office'
A $g 'Outlook' w 'Microsoft.Outlook'
A $g 'OneDrive' w 'Microsoft.OneDrive'
A $g 'StartAllBack (licenca)' w 'StartIsBack.StartAllBack'
A $g 'Logitech G HUB' w 'Logitech.GHUB'
A $g 'Corsair iCUE' w 'Corsair.iCUE.5'
A $g 'GPU-Z' w 'TechPowerUp.GPU-Z'
A $g 'CPU-Z' w 'CPUID.CPU-Z'
A $g 'Playnite (biblioteca de jogos)' w 'Playnite.Playnite'
A $g 'QuickLook (previa com Espaco)' w 'QL-Win.QuickLook'
A $g 'WinDynamicDesktop' w 't1m0thyj.WinDynamicDesktop'
A $g 'Epson Scan 2' w 'EPSON.EpsonScan2'
A $g 'Epson Software Updater' w 'EPSON.SoftwareUpdater'

$g='Otimizacao para Jogos'
A $g 'Plano de energia: Desempenho Maximo' s 'tweak' $false 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61 | Out-Null; $g=(powercfg -list | Select-String "Desempenho M|Ultimate" | Select-Object -First 1); if($g){ $id=($g.ToString() -split "\s+" | Where-Object {$_ -match "^[0-9a-f]{8}-"} | Select-Object -First 1); powercfg -setactive $id }'
A $g 'Ativar Modo de Jogo do Windows' s 'tweak' $false 'New-Item "HKCU:\Software\Microsoft\GameBar" -Force | Out-Null; Set-ItemProperty "HKCU:\Software\Microsoft\GameBar" AutoGameModeEnabled 1 -Type DWord; Set-ItemProperty "HKCU:\Software\Microsoft\GameBar" AllowAutoGameMode 1 -Type DWord'
A $g 'Agendamento de GPU acelerado por hardware (HAGS)' s 'tweak' $false 'Set-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers" HwSchMode 2 -Type DWord'
A $g 'Desativar gravacao em segundo plano (Game DVR)' s 'tweak' $false 'New-Item "HKCU:\System\GameConfigStore" -Force | Out-Null; Set-ItemProperty "HKCU:\System\GameConfigStore" GameDVR_Enabled 0 -Type DWord; New-Item "HKCU:\Software\Microsoft\Windows\CurrentVersion\GameDVR" -Force | Out-Null; Set-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\GameDVR" AppCaptureEnabled 0 -Type DWord'
A $g 'Desativar aceleracao do mouse' s 'tweak' $false 'Set-ItemProperty "HKCU:\Control Panel\Mouse" MouseSpeed 0; Set-ItemProperty "HKCU:\Control Panel\Mouse" MouseThreshold1 0; Set-ItemProperty "HKCU:\Control Panel\Mouse" MouseThreshold2 0'
A $g 'Limpar arquivos temporarios' s 'tweak' $false 'Remove-Item "$env:TEMP\*" -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item "C:\Windows\Temp\*" -Recurse -Force -ErrorAction SilentlyContinue'

# ---------- Deteccao do que ja esta instalado ----------
$wingetOut = ''; $npmOut = ''
try { $wingetOut = (winget list --accept-source-agreements 2>$null | Out-String) } catch {}
try { $npmOut = (npm ls -g --depth=0 2>$null | Out-String) } catch {}
function Instalado($i){
  if($i.T -eq 'w'){ return $wingetOut -match [regex]::Escape($i.Id) }
  if($i.T -eq 'n'){ return $npmOut -match [regex]::Escape($i.Id) }
  return $false
}

# ---------- Interface ----------
$form = New-Object Windows.Forms.Form
$form.Text = 'Instalador - Pos-Formatacao'
$form.ClientSize = New-Object Drawing.Size(985,750)
$form.StartPosition = 'CenterScreen'
$form.BackColor = $Black; $form.ForeColor = $White
$form.Font = New-Object Drawing.Font('Segoe UI',10)

$title = New-Object Windows.Forms.Label
$title.Text = 'Bem-vindo, Sena!'; $title.ForeColor = $Peach
$title.Font = New-Object Drawing.Font('Segoe UI Semibold',20)
$title.Location = '20,12'; $title.AutoSize = $true
$form.Controls.Add($title)

$sub = New-Object Windows.Forms.Label
$sub.Text = 'Marque o que deseja instalar no PC novo. Itens ja instalados aparecem em cinza.'
$sub.ForeColor = $Taupe; $sub.Location = '22,54'; $sub.AutoSize = $true
$form.Controls.Add($sub)

function Btn($txt,$x,$y,$w,$fill){
  $b = New-Object Windows.Forms.Button
  $b.Text=$txt; $b.Location="$x,$y"; $b.Size="$w,34"; $b.FlatStyle='Flat'
  $b.FlatAppearance.BorderColor=$Peach; $b.FlatAppearance.BorderSize=1
  if($fill){ $b.BackColor=$Peach; $b.ForeColor=$Black } else { $b.BackColor=$Black; $b.ForeColor=$Peach }
  $b.Cursor='Hand'; $form.Controls.Add($b); return $b
}
$bAll  = Btn 'Marcar tudo' 20 88 120 $false
$bNone = Btn 'Limpar' 148 88 100 $false
$bDef  = Btn 'Sugeridos' 256 88 110 $false

$search = New-Object Windows.Forms.TextBox
$search.Location='380,92'; $search.Size='300,26'
$search.BackColor=$Panel; $search.ForeColor=$White; $search.BorderStyle='FixedSingle'
$form.Controls.Add($search)
$sl = New-Object Windows.Forms.Label
$sl.Text='buscar:'; $sl.ForeColor=$Taupe; $sl.Location='690,95'; $sl.AutoSize=$true
$form.Controls.Add($sl)

$list = New-Object Windows.Forms.Panel
$list.Location='20,134'; $list.Size='945,270'; $list.AutoScroll=$true
$list.BackColor=$Panel; $form.Controls.Add($list)

$Manual = @(
 @('Jogos (Call of Duty, CS2, EA FC 26, GTA V Legacy, Outlast 2, Rainbow Six Siege)','Instale pelos launchers acima (Steam, Battle.net, EA, Rockstar, Ubisoft)'),
 @('AMD Software (Adrenalin)','amd.com/support - baixar o driver da sua placa'),
 @('Microsoft Office Standard 2021 / Access 2021','Precisa da sua licenca / midia de instalacao'),
 @('MyDockFinder','mydockfinder.com'),
 @('UltraUXThemePatcher','mgtek.com - baixar o instalador'),
 @('Touch Portal','touch-portal.com'),
 @('VoiceStudio','Site/repositorio do projeto (nao esta no winget)'),
 @('SKlauncher (Minecraft)','sklauncher.com'),
 @('Auto Dark Mode','github.com/AutoDarkMode/Windows-Auto-Night-Mode ou Microsoft Store'),
 @('Pinokio','pinokio.computer'),
 @('Apps da Microsoft Store: OneNote, To Do, Clipchamp, Codex (OpenAI), extensoes HEVC/AV1/HEIF/VP9','Microsoft Store - buscar pelo nome'),
 @('Winget-AutoUpdate (WAU)','github.com/Romanitho/Winget-AutoUpdate'),
 @('Epson Easy Photo Print 2 / Manual L395','epson.com.br - suporte da L395')
)
$mp = New-Object Windows.Forms.Panel
$mp.Location='20,412'; $mp.Size='945,100'; $mp.AutoScroll=$true; $mp.BackColor=$Panel
$form.Controls.Add($mp)
$mh = New-Object Windows.Forms.Label
$mh.Text='INSTALAR MANUALMENTE (nao disponiveis no winget)'; $mh.ForeColor=$Peach
$mh.Font = New-Object Drawing.Font('Segoe UI Semibold',10); $mh.Location='10,6'; $mh.AutoSize=$true
$mp.Controls.Add($mh)
$my=30
foreach($m in $Manual){
  $l1 = New-Object Windows.Forms.Label; $l1.Text=$m[0]; $l1.ForeColor=$White; $l1.Location="26,$my"; $l1.AutoSize=$true; $mp.Controls.Add($l1)
  $l2 = New-Object Windows.Forms.Label; $l2.Text='  ->  ' + $m[1]; $l2.ForeColor=$Taupe; $l2.Location="26,$($my+18)"; $l2.AutoSize=$true; $mp.Controls.Add($l2)
  $my += 42
}

$log = New-Object Windows.Forms.RichTextBox
$log.Location='20,584'; $log.Size='945,104'; $log.ReadOnly=$true
$log.BackColor=$Panel; $log.ForeColor=$White; $log.BorderStyle='None'
$log.Font = New-Object Drawing.Font('Consolas',9)
$form.Controls.Add($log)

$bar = New-Object Windows.Forms.ProgressBar
$bar.Location='20,552'; $bar.Size='700,22'; $bar.Style='Continuous'
$form.Controls.Add($bar)
$stat = New-Object Windows.Forms.Label
$stat.Text='Pronto.'; $stat.ForeColor=$Taupe; $stat.Location='730,555'; $stat.AutoSize=$true
$form.Controls.Add($stat)

$bGo = Btn 'Instalar selecionados' 20 700 220 $true
$bGo.Font = New-Object Drawing.Font('Segoe UI Semibold',10)

# Constroi a lista
$boxes = @()
$y = 8
$last = ''
foreach($it in $Catalogo){
  if($it.Cat -ne $last){
    $h = New-Object Windows.Forms.Label
    $h.Text = $it.Cat.ToUpper(); $h.ForeColor=$Peach
    $h.Font = New-Object Drawing.Font('Segoe UI Semibold',11)
    $h.Location = "10,$y"; $h.AutoSize=$true; $h.Tag='hdr'; $h.AccessibleName=$it.Cat
    $list.Controls.Add($h); $y += 30; $last = $it.Cat
  }
  $cb = New-Object Windows.Forms.CheckBox
  $inst = Instalado $it
  $cb.Text = $it.Nome + $(if($inst){'   (instalado)'}else{''})
  $cb.Location = "26,$y"; $cb.Size='880,24'
  $cb.FlatStyle='Flat'; $cb.FlatAppearance.CheckedBackColor=$Peach
  $cb.ForeColor = $(if($inst){$Taupe}else{$White})
  $cb.Checked = ($it.D -and -not $inst)
  $cb.Tag = $it; $cb.AccessibleName = $it.Cat
  $list.Controls.Add($cb); $boxes += $cb; $y += 26
}

function Refiltrar {
  $q = $search.Text.Trim().ToLower(); $yy = 8; $lastc=''
  foreach($ctl in $list.Controls){ } # placeholder para ordem
  $cats = $Catalogo | Select-Object -ExpandProperty Cat -Unique
  foreach($cat in $cats){
    $vis = @($boxes | Where-Object { $_.AccessibleName -eq $cat -and ($q -eq '' -or $_.Text.ToLower().Contains($q)) })
    $hdr = $list.Controls | Where-Object { $_.Tag -eq 'hdr' -and $_.AccessibleName -eq $cat }
    $hdr.Visible = ($vis.Count -gt 0)
    if($vis.Count -gt 0){ $hdr.Location = "10,$yy"; $yy += 30 }
    foreach($b in ($boxes | Where-Object { $_.AccessibleName -eq $cat })){
      if($vis -contains $b){ $b.Visible=$true; $b.Location="26,$yy"; $yy += 26 } else { $b.Visible=$false }
    }
  }
}
$search.Add_TextChanged({ Refiltrar })
$bAll.Add_Click({ foreach($b in $boxes){ if($b.Visible){ $b.Checked=$true } } })
$bNone.Add_Click({ foreach($b in $boxes){ $b.Checked=$false } })
$bDef.Add_Click({ foreach($b in $boxes){ $b.Checked = ($b.Tag.D -and -not ($b.Text -like '*(instalado)')) } })

function Log($m,$cor){
  $log.SelectionStart=$log.TextLength; $log.SelectionColor=$cor
  $log.AppendText($m + "`n"); $log.ScrollToCaret()
  [Windows.Forms.Application]::DoEvents()
}

function Run($exe,$argline){
  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  $tmp = [IO.Path]::GetTempFileName()
  try {
    $p = Start-Process -FilePath $exe -ArgumentList $argline -WindowStyle Hidden -PassThru -RedirectStandardOutput $tmp -ErrorAction Stop
    $null = $p.Handle   # sem isso o PowerShell 5.1 devolve ExitCode vazio
    while(-not $p.HasExited){ [Windows.Forms.Application]::DoEvents(); Start-Sleep -Milliseconds 150 }
    $p.WaitForExit()
    $code = $p.ExitCode
    if($null -eq $code){ $code = -1 }
  } catch {
    Log "   erro ao executar ${exe}: $($_.Exception.Message)" $Taupe
    $code = -1
  }
  if($code -ne 0 -and $code -ne -1978335189 -and $code -ne -1978335135 -and (Test-Path $tmp)){
    Get-Content $tmp -Encoding UTF8 -ErrorAction SilentlyContinue | Where-Object { $_ -match '\w{3}' } | Select-Object -Last 3 | ForEach-Object { Log "   | $($_.Trim())" $Taupe }
  }
  Remove-Item $tmp -ErrorAction SilentlyContinue
  return [int]$code
}

$bGo.Add_Click({
  $ordem=@{w=1;s=2;n=3;p=4}
  $sel = @($boxes | Where-Object { $_.Checked } | ForEach-Object { $_.Tag } | Sort-Object { $ordem[$_.T] })
  if($sel.Count -eq 0){ Log 'Nada marcado.' $Taupe; return }
  $bGo.Enabled=$false; $bar.Maximum=$sel.Count; $bar.Value=0; $n=0; $falhas=@()
  foreach($it in $sel){
    $n++; $stat.Text = "$n / $($sel.Count)"; Log ">> $($it.Nome)" $Peach
    $code = 0
    switch($it.T){
      'w' { $code = Run 'winget' "install --id $($it.Id) -e --silent --accept-package-agreements --accept-source-agreements" }
      'n' { $code = Run 'cmd.exe' "/c npm install -g $($it.Id)" }
      'p' { $code = Run 'cmd.exe' "/c python -m pip install --upgrade $($it.Id)" }
      's' { try { Invoke-Expression $it.Cmd; $code = 0 } catch { $code = 1 } }
    }
    # winget: 0 ok, -1978335189 = ja instalado / sem atualizacao
    if($code -eq 0 -or $code -eq -1978335189 -or $code -eq -1978335135){ Log '   ok' $White } else { Log "   falhou (codigo $code)" $Taupe; $falhas += $it.Nome }
    $bar.Value = $n
  }
  $stat.Text='Concluido.'
  if($falhas.Count){ Log ("Falharam: " + ($falhas -join ', ')) $Peach } else { Log 'Tudo instalado.' $Peach }
  $bGo.Enabled=$true
})

try { [void]$form.ShowDialog() } catch { [Windows.Forms.MessageBox]::Show($_.Exception.Message) }
