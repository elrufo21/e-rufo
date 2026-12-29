@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Subiendo E-Rufo a GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/elrufo21/e-rufo.git
git branch -M main
git push -u origin main
echo.
if errorlevel 1 (echo No se pudo subir. Revisa el mensaje de arriba.) else (echo Listo. Ya puedes importarlo en Vercel.)
pause
