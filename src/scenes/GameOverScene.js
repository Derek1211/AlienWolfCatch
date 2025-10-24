import Phaser from 'phaser';

export class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create(data) {
        const { width, height } = this.cameras.main;
        const score = data.score || 0;
        
        // 背景
        const bg = this.add.graphics();
        bg.fillStyle(0x000000, 0.8);
        bg.fillRect(0, 0, width, height);

        // 遊戲結束標題
        this.add.text(width / 2, height / 3, '遊戲結束', {
            fontSize: '48px',
            fill: '#e74c3c',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // 分數顯示
        this.add.text(width / 2, height / 2, `最終分數: ${score}`, {
            fontSize: '32px',
            fill: '#fff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // 重新開始按鈕
        const restartButton = this.add.text(width / 2, height / 2 + 100, '重新開始', {
            fontSize: '28px',
            fill: '#fff',
            fontFamily: 'Arial',
            backgroundColor: '#27ae60',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5);

        // 返回主選單按鈕
        const menuButton = this.add.text(width / 2, height / 2 + 150, '返回主選單', {
            fontSize: '28px',
            fill: '#fff',
            fontFamily: 'Arial',
            backgroundColor: '#3498db',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5);

        // 按鈕互動
        restartButton.setInteractive();
        restartButton.on('pointerover', () => {
            restartButton.setScale(1.1);
            restartButton.setTint(0xcccccc);
        });
        restartButton.on('pointerout', () => {
            restartButton.setScale(1);
            restartButton.clearTint();
        });
        restartButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        menuButton.setInteractive();
        menuButton.on('pointerover', () => {
            menuButton.setScale(1.1);
            menuButton.setTint(0xcccccc);
        });
        menuButton.on('pointerout', () => {
            menuButton.setScale(1);
            menuButton.clearTint();
        });
        menuButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });

        // 鍵盤控制
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });

        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.start('MenuScene');
        });
    }
}


