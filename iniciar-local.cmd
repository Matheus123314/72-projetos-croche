@echo off
setlocal
cd /d "%~dp0"
set "TOOLS=%USERPROFILE%\AppData\Local\croche72-tools\node_modules"
set "PATH=%TOOLS%\node-win-x64;%TOOLS%\.bin;%PATH%"
call pnpm dev
