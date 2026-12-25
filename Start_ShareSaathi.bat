@echo off
title ShareSaathi - Daily Multi-Factor Stock Dashboard
cd /d "%~dp0"
echo Starting ShareSaathi Local Server...
echo Browser will open at http://localhost:8090/
start "" http://localhost:8090/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
