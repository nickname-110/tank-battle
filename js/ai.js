class EnemyAI {
    constructor(tank) {
        this.tank = tank;
        this.moveTimer = 0;
        this.moveDuration = randomInt(30, 90);
        this.shootTimer = 0;
        this.targetPlayer = null;
    }

    update(gameMap, player, allTanks, bullets) {
        if (!this.tank.alive) return;

        this.tank.update();

        this.moveTimer++;
        if (this.moveTimer >= this.moveDuration || chance(ENEMY_CHANGE_DIR_CHANCE)) {
            this.moveTimer = 0;
            this.moveDuration = randomInt(30, 90);

            const dirs = [DIRECTIONS.UP, DIRECTIONS.RIGHT, DIRECTIONS.DOWN, DIRECTIONS.LEFT];
            this.tank.direction = dirs[randomInt(0, 3)];
        }

        if (player && player.alive) {
            const dist = Math.hypot(player.x - this.tank.x, player.y - this.tank.y);
            if (dist < 300) {
                this.targetPlayer = player;

                if (chance(0.03)) {
                    const dx = player.x - this.tank.x;
                    const dy = player.y - this.tank.y;
                    this.tank.direction = directionFromVector(dx, dy);
                }

                if (this.canSeeTarget(gameMap, player)) {
                    this.shootTimer++;
                    if (this.shootTimer > 20 && chance(ENEMY_SHOOT_CHANCE * 3)) {
                        const bullet = this.tank.shoot();
                        if (bullet) {
                            bullets.push(bullet);
                        }
                        this.shootTimer = 0;
                    }
                }
            }
        }

        if (chance(ENEMY_SHOOT_CHANCE)) {
            const bullet = this.tank.shoot();
            if (bullet) {
                bullets.push(bullet);
            }
        }

        const vec = directionVector(this.tank.direction);
        const newX = this.tank.x + vec.x * this.tank.speed;
        const newY = this.tank.y + vec.y * this.tank.speed;

        if (!this.tank.canMove(newX, newY, gameMap, allTanks)) {
            const dirs = [DIRECTIONS.UP, DIRECTIONS.RIGHT, DIRECTIONS.DOWN, DIRECTIONS.LEFT]
                .filter(d => d !== this.tank.direction);
            this.tank.direction = dirs[randomInt(0, 2)];
            this.moveTimer = 0;
        } else {
            this.tank.move(this.tank.direction, gameMap, allTanks);
        }
    }

    canSeeTarget(gameMap, target) {
        const tx = target.x + target.width / 2;
        const ty = target.y + target.height / 2;
        const sx = this.tank.x + this.tank.width / 2;
        const sy = this.tank.y + this.tank.height / 2;

        if (this.tank.direction === DIRECTIONS.UP && Math.abs(tx - sx) < TANK_SIZE && ty < sy) {
            for (let r = Math.floor(ty / TILE_SIZE); r < Math.floor(sy / TILE_SIZE); r++) {
                if (gameMap.isWall(Math.floor(sx / TILE_SIZE), r)) return false;
            }
            return true;
        }
        if (this.tank.direction === DIRECTIONS.DOWN && Math.abs(tx - sx) < TANK_SIZE && ty > sy) {
            for (let r = Math.floor(sy / TILE_SIZE) + 1; r <= Math.floor(ty / TILE_SIZE); r++) {
                if (gameMap.isWall(Math.floor(sx / TILE_SIZE), r)) return false;
            }
            return true;
        }
        if (this.tank.direction === DIRECTIONS.LEFT && Math.abs(ty - sy) < TANK_SIZE && tx < sx) {
            for (let c = Math.floor(tx / TILE_SIZE); c < Math.floor(sx / TILE_SIZE); c++) {
                if (gameMap.isWall(c, Math.floor(sy / TILE_SIZE))) return false;
            }
            return true;
        }
        if (this.tank.direction === DIRECTIONS.RIGHT && Math.abs(ty - sy) < TANK_SIZE && tx > sx) {
            for (let c = Math.floor(sx / TILE_SIZE) + 1; c <= Math.floor(tx / TILE_SIZE); c++) {
                if (gameMap.isWall(c, Math.floor(sy / TILE_SIZE))) return false;
            }
            return true;
        }

        return false;
    }
}
