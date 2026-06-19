@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start.ps1"
start "" "http://127.0.0.1:8780/"
start "" "%~dp0apps\crosshair\run_crosshair.bat"
