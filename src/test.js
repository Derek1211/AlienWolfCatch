import Phaser from 'phaser';

// 簡化的測試場景
class TestScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TestScene' });
    }

    create() {
        const { width, height } = this.cameras.main;

        console.log('測試場景開始，螢幕尺寸:', width, 'x', height);

        // 背景
        this.add.rectangle(width / 2, height / 2, width, height, 0x2c3e50);

        // 建立玩家（簡單的矩形）
        this.player = this.add.rectangle(width / 2, height - 100, 40, 40, 0x00ff00);
        this.physics.add.existing(this.player);
        this.player.body.setCollideWorldBounds(true);

        // 鍵盤控制
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // 子彈陣列
        this.bullets = this.physics.add.group();

        // 敵人陣列
        this.enemies = this.physics.add.group();

        // 碰撞檢測
        this.physics.add.overlap(this.bullets, this.enemies, this.hitEnemy, null, this);

        // 生成敵人
        this.time.addEvent({
            delay: 2000,
            callback: this.spawnEnemy,
            callbackScope: this,
            loop: true
        });

        // UI
        this.score = 0;
        this.scoreText = this.add.text(20, 20, '分數: 0', {
            fontSize: '24px',
            fill: '#fff'
        });

        console.log('測試場景建立完成');
    }

    update() {
        // 玩家移動
        if (this.cursors.left.isDown) {
            this.player.x -= 5;
        } else if (this.cursors.right.isDown) {
            this.player.x += 5;
        }

        if (this.cursors.up.isDown) {
            this.player.y -= 5;
        } else if (this.cursors.down.isDown) {
            this.player.y += 5;
        }

        // 射擊
        if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
            this.shoot();
        }

        // 更新子彈
        this.bullets.children.entries.forEach(bullet => {
            if (bullet.y < 0) {
                bullet.destroy();
            }
        });

        // 更新敵人
        this.enemies.children.entries.forEach(enemy => {
            if (enemy.y > this.cameras.main.height) {
                enemy.destroy();
            }
        });
    }

    shoot() {
        const bullet = this.add.rectangle(this.player.x, this.player.y - 30, 10, 20, 0xffff00);
        this.physics.add.existing(bullet);
        bullet.body.setVelocityY(-300);
        this.bullets.add(bullet);
        console.log('射擊！');
    }

    spawnEnemy() {
        const x = Phaser.Math.Between(50, this.cameras.main.width - 50);
        const enemy = this.add.rectangle(x, -50, 30, 30, 0xff0000);
        this.physics.add.existing(enemy);
        enemy.body.setVelocityY(100);
        this.enemies.add(enemy);
        console.log('生成敵人');
    }

    hitEnemy(bullet, enemy) {
        bullet.destroy();
        enemy.destroy();
        this.score += 10;
        this.scoreText.setText(`分數: ${this.score}`);
        console.log('擊中敵人！分數:', this.score);
    }
}

// 遊戲配置
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#2c3e50',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [TestScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// 啟動遊戲
const game = new Phaser.Game(config);

// 隱藏載入畫面
document.getElementById('loading').style.display = 'none';

export default game;
