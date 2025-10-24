# Alien Wolf Catch - Phaser 遊戲專案

這是一個使用 Phaser 3 開發的網頁遊戲專案。

## 專案結構

```
AlienWolfCatch/
├── src/
│   ├── main.js              # 遊戲主入口
│   ├── scenes/              # 遊戲場景
│   │   ├── MenuScene.js     # 主選單場景
│   │   ├── GameScene.js     # 遊戲主場景
│   │   └── GameOverScene.js # 遊戲結束場景
│   └── components/          # 遊戲元件
│       ├── Player.js        # 玩家類別
│       ├── Enemy.js         # 敵人類別
│       └── PowerUp.js       # 道具類別
├── assets/                  # 遊戲資源
│   ├── images/              # 圖片資源
│   └── audio/               # 音效資源
├── index.html               # 主頁面
├── package.json             # 專案配置
└── vite.config.js          # Vite 配置
```

## 安裝和執行

### 方法一：使用 VSCode 一鍵啟動（推薦）
1. 在 VSCode 中按 **F5** 鍵
2. 選擇 **"啟動 Phaser 遊戲開發伺服器"**
3. 系統會自動啟動開發伺服器並開啟瀏覽器

### 方法二：使用 VSCode 任務
1. 按 **Ctrl+Shift+P** 開啟命令面板
2. 輸入 **"Tasks: Run Task"**
3. 選擇 **"啟動開發伺服器 (直接 Vite)"**

### 方法三：使用腳本啟動
1. **PowerShell 腳本**：雙擊 `start-vite.ps1` 或在 PowerShell 中執行
2. **批次檔**：雙擊 `start-vite.bat` 或在命令提示字元中執行

### 方法四：使用命令列
1. 安裝依賴：
```bash
npm install
```

2. 啟動開發伺服器：
```bash
npm run dev
```

3. 建置專案：
```bash
npm run build
```

4. 預覽建置結果：
```bash
npm run preview
```

## 遊戲控制

- **方向鍵**：移動玩家
- **空白鍵**：射擊
- **ESC**：返回主選單（在遊戲結束畫面）

## 測試和調試

如果遊戲中的東西不會動，請嘗試以下步驟：

### 1. 使用測試版本
開啟 `test.html` 檔案來測試基本功能：
- 這是一個簡化版本，使用基本的矩形圖形
- 如果這個版本能正常運作，說明基本功能沒問題

### 2. 檢查瀏覽器控制台
按 F12 開啟開發者工具，查看 Console 標籤：
- 應該會看到 "GameScene create() 開始" 等訊息
- 如果有錯誤訊息，請檢查並修正

### 3. 常見問題解決

**問題：玩家不會移動**
- 檢查鍵盤是否正常工作
- 確認瀏覽器視窗有焦點

**問題：敵人不會出現**
- 等待 2 秒，敵人會自動生成
- 檢查控制台是否有錯誤訊息

**問題：無法射擊**
- 確認空白鍵是否正常工作
- 檢查射擊冷卻時間（200毫秒）

**問題：碰撞檢測不工作**
- 確認物理引擎已正確初始化
- 檢查物件是否正確加入物理群組

## 遊戲特色

- 多場景系統（主選單、遊戲、結束）
- 玩家、敵人、道具系統
- 碰撞檢測和物理引擎
- 分數和生命值系統
- 音效支援
- 響應式設計

## 自訂資源

將您的圖片和音效檔案放入 `assets/` 資料夾中：

- `assets/images/player.png` - 玩家圖片
- `assets/images/enemy.png` - 敵人圖片
- `assets/images/powerup.png` - 道具圖片
- `assets/images/background.png` - 背景圖片
- `assets/images/bullet.png` - 子彈圖片
- `assets/audio/shoot.wav` - 射擊音效
- `assets/audio/hit.wav` - 擊中音效
- `assets/audio/powerup.wav` - 道具音效

如果沒有提供資源檔案，遊戲會自動使用程式生成的圖形和顏色。


