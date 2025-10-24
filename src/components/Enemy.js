import Phaser from 'phaser';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // 如果沒有敵人圖片，使用矩形代替
        if (scene.textures.exists('enemy')) {
            super(scene, x, y, 'enemy');
        } else {
            // 建立一個簡單的敵人圖形
            const graphics = scene.add.graphics();
            graphics.fillStyle(0xff0000);
            graphics.fillRect(0, 0, 30, 30);
            graphics.generateTexture('enemy-temp', 30, 30);
            graphics.destroy();
            
            super(scene, x, y, 'enemy-temp');
        }
        
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // 設定物理屬性
        this.setScale(0.8);
        
        // 移動屬性
        this.speed = Phaser.Math.Between(50, 150);
        this.setVelocityY(this.speed);
        
        // 生命值
        this.health = 1;
        
        // 移動模式
        this.movePattern = Phaser.Math.Between(0, 2);
        this.time = 0;
    }

    update() {
        this.time += 16; // 假設 60 FPS
        
        // 不同的移動模式
        switch (this.movePattern) {
            case 0: // 直線下降
                this.setVelocityY(this.speed);
                break;
            case 1: // 左右擺動
                this.setVelocityY(this.speed * 0.7);
                this.setVelocityX(Math.sin(this.time * 0.003) * 100);
                break;
            case 2: // 螺旋下降
                this.setVelocityY(this.speed * 0.8);
                this.setVelocityX(Math.cos(this.time * 0.005) * 80);
                break;
        }
        
        // 如果敵人離開螢幕底部，銷毀它
        if (this.y > this.scene.cameras.main.height + 50) {
            this.destroy();
        }
    }

    takeDamage() {
        this.health--;
        if (this.health <= 0) {
            this.destroy();
        } else {
            // 受傷效果
            this.setTint(0xffffff);
            this.scene.time.delayedCall(100, () => {
                this.clearTint();
            });
        }
    }
}


