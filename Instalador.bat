@echo off
:: Se estiver rodando da rede (caminho \\...), copia para C:\Instalar e roda de la
set "ORIG=%~dp0"
if "%ORIG:~0,2%"=="\\" (
  echo Copiando instalador para C:\Instalar ...
  robocopy "%ORIG:~0,-1%" "C:\Instalar" /E /R:1 /W:1 /NFL /NDL /NJH /NJS /NP >nul
  if not exist "C:\Instalar\Instalador.ps1" (
    echo Falha ao copiar da rede. Verifique o acesso a %ORIG%
    pause
    exit /b 1
  )
  start "" "C:\Instalar\Instalador.bat"
  exit /b
)

:: Auto-elevacao para administrador
net session >nul 2>&1
if %errorlevel% neq 0 (
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0Instalador.ps1"
if %errorlevel% neq 0 pause
