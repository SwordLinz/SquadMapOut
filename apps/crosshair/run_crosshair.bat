@echo off
cd /d "%~dp0"
python crosshair.py
if errorlevel 1 pause
