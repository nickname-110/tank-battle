const LEVELS = [
    {
        name: "第一关",
        enemies: 8,
        enemyTanks: 2,
        map: [
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,1,1,0,0,1,1,0,0,0,1,1,0,0,1,1,0,0,0],
            [0,0,1,1,0,0,1,1,0,0,0,1,1,0,0,1,1,0,0,0],
            [0,0,1,1,0,0,1,1,0,0,0,1,1,0,0,1,1,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,2,2,0,0,0,0,0,2,2,0,0,0,0,0,0],
            [0,0,0,0,0,2,2,0,0,0,0,0,2,2,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,1,1,1,4,1,1,1,0,0,0,0,0,0,0]
        ]
    },
    {
        name: "第二关",
        enemies: 12,
        enemyTanks: 3,
        map: [
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,6,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0],
            [0,0,2,2,0,0,1,1,0,0,0,1,1,0,0,2,2,0,0,0],
            [0,0,2,2,0,0,1,1,0,0,0,1,1,0,0,2,2,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,1,1,0,0,3,3,0,0,1,1,0,0,0,0,0],
            [0,0,0,0,0,1,1,0,0,3,3,0,0,1,1,0,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,2,2,0,0,0,0,0,0,0,0,2,2,0,0,0,0],
            [0,0,0,0,2,2,0,0,0,0,0,0,0,0,2,2,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,1,1,1,4,1,1,1,0,0,0,0,0,0,0]
        ]
    },
    {
        name: "第三关",
        enemies: 16,
        enemyTanks: 4,
        map: [
            [0,0,0,0,6,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,2,2,0,0,2,2,0,0,0,2,2,0,0,2,2,0,0,0],
            [0,0,2,2,0,0,2,2,0,0,0,2,2,0,0,2,2,0,0,0],
            [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
            [0,0,1,1,0,0,0,0,0,3,3,0,0,0,0,0,1,1,0,0],
            [0,0,1,1,0,0,0,0,0,3,3,0,0,0,0,0,1,1,0,0],
            [0,0,0,0,0,0,1,1,0,0,0,1,1,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,1,1,0,0,0,1,1,0,0,0,0,0,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0],
            [0,0,0,0,2,2,0,0,0,0,0,0,0,0,2,2,0,0,0,0],
            [0,0,0,0,2,2,0,0,0,0,0,0,0,0,2,2,0,0,0,0],
            [0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,1,1,1,4,1,1,1,0,0,0,0,0,0,0]
        ]
    }
];

class GameMap {
    constructor(levelIndex) {
        this.level = LEVELS[Math.min(levelIndex, LEVELS.length - 1)];
        this.data = this.level.map.map(row => [...row]);
        this.enemySpawnPoints = [];
        this.playerSpawn = null;

        this.parseSpawns();
    }

    parseSpawns() {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (this.data[r][c] === TILES.PLAYER_SPAWN) {
                    this.playerSpawn = { x: c * TILE_SIZE + 4, y: r * TILE_SIZE + 4 };
                    this.data[r][c] = TILES.EMPTY;
                } else if (this.data[r][c] === TILES.ENEMY_SPAWN) {
                    this.enemySpawnPoints.push({ x: c * TILE_SIZE + 4, y: r * TILE_SIZE + 4 });
                    this.data[r][c] = TILES.EMPTY;
                }
            }
        }
    }

    getTile(col, row) {
        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return TILES.STEEL;
        return this.data[row][col];
    }

    setTile(col, row, type) {
        if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
            this.data[row][col] = type;
        }
    }

    isWall(col, row) {
        const tile = this.getTile(col, row);
        return tile === TILES.BRICK || tile === TILES.STEEL || tile === TILES.BASE;
    }

    isSolid(col, row) {
        const tile = this.getTile(col, row);
        return tile === TILES.BRICK || tile === TILES.STEEL || tile === TILES.BASE || tile === TILES.WATER;
    }

    destroyBrick(col, row) {
        if (this.getTile(col, row) === TILES.BRICK) {
            this.setTile(col, row, TILES.EMPTY);
            return true;
        }
        return false;
    }

    draw(ctx) {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const x = c * TILE_SIZE;
                const y = r * TILE_SIZE;
                const tile = this.data[r][c];

                switch (tile) {
                    case TILES.BRICK:
                        this.drawBrick(ctx, x, y);
                        break;
                    case TILES.STEEL:
                        this.drawSteel(ctx, x, y);
                        break;
                    case TILES.WATER:
                        this.drawWater(ctx, x, y);
                        break;
                    case TILES.BASE:
                        this.drawBase(ctx, x, y);
                        break;
                }
            }
        }
    }

    drawBrick(ctx, x, y) {
        ctx.fillStyle = '#a0522d';
        ctx.fillRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
        ctx.strokeRect(x + 1, y + 1, TILE_SIZE / 2 - 1, TILE_SIZE / 2 - 1);
        ctx.strokeRect(x + TILE_SIZE / 2, y + TILE_SIZE / 2, TILE_SIZE / 2 - 1, TILE_SIZE / 2 - 1);
    }

    drawSteel(ctx, x, y) {
        ctx.fillStyle = '#808080';
        ctx.fillRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
        ctx.fillStyle = '#a0a0a0';
        ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.strokeStyle = '#606060';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
    }

    drawWater(ctx, x, y) {
        ctx.fillStyle = '#1e3799';
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.fillStyle = '#4a69bd';
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE * 0.3, y + TILE_SIZE * 0.5, 4, 0, Math.PI * 2);
        ctx.arc(x + TILE_SIZE * 0.7, y + TILE_SIZE * 0.3, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    drawBase(ctx, x, y) {
        ctx.fillStyle = '#e94560';
        ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(x + 8, y + 8, TILE_SIZE - 16, TILE_SIZE - 16);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        ctx.fillStyle = '#fff';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('基', x + TILE_SIZE / 2, y + TILE_SIZE / 2);
    }
}
