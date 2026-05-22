class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');

        this.state = 'start';
        this.levelIndex = 0;
        this.score = 0;
        this.lives = 3;

        this.gameMap = null;
        this.player = null;
        this.enemies = [];
        this.enemyAIs = [];
        this.bullets = [];
        this.explosions = [];
        this.particles = [];

        this.keys = {};
        this.enemiesToSpawn = 0;
        this.spawnTimer = 0;
        this.spawnInterval = 180;
        this.maxEnemyTanks = 2;

        this.setupInput();
        this.setupUI();
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;

            if (e.key === ' ') {
                e.preventDefault();
                if (this.state === 'playing') {
                    this.playerShoot();
                }
            }
            if (e.key.toLowerCase() === 'p') {
                this.togglePause();
            }
            if (e.key.toLowerCase() === 'r') {
                if (this.state === 'playing' || this.state === 'paused') {
                    this.restartLevel();
                }
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }

    setupUI() {
        document.getElementById('startBtn').addEventListener('click', () => {
            this.startGame();
        });
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.startGame();
        });
    }

    startGame() {
        this.levelIndex = 0;
        this.score = 0;
        this.lives = 3;
        this.loadLevel(this.levelIndex);
        this.hideOverlay('startScreen');
        this.hideOverlay('gameOverScreen');
        this.state = 'playing';
        this.updateUI();
    }

    loadLevel(index) {
        this.gameMap = new GameMap(index);
        const level = this.gameMap.level;

        this.maxEnemyTanks = level.enemyTanks;
        this.enemiesToSpawn = level.enemies;
        this.spawnTimer = 0;

        this.player = new Tank(
            this.gameMap.playerSpawn.x,
            this.gameMap.playerSpawn.y,
            true
        );
        this.player.lives = this.lives;

        this.enemies = [];
        this.enemyAIs = [];
        this.bullets = [];
        this.explosions = [];
        this.particles = [];

        this.spawnEnemies(Math.min(2, this.enemiesToSpawn));
        this.enemiesToSpawn -= Math.min(2, this.enemiesToSpawn);

        this.updateUI();
    }

    spawnEnemies(count) {
        const spawns = this.gameMap.enemySpawnPoints;
        if (spawns.length === 0) return;

        for (let i = 0; i < count; i++) {
            if (this.enemies.length + this.enemiesToSpawn <= 0) break;

            const spawn = spawns[randomInt(0, spawns.length - 1)];
            const enemy = new Tank(spawn.x, spawn.y, false);
            enemy.direction = DIRECTIONS.DOWN;

            let overlap = false;
            for (const e of this.enemies) {
                if (e.alive && rectsOverlap(enemy.getRect(), e.getRect())) {
                    overlap = true;
                    break;
                }
            }
            if (this.player && this.player.alive && rectsOverlap(enemy.getRect(), this.player.getRect())) {
                overlap = true;
            }

            if (!overlap) {
                this.enemies.push(enemy);
                this.enemyAIs.push(new EnemyAI(enemy));
            }
        }
    }

    playerShoot() {
        if (!this.player || !this.player.alive) return;
        const bullet = this.player.shoot();
        if (bullet) {
            this.bullets.push(bullet);
        }
    }

    togglePause() {
        if (this.state === 'playing') {
            this.state = 'paused';
            this.showOverlay('pauseScreen');
        } else if (this.state === 'paused') {
            this.state = 'playing';
            this.hideOverlay('pauseScreen');
        }
    }

    restartLevel() {
        this.lives = 3;
        this.score = Math.max(0, this.score - 100);
        this.loadLevel(this.levelIndex);
        this.hideOverlay('gameOverScreen');
        this.state = 'playing';
    }

    handleInput() {
        if (!this.player || !this.player.alive) return;

        let moved = false;
        if (this.keys['w'] || this.keys['arrowup']) {
            this.player.move(DIRECTIONS.UP, this.gameMap, [...this.enemies, this.player]);
            moved = true;
        } else if (this.keys['s'] || this.keys['arrowdown']) {
            this.player.move(DIRECTIONS.DOWN, this.gameMap, [...this.enemies, this.player]);
            moved = true;
        } else if (this.keys['a'] || this.keys['arrowleft']) {
            this.player.move(DIRECTIONS.LEFT, this.gameMap, [...this.enemies, this.player]);
            moved = true;
        } else if (this.keys['d'] || this.keys['arrowright']) {
            this.player.move(DIRECTIONS.RIGHT, this.gameMap, [...this.enemies, this.player]);
            moved = true;
        }
    }

    update() {
        if (this.state !== 'playing') return;

        this.handleInput();

        if (this.player) {
            this.player.update();
            if (!this.player.alive) {
                this.lives--;
                if (this.lives > 0) {
                    this.player.respawn(
                        this.gameMap.playerSpawn.x,
                        this.gameMap.playerSpawn.y
                    );
                } else {
                    this.gameOver('你失去了所有生命！');
                    return;
                }
            }
        }

        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnInterval && this.enemiesToSpawn > 0 && this.enemies.filter(e => e.alive).length < this.maxEnemyTanks) {
            this.spawnTimer = 0;
            this.spawnEnemies(1);
            this.enemiesToSpawn--;
        }

        for (const ai of this.enemyAIs) {
            ai.update(this.gameMap, this.player, [...this.enemies, this.player], this.bullets);
        }

        for (const bullet of this.bullets) {
            const result = bullet.update(this.gameMap, [...this.enemies, this.player]);
            if (result === 'base_destroyed') {
                this.explosions.push(new Explosion(
                    bullet.x, bullet.y, 60
                ));
                playSound('explosion');
                this.gameOver('基地被摧毁了！');
                return;
            } else if (result === 'enemy_hit') {
                this.explosions.push(new Explosion(
                    bullet.x, bullet.y, 40
                ));
                playSound('explosion');
                this.score += 100;
            } else if (result === 'player_hit') {
                this.explosions.push(new Explosion(
                    this.player.x + this.player.width / 2,
                    this.player.y + this.player.height / 2,
                    50
                ));
                playSound('explosion');
            }
        }

        this.bullets = this.bullets.filter(b => b.active);
        this.enemies = this.enemies.filter(e => e.alive);
        this.enemyAIs = this.enemyAIs.filter(ai => ai.tank.alive);
        this.explosions = this.explosions.filter(e => e.update());
        this.particles = this.particles.filter(p => p.update());

        if (this.enemies.length === 0 && this.enemiesToSpawn === 0) {
            this.levelComplete();
        }

        this.updateUI();
    }

    levelComplete() {
        this.state = 'level_complete';
        document.getElementById('levelScore').textContent = this.score;
        this.showOverlay('levelCompleteScreen');

        setTimeout(() => {
            this.levelIndex++;
            if (this.levelIndex >= LEVELS.length) {
                this.gameOver('恭喜通关！你击败了所有敌人！', true);
            } else {
                this.hideOverlay('levelCompleteScreen');
                this.loadLevel(this.levelIndex);
                this.state = 'playing';
            }
        }, 2500);
    }

    gameOver(reason, victory = false) {
        this.state = 'game_over';
        document.getElementById('gameOverTitle').textContent = victory ? '胜利！' : '游戏结束';
        document.getElementById('gameOverReason').textContent = reason;
        document.getElementById('finalScore').textContent = this.score;
        this.showOverlay('gameOverScreen');
    }

    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('level').textContent = this.levelIndex + 1;
        document.getElementById('enemies-left').textContent = this.enemies.filter(e => e.alive).length + this.enemiesToSpawn;
    }

    draw() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        if (this.gameMap) {
            this.gameMap.draw(this.ctx);
        }

        for (const bullet of this.bullets) {
            bullet.draw(this.ctx);
        }

        for (const enemy of this.enemies) {
            enemy.draw(this.ctx);
        }

        if (this.player) {
            this.player.draw(this.ctx);
        }

        for (const explosion of this.explosions) {
            explosion.draw(this.ctx);
        }

        for (const particle of this.particles) {
            particle.draw(this.ctx);
        }

        if (this.state === 'paused') {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        }
    }

    showOverlay(id) {
        document.getElementById(id).classList.remove('hidden');
    }

    hideOverlay(id) {
        document.getElementById(id).classList.add('hidden');
    }

    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }
}

const game = new Game();
game.loop();
