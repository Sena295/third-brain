@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\parar.ps1"
if not "%1"=="--silent" pause
