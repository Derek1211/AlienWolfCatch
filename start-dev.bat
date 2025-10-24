@echo off
echo 正在啟動 Phaser 遊戲開發伺服器...
echo.

REM 檢查 Node.js 是否安裝
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 錯誤: 未找到 Node.js，請先安裝 Node.js
    pause
    exit /b 1
)

REM 檢查 npm 是否安裝
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 錯誤: 未找到 npm
    pause
    exit /b 1
)

REM 檢查依賴是否安裝
if not exist "node_modules" (
    echo 正在安裝依賴...
    npm install
    if %errorlevel% neq 0 (
        echo 依賴安裝失敗
        pause
        exit /b 1
    )
)

REM 啟動開發伺服器
echo 正在啟動開發伺服器...
echo 遊戲將在 http://localhost:3000 開啟
echo 按 Ctrl+C 停止伺服器
echo.
npm run dev

pause
