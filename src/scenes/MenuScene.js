import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // 載入選單背景
        this.load.image('menu-bg', 'assets/images/menu-bg.png');
        this.load.image('play-button', 'assets/images/play-button.png');
        
        // 如果沒有圖片資源，使用純色背景
        this.load.on('filecomplete-image-menu-bg', () => {
            console.log('選單背景載入完成');
        });
        
        this.load.on('loaderror', (file) => {
            console.log('載入錯誤:', file.key);
        });
    }

    create() {
        const { width, height } = this.cameras.main;
        
        // 背景
        if (this.textures.exists('menu-bg')) {
            this.add.image(width / 2, height / 2, 'menu-bg');
        } else {
            // 使用漸層背景
            const bg = this.add.graphics();
            bg.fillGradientStyle(0x1e3c72, 0x2a5298, 0x1e3c72, 0x2a5298);
            bg.fillRect(0, 0, width, height);
        }

        // 標題
        this.add.text(width / 2, height / 3, 'Alien Wolf Catch', {
            fontSize: '48px',
            fill: '#fff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // 副標題
        this.add.text(width / 2, height / 3 + 60, '使用 Phaser 開發的網頁遊戲', {
            fontSize: '20px',
            fill: '#bdc3c7',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // 開始按鈕
        let playButton;
        if (this.textures.exists('play-button')) {
            playButton = this.add.image(width / 2, height / 2 + 100, 'play-button');
        } else {
            // 建立文字按鈕
            playButton = this.add.text(width / 2, height / 2 + 100, '開始遊戲', {
                fontSize: '32px',
                fill: '#fff',
                fontFamily: 'Arial',
                backgroundColor: '#e74c3c',
                padding: { x: 20, y: 10 }
            }).setOrigin(0.5);
        }

        // 按鈕互動效果
        playButton.setInteractive();
        playButton.on('pointerover', () => {
            playButton.setScale(1.1);
            playButton.setTint(0xcccccc);
        });
        playButton.on('pointerout', () => {
            playButton.setScale(1);
            playButton.clearTint();
        });
        playButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        // 說明文字
        this.add.text(width / 2, height - 100, '使用方向鍵移動，空白鍵攻擊', {
            fontSize: '16px',
            fill: '#95a5a6',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // 鍵盤控制
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });
    }
}


