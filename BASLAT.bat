@echo off
chcp 65001 >nul
title Sude - Sinematik Doğum Günü Sitesi
where py >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5500
  py -m http.server 5500
  exit /b
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:5500
  python -m http.server 5500
  exit /b
)
start "" index.html
