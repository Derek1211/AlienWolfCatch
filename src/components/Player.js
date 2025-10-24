import Phaser from 'phaser';

export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // 如果沒有玩家圖片，使用矩形代替
        if (scene.textures.exists('player')) {
            super(scene, x, y, 'player');
        } else {
            // 建立一個簡單的玩家圖形
            const graphics = scene.add.graphics();
            graphics.fillStyle(0x00ff00);
            graphics.fillRect(0, 0, 40, 40);
            graphics.generateTexture('player-temp', 40, 40);
            graphics.destroy();

            super(scene, x, y, 'player-temp');
        }

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // 設定物理屬性
        this.setCollideWorldBounds(true);
        this.setScale(0.8);

        // 射擊冷卻時間
        this.lastShot = 0;
        this.shootCooldown = 200; // 毫秒

        // 移動速度
        this.speed = 200;
    }

    update(cursors, spaceKey) {
        // 移動控制
        if (cursors.left.isDown) {
            this.setVelocityX(-this.speed);
        } else if (cursors.right.isDown) {
            this.setVelocityX(this.speed);
        } else {
            this.setVelocityX(0);
        }

        if (cursors.up.isDown) {
            this.setVelocityY(-this.speed);
        } else if (cursors.down.isDown) {
            this.setVelocityY(this.speed);
        } else {
            this.setVelocityY(0);
        }

        // 射擊控制
        if (spaceKey && spaceKey.isDown && this.canShoot()) {
            if (this.scene && this.scene.shoot) {
                this.scene.shoot();
                this.lastShot = this.scene.time.now;
            }
        }
    }

    canShoot() {
        return this.scene.time.now - this.lastShot > this.shootCooldown;
    }

    takeDamage() {
        // 玩家受傷效果
        this.setTint(0xff0000);
        this.scene.time.delayedCall(200, () => {
            this.clearTint();
        });
    }
}


