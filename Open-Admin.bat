@echo off
cd /d "%~dp0"
npx.cmd http-server . -a 127.0.0.1 -p 5500 -o /admin/ -c-1
pause