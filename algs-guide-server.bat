@echo off
chcp 65001 > nul
title algs-guide server
echo ALGS ゆるガイドの確認用サーバーを立てるよ
echo   http://localhost:8765/       （調整パネルは ?tune）
echo 止めるときは、この窓を閉じるか Ctrl+C
echo.
start "" http://localhost:8765/
python "%~dp0.claude\serve.py"
pause
