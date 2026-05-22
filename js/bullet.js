class Bullet {
    constructor(x, y, direction, owner) {
        this.x = x;
        this.y = y;
        this.direction = direction;
        this.owner = owner;
        this.width = 6;
        this.height = 6;
        this.speed = BULLET_SPEED;
        this.active = true;

        const vec = directionVector(direction);
        this.vx = vec.x * this.speed;
        this.vy = vec.y * this.speed;

        if (direction === DIRECTIONS.UP || direction === DIRECTIONS.DOWN) {
            this.x -= this.width / 2;
        } else {
            this.y -= this.height / 2;
        }
    }

    update(gameMap, tanks) {
        if (!this.active) return false;

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x + this.width > CANVAS_WIDTH ||
            this.y < 0 || this.y + this.height > CANVAS_HEIGHT) {
            this.active = false;
            return false;
        }

        const col = Math.floor((this.x + this.width / 2) / TILE_SIZE);
        const row = Math.floor((this.y + this.height / 2) / TILE_SIZE);

        if (gameMap.isWall(col, row)) {
            const tile = gameMap.getTile(col, row);
            if (tile === TILES.BRICK) {
                gameMap.destroyBrick(col, row);
                playSound('hit');
            } else if (tile === TILES.BASE) {
                gameMap.setTile(col, row, TILES.EMPTY);
                playSound('explosion');
                return 'base_destroyed';
            } else if (tile === TILES.STEEL) {
                playSound('hit');
            }
            this.active = false;
            return false;
        }

        for (const tank of tanks) {
            if (tank === this.owner || !tank.alive) continue;

            const bulletRect = { x: this.x, y: this.y, width: this.width, height: this.height };
            const tankRect = { x: tank.x, y: tank.y, width: tank.width, height: tank.height };

            if (rectsOverlap(bulletRect, tankRect)) {
                this.active = false;
                tank.takeDamage();
                return tank.isPlayer ? 'player_hit' : 'enemy_hit';
            }
        }

        return true;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.fillStyle = '#fff';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.fillStyle = '#ffa502';
        ctx.fillRect(this.x + 1, this.y + 1, this.width - 2, this.height - 2);
    }
}
