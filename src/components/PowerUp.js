import Phaser from 'phaser';

export class PowerUp extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // 如果沒有道具圖片，使用矩形代替
        if (scene.textures.exists('powerup')) {
            super(scene, x, y, 'powerup');
        } else {
            // 建立一個簡單的道具圖形
            const graphics = scene.add.graphics();
            graphics.fillStyle(0xffff00);
            graphics.fillCircle(15, 15, 15);
            graphics.generateTexture('powerup-temp', 30, 30);
            graphics.destroy();
            
            super(scene, x, y, 'powerup-temp');
        }
        
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // 設定物理屬性
        this.setScale(0.6);
        
        // 移動屬性
        this.speed = Phaser.Math.Between(30, 80);
        this.setVelocityY(this.speed);
        
        // 道具類型
        this.type = Phaser.Math.Between(0, 2);
        
        // 設定不同類型的顏色
        switch (this.type) {
            case 0: // 生命值恢復
                this.setTint(0x00ff00);
                break;
            case 1: // 分數加成
                this.setTint(0xffd700);
                break;
            case 2: // 射擊速度提升
                this.setTint(0x00ffff);
                break;
        }
        
        // 閃爍效果
        this.scene.tweens.add({
            targets: this,
            alpha: 0.5,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
    }

    update() {
        // 如果道具離開螢幕底部，銷毀它
        if (this.y > this.scene.cameras.main.height + 50) {
            this.destroy();
        }
    }

    getType() {
        return this.type;
    }

    getEffect() {
        switch (this.type) {
            case 0:
                return { type: 'health', value: 1 };
            case 1:
                return { type: 'score', value: 100 };
            case 2:
                return { type: 'speed', value: 0.5 };
            default:
                return { type: 'score', value: 50 };
        }
    }
}


