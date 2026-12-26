@echo off
title Minhas financas
cd /d "%~dp0"
call :noar && goto abrir

where node >nul 2>nul
if errorlevel 1 (
  echo O Node.js nao foi encontrado neste computador. Sem ele o site nao liga.
  goto erro
)

echo Ligando o site, aguarde...
start "Minhas financas - NAO FECHE (servidor)" /min cmd /k node servidor.js
for /l %%i in (1,1,20) do (
  call :noar && goto abrir
  ping -n 2 127.0.0.1 >nul
)
echo O site nao respondeu. Veja o erro na janela "Minhas financas - NAO FECHE (servidor)".

:erro
echo.
echo Nao consegui abrir o site. Tire uma foto desta janela e mande para o Claude.
pause
exit /b 1

:abrir
start "" http://localhost:5500
exit /b 0

:noar
curl.exe -s -m 3 http://localhost:5500 2>nul | findstr /c:"<title>Minhas finan" >nul
exit /b
