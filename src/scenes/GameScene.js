import Phaser from 'phaser';
import { Player } from '../components/Player.js';
import { Enemy } from '../components/Enemy.js';
import { PowerUp } from '../components/PowerUp.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.score = 0;
        this.lives = 3;
        this.enemySpawnTimer = 0;
        this.powerUpSpawnTimer = 0;
    }

    preload() {
        // 載入遊戲資源
        this.load.image('player', 'assets/images/player.png');
        this.load.image('enemy', 'assets/images/enemy.png');
        this.load.image('powerup', 'assets/images/powerup.png');
        this.load.image('background', 'assets/images/background.png');
        this.load.image('bullet', 'assets/images/bullet.png');

        // 載入音效
        this.load.audio('shoot', 'assets/audio/shoot.wav');
        this.load.audio('hit', 'assets/audio/hit.wav');
        this.load.audio('powerup', 'assets/audio/powerup.wav');
    }

    create() {
        const { width, height } = this.cameras.main;

        console.log('GameScene create() 開始，螢幕尺寸:', width, 'x', height);

        // 背景
        if (this.textures.exists('background')) {
            this.add.image(width / 2, height / 2, 'background');
        } else {
            // 使用星空背景
            this.createStarfield();
        }

        // 建立玩家
        this.player = new Player(this, width / 2, height - 100);
        console.log('玩家已建立:', this.player);

        // 建立敵人陣列
        this.enemies = this.physics.add.group();

        // 建立道具陣列
        this.powerUps = this.physics.add.group();

        // 建立子彈陣列
        this.bullets = this.physics.add.group();

        // 碰撞檢測
        this.physics.add.overlap(this.bullets, this.enemies, this.hitEnemy, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.hitPlayer, null, this);
        this.physics.add.overlap(this.player, this.powerUps, this.collectPowerUp, null, this);

        // UI 元素
        this.createUI();

        // 鍵盤控制
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        console.log('鍵盤控制已設定');

        // 音效（如果載入失敗也沒關係）
        try {
            this.shootSound = this.sound.add('shoot', { volume: 0.3 });
            this.hitSound = this.sound.add('hit', { volume: 0.5 });
            this.powerUpSound = this.sound.add('powerup', { volume: 0.4 });
        } catch (error) {
            console.log('音效載入失敗，將使用靜音模式');
        }

        // 將 shoot 方法綁定到場景
        this.shoot = this.shoot.bind(this);

        console.log('GameScene create() 完成');
    }

    createStarfield() {
        const { width, height } = this.cameras.main;

        // 建立星空背景
        for (let i = 0; i < 100; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            const star = this.add.circle(x, y, Phaser.Math.Between(1, 3), 0xffffff);
            star.setAlpha(Phaser.Math.FloatBetween(0.3, 1));
        }
    }

    createUI() {
        const { width } = this.cameras.main;

        // 分數顯示
        this.scoreText = this.add.text(20, 20, `分數: ${this.score}`, {
            fontSize: '24px',
            fill: '#fff',
            fontFamily: 'Arial'
        });

        // 生命值顯示
        this.livesText = this.add.text(width - 20, 20, `生命: ${this.lives}`, {
            fontSize: '24px',
            fill: '#fff',
            fontFamily: 'Arial'
        }).setOrigin(1, 0);
    }

    update(time, delta) {
        // 更新玩家
        if (this.player) {
            this.player.update(this.cursors, this.spaceKey);
        }

        // 生成敵人
        this.enemySpawnTimer += delta;
        if (this.enemySpawnTimer > 2000) { // 每2秒生成一個敵人
            this.spawnEnemy();
            this.enemySpawnTimer = 0;
        }

        // 生成道具
        this.powerUpSpawnTimer += delta;
        if (this.powerUpSpawnTimer > 10000) { // 每10秒生成一個道具
            this.spawnPowerUp();
            this.powerUpSpawnTimer = 0;
        }

        // 更新敵人
        if (this.enemies) {
            this.enemies.children.entries.forEach(enemy => {
                if (enemy && enemy.update) {
                    enemy.update();
                }
            });
        }

        // 更新道具
        if (this.powerUps) {
            this.powerUps.children.entries.forEach(powerUp => {
                if (powerUp && powerUp.update) {
                    powerUp.update();
                }
            });
        }
    }

    spawnEnemy() {
        const { width } = this.cameras.main;
        const x = Phaser.Math.Between(50, width - 50);
        const enemy = new Enemy(this, x, -50);
        this.enemies.add(enemy);
    }

    spawnPowerUp() {
        const { width } = this.cameras.main;
        const x = Phaser.Math.Between(50, width - 50);
        const powerUp = new PowerUp(this, x, -50);
        this.powerUps.add(powerUp);
    }

    shoot() {
        if (this.player.canShoot()) {
            // 如果沒有子彈圖片，使用矩形代替
            let bulletTexture = 'bullet';
            if (!this.textures.exists('bullet')) {
                const graphics = this.add.graphics();
                graphics.fillStyle(0xffff00);
                graphics.fillRect(0, 0, 10, 20);
                graphics.generateTexture('bullet-temp', 10, 20);
                graphics.destroy();
                bulletTexture = 'bullet-temp';
            }

            const bullet = this.physics.add.image(
                this.player.x,
                this.player.y - 30,
                bulletTexture
            );
            bullet.setScale(0.5);
            bullet.setVelocityY(-300);
            this.bullets.add(bullet);

            if (this.shootSound) {
                this.shootSound.play();
            }
        }
    }

    hitEnemy(bullet, enemy) {
        bullet.destroy();
        enemy.destroy();

        this.score += 10;
        this.scoreText.setText(`分數: ${this.score}`);

        if (this.hitSound) {
            this.hitSound.play();
        }
    }

    hitPlayer(player, enemy) {
        enemy.destroy();
        this.lives--;
        this.livesText.setText(`生命: ${this.lives}`);

        if (this.hitSound) {
            this.hitSound.play();
        }

        if (this.lives <= 0) {
            this.scene.start('GameOverScene', { score: this.score });
        }
    }

    collectPowerUp(player, powerUp) {
        powerUp.destroy();
        this.score += 50;
        this.scoreText.setText(`分數: ${this.score}`);

        if (this.powerUpSound) {
            this.powerUpSound.play();
        }
    }
}


