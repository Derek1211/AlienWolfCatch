# 啟動 Phaser 遊戲開發伺服器
# 這個腳本確保在 Windows 環境下能正常執行 Vite

Write-Host "正在啟動 Phaser 遊戲開發伺服器..." -ForegroundColor Green

# 檢查 Node.js 是否安裝
try {
    $nodeVersion = node --version
    Write-Host "Node.js 版本: $nodeVersion" -ForegroundColor Cyan
} catch {
    Write-Host "錯誤: 未找到 Node.js，請先安裝 Node.js" -ForegroundColor Red
    exit 1
}

# 檢查 npm 是否安裝
try {
    $npmVersion = npm --version
    Write-Host "npm 版本: $npmVersion" -ForegroundColor Cyan
} catch {
    Write-Host "錯誤: 未找到 npm" -ForegroundColor Red
    exit 1
}

# 檢查依賴是否安裝
if (-not (Test-Path "node_modules")) {
    Write-Host "正在安裝依賴..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "依賴安裝失敗" -ForegroundColor Red
        exit 1
    }
}

# 啟動開發伺服器
Write-Host "正在啟動開發伺服器..." -ForegroundColor Green
Write-Host "遊戲將在 http://localhost:3000 開啟" -ForegroundColor Cyan
Write-Host "按 Ctrl+C 停止伺服器" -ForegroundColor Yellow

npm run dev
