class Tank {
    constructor(x, y, isPlayer = false) {
        this.x = x;
        this.y = y;
        this.width = TANK_SIZE;
        this.height = TANK_SIZE;
        this.direction = DIRECTIONS.UP;
        this.speed = TANK_SPEED;
        this.isPlayer = isPlayer;
        this.alive = true;
        this.lastShot = 0;
        this.lives = isPlayer ? 3 : 1;
        this.invincible = isPlayer ? 120 : 0;
        this.flashTimer = 0;
    }

    getRect() {
        return { x: this.x, y: this.y, width: this.width, height: this.height };
    }

    canMove(newX, newY, gameMap, otherTanks) {
        newX = clamp(newX, 0, CANVAS_WIDTH - this.width);
        newY = clamp(newY, CANVAS_HEIGHT - this.height, 0);

        const rect = { x: newX, y: newY, width: this.width, height: this.height };

        const leftCol = Math.floor(newX / TILE_SIZE);
        const rightCol = Math.floor((newX + this.width - 1) / TILE_SIZE);
        const topRow = Math.floor(newY / TILE_SIZE);
        const bottomRow = Math.floor((newY + this.height - 1) / TILE_SIZE);

        for (let r = topRow; r <= bottomRow; r++) {
            for (let c = leftCol; c <= rightCol; c++) {
                if (gameMap.isSolid(c, r)) {
                    const tileX = c * TILE_SIZE;
                    const tileY = r * TILE_SIZE;
                    const tileRect = { x: tileX, y: tileY, width: TILE_SIZE, height: TILE_SIZE };
                    if (rectsOverlap(rect, tileRect)) {
                        return false;
                    }
                }
            }
        }

        for (const tank of otherTanks) {
            if (tank !== this && tank.alive) {
                const tankRect = tank.getRect();
                if (rectsOverlap(rect, tankRect)) {
                    return false;
                }
            }
        }

        return true;
    }

    move(direction, gameMap, otherTanks) {
        if (!this.alive) return;

        if (this.direction !== direction) {
            this.direction = direction;
            this.snapToGrid();
        }

        const vec = directionVector(direction);
        const newX = this.x + vec.x * this.speed;
        const newY = this.y + vec.y * this.speed;

        if (this.canMove(newX, newY, gameMap, otherTanks)) {
            this.x = clamp(newX, 0, CANVAS_WIDTH - this.width);
            this.y = clamp(newY, 0, CANVAS_HEIGHT - this.height);
        }
    }

    snapToGrid() {
        if (this.direction === DIRECTIONS.UP || this.direction === DIRECTIONS.DOWN) {
            this.x = Math.round(this.x / (TANK_SIZE / 4)) * (TANK_SIZE / 4);
        } else {
            this.y = Math.round(this.y / (TANK_SIZE / 4)) * (TANK_SIZE / 4);
        }
    }

    shoot() {
        if (!this.alive) return null;

        const now = Date.now();
        if (now - this.lastShot < SHOOT_COOLDOWN) return null;

        this.lastShot = now;
        playSound('shoot');

        let bx, by;
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        switch (this.direction) {
            case DIRECTIONS.UP:
                bx = centerX - 3;
                by = this.y - 6;
                break;
            case DIRECTIONS.RIGHT:
                bx = this.x + this.width;
                by = centerY - 3;
                break;
            case DIRECTIONS.DOWN:
                bx = centerX - 3;
                by = this.y + this.height;
                break;
            case DIRECTIONS.LEFT:
                bx = this.x - 6;
                by = centerY - 3;
                break;
        }

        return new Bullet(bx, by, this.direction, this);
    }

    takeDamage() {
        if (this.invincible > 0) return;

        this.lives--;
        if (this.lives <= 0) {
            this.alive = false;
        } else if (this.isPlayer) {
            this.invincible = 120;
        }
    }

    respawn(x, y) {
        this.x = x;
        this.y = y;
        this.alive = true;
        this.direction = DIRECTIONS.UP;
        this.invincible = 120;
    }

    update() {
        if (this.invincible > 0) {
            this.invincible--;
        }
        this.flashTimer++;
    }

    draw(ctx) {
        if (!this.alive) return;

        if (this.invincible > 0 && Math.floor(this.flashTimer / 4) % 2 === 0) {
            return;
        }

        ctx.save();

        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;
        ctx.translate(cx, cy);

        switch (this.direction) {
            case DIRECTIONS.UP: ctx.rotate(0); break;
            case DIRECTIONS.RIGHT: ctx.rotate(Math.PI / 2); break;
            case DIRECTIONS.DOWN: ctx.rotate(Math.PI); break;
            case DIRECTIONS.LEFT: ctx.rotate(-Math.PI / 2); break;
        }

        ctx.translate(-cx, -cy);

        const bodyColor = this.isPlayer ? '#00d2d3' : '#e94560';
        const darkColor = this.isPlayer ? '#01a3a4' : '#c0392b';

        ctx.fillStyle = bodyColor;
        ctx.fillRect(this.x + 2, this.y + 2, this.width - 4, this.height - 4);

        ctx.fillStyle = darkColor;
        ctx.fillRect(this.x + 8, this.y + 4, this.width - 16, this.height - 8);
        ctx.fillRect(this.x + 4, this.y + 8, this.width - 8, this.height - 16);

        ctx.fillStyle = bodyColor;
        ctx.fillRect(this.x + this.width / 2 - 4, this.y, 8, this.height / 2);

        ctx.fillStyle = '#333';
        ctx.fillRect(this.x + this.width / 2 - 3, this.y - 4, 6, 8);

        ctx.restore();

        if (this.isPlayer && this.lives > 1) {
            ctx.fillStyle = '#fff';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('x' + this.lives, this.x + this.width / 2, this.y - 4);
        }
    }
}
