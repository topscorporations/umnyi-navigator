@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Запускаю локальный сервер на http://localhost:8080
echo Не закрывайте это окно, пока пользуетесь приложением.
start "" http://localhost:8080/index.html
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8080
) else (
  where py >nul 2>nul
  if %errorlevel%==0 (
    py -m http.server 8080
  ) else (
    echo Python не найден. Установите Python или запустите любой статический сервер в этой папке.
    pause
  )
)