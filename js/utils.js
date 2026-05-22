const TILE_SIZE = 40;
const COLS = 20;
const ROWS = 15;
const CANVAS_WIDTH = COLS * TILE_SIZE;
const CANVAS_HEIGHT = ROWS * TILE_SIZE;

const TANK_SIZE = 32;
const TANK_SPEED = 2;
const BULLET_SPEED = 6;
const SHOOT_COOLDOWN = 400;
const ENEMY_SHOOT_CHANCE = 0.015;
const ENEMY_CHANGE_DIR_CHANCE = 0.02;

const DIRECTIONS = {
    UP: 0,
    RIGHT: 1,
    DOWN: 2,
    LEFT: 3
};

const TILES = {
    EMPTY: 0,
    BRICK: 1,
    STEEL: 2,
    WATER: 3,
    BASE: 4,
    PLAYER_SPAWN: 5,
    ENEMY_SPAWN: 6
};

function rectsOverlap(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function chance(prob) {
    return Math.random() < prob;
}

function directionVector(dir) {
    switch (dir) {
        case DIRECTIONS.UP:    return { x: 0, y: -1 };
        case DIRECTIONS.RIGHT: return { x: 1, y: 0 };
        case DIRECTIONS.DOWN:  return { x: 0, y: 1 };
        case DIRECTIONS.LEFT:  return { x: -1, y: 0 };
    }
    return { x: 0, y: 0 };
}

function directionFromVector(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy)) {
        return dx > 0 ? DIRECTIONS.RIGHT : DIRECTIONS.LEFT;
    } else {
        return dy > 0 ? DIRECTIONS.DOWN : DIRECTIONS.UP;
    }
}

class Particle {
    constructor(x, y, color, speed, life) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.life = life;
        this.maxLife = life;
        this.size = randomInt(2, 5);
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        this.size *= 0.97;
        return this.life > 0;
    }

    draw(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class Explosion {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.life = 30;
        this.maxLife = 30;
        this.particles = [];
        for (let i = 0; i < 15; i++) {
            this.particles.push(new Particle(
                x, y,
                ['#e94560', '#ff6b6b', '#ffa502', '#ffeaa7'][randomInt(0, 3)],
                size / 3,
                randomInt(15, 30)
            ));
        }
    }

    update() {
        this.life--;
        this.particles = this.particles.filter(p => p.update());
        return this.life > 0 || this.particles.length > 0;
    }

    draw(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        const radius = (1 - alpha) * this.size;
        ctx.beginPath();
        ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#e94560';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.x, this.y, radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffa502';
        ctx.fill();
        ctx.restore();

        for (const p of this.particles) {
            p.draw(ctx);
        }
    }
}

function playSound(type) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    switch (type) {
        case 'shoot':
            osc.type = 'square';
            osc.frequency.setValueAtTime(200, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.1);
            break;
        case 'explosion':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(100, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.3);
            break;
        case 'hit':
            osc.type = 'square';
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.05);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.05);
            break;
    }
}
