@echo off
cd /d "%~dp0"
echo Starting BrainQuest Backend Server on http://127.0.0.1:8000 ...
start "" "http://127.0.0.1:8000/login.html"
if exist "C:\Users\prana\AppData\Local\Python\bin\python.exe" (
  "C:\Users\prana\AppData\Local\Python\bin\python.exe" server.py
) else (
  python server.py
)
pause
