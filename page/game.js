import { createWidget, widget, prop, deleteWidget, align, text_style, event, setStatusBarVisible } from '@zos/ui'
import { Vibrator } from '@zos/sensor'
import { onGesture, GESTURE_UP, GESTURE_DOWN, GESTURE_LEFT, GESTURE_RIGHT } from '@zos/interaction'
import { replace, setSwipeBack } from '@zos/router'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px } from '../utils/screen'
import { saveData, loadData } from '../utils/storage'

// Game Constants
const GRID_SIZE = 18
const COLS = Math.floor(DEVICE_WIDTH / GRID_SIZE)
const ROWS = Math.floor(DEVICE_HEIGHT / GRID_SIZE)
const INITIAL_SPEED = 120 // ms Start faster

// Colors
const COLOR_BG = 0x000000
const COLOR_FOOD = 0xFF0000
const COLOR_TEXT = 0xFFFFFF

Page({
    state: {
        snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }], // Head at 0
        direction: 'RIGHT',
        nextDirection: 'RIGHT',
        food: null,
        score: 0,
        foodEatenThisGame: 0,
        maxSnakeLength: 3,
        highScore: 0,
        gamesPlayed: 0,
        totalFoodEaten: 0,
        longestSnake: 0,
        bestStreak: 0,
        wallMode: 'wrap',
        snakeColor: 0x00FF00,
        vibrationEnabled: true,
        gameOver: false,
        paused: false,
        intervalId: null,
        speed: INITIAL_SPEED,
        widgetMap: [],
        snakeWidgets: [],
        foodWidget: null,
        scoreWidget: null,
        pauseGroup: null,
        particles: []
    },

    onInit() {
        const saved = loadData()
        this.state.highScore = saved.highScore || 0
        this.state.gamesPlayed = saved.gamesPlayed || 0
        this.state.totalFoodEaten = saved.totalFoodEaten || 0
        this.state.longestSnake = saved.longestSnake || 0
        this.state.bestStreak = saved.bestStreak || 0
        this.state.wallMode = saved.wallMode || 'wrap'
        this.state.snakeColor = saved.snakeColor || 0x00FF00
        this.state.vibrationEnabled = saved.vibration !== false

        try {
            setSwipeBack(false)
        } catch (e) {
            console.log('setSwipeBack not supported', e)
        }
    },

    build() {
        setStatusBarVisible(false)
        // 1. Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: COLOR_BG
        })

        // 1.5 Touch Shield (Split to avoid Home Button area)
        const btnW = 40
        const btnH = 40
        const btnX = (DEVICE_WIDTH / 2) - px(100)

        // Shield Below
        createWidget(widget.FILL_RECT, {
            x: 0, y: btnH, w: DEVICE_WIDTH, h: DEVICE_HEIGHT - btnH,
            alpha: 0
        }).addEventListener(event.MOVE, () => { })

        // Shield Left
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: btnX, h: btnH,
            alpha: 0
        }).addEventListener(event.MOVE, () => { })

        // Shield Right
        createWidget(widget.FILL_RECT, {
            x: btnX + btnW, y: 0, w: DEVICE_WIDTH - (btnX + btnW), h: btnH,
            alpha: 0
        }).addEventListener(event.MOVE, () => { })

        // 2. Score Board
        this.state.scoreWidget = createWidget(widget.TEXT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: 40,
            text: `Score: 0`,
            color: COLOR_TEXT,
            text_size: 24,
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })

        // 3. Home/Options Icon
        createWidget(widget.BUTTON, {
            x: (DEVICE_WIDTH / 2) - px(100),
            y: 0,
            w: 40,
            h: 40,
            text: '🏠',
            text_size: 24,
            color: 0xAAAAAA,
            normal_color: 0x000000,
            press_color: 0x222222,
            click_func: () => {
                this.togglePause()
            }
        })

        // 4. Gesture Controls
        onGesture({
            callback: (event) => {
                if (this.state.gameOver || this.state.paused) return true

                switch (event) {
                    case GESTURE_UP:
                        if (this.state.direction !== 'DOWN') this.state.nextDirection = 'UP'
                        break
                    case GESTURE_DOWN:
                        if (this.state.direction !== 'UP') this.state.nextDirection = 'DOWN'
                        break
                    case GESTURE_LEFT:
                        if (this.state.direction !== 'RIGHT') this.state.nextDirection = 'LEFT'
                        break
                    case GESTURE_RIGHT:
                        if (this.state.direction !== 'LEFT') this.state.nextDirection = 'RIGHT'
                        break
                }
                return true
            }
        })

        // 5. Start Game
        this.spawnFood()
        this.renderSnakeFull()
        this.startGameLoop()


    },

    startGameLoop() {
        if (this.state.intervalId) clearInterval(this.state.intervalId)
        console.log('Starting Loop with Speed:', this.state.speed)
        this.state.intervalId = setInterval(() => {
            this.gameLoop()
        }, this.state.speed)
    },

    stopGameLoop() {
        if (this.state.intervalId) clearInterval(this.state.intervalId)
        this.state.intervalId = null
    },

    togglePause() {

        if (this.state.gameOver) return

        this.state.paused = !this.state.paused
        if (this.state.paused) {
            this.stopGameLoop()
            this.showPauseMenu()
        } else {
            this.hidePauseMenu()
            this.startGameLoop()
        }
    },

    showPauseMenu() {
        if (this.state.pauseGroup) return

        const group = createWidget(widget.GROUP, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT
        })
        this.state.pauseGroup = group

        group.createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x000000,
            alpha: 200
        })

        group.createWidget(widget.TEXT, {
            x: 0, y: DEVICE_HEIGHT / 2 - 80, w: DEVICE_WIDTH, h: 50,
            text: 'PAUSED',
            text_size: 36, color: 0xFFD700,
            align_h: align.CENTER_H, align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        const btnW = 160
        const btnH = 60
        const btnX = (DEVICE_WIDTH - btnW) / 2

        group.createWidget(widget.BUTTON, {
            x: btnX, y: DEVICE_HEIGHT / 2 - 10, w: btnW, h: btnH,
            text: 'RESUME',
            text_size: 24, radius: 12,
            color: 0xffffff, normal_color: 0x005500, press_color: 0x007700,
            click_func: () => {
                this.togglePause()
            }
        })

        group.createWidget(widget.BUTTON, {
            x: btnX, y: DEVICE_HEIGHT / 2 + 70, w: btnW, h: btnH,
            text: 'QUIT',
            text_size: 24, radius: 12,
            color: 0xffffff, normal_color: 0x550000, press_color: 0x770000,
            click_func: () => {
                replace({ url: 'page/home' })
            }
        })
    },

    hidePauseMenu() {
        if (this.state.pauseGroup) {
            deleteWidget(this.state.pauseGroup)
            this.state.pauseGroup = null
        }
    },

    onDestroy() {
        this.stopGameLoop()
    },

    spawnFood() {
        if (this.state.foodWidget) {
            deleteWidget(this.state.foodWidget)
            this.state.foodWidget = null
        }

        let valid = false
        let gx, gy
        while (!valid) {
            gx = Math.floor(Math.random() * COLS)
            gy = Math.floor(Math.random() * ROWS)
            valid = !this.state.snake.some(s => s.x === gx && s.y === gy)

            const cx = (gx * GRID_SIZE) + GRID_SIZE / 2
            const cy = (gy * GRID_SIZE) + GRID_SIZE / 2
            const dx = cx - DEVICE_WIDTH / 2
            const dy = cy - DEVICE_HEIGHT / 2
            if (dx * dx + dy * dy > (DEVICE_WIDTH / 2 - 5) * (DEVICE_WIDTH / 2 - 5)) {
                valid = false
            }
        }

        this.state.food = { x: gx, y: gy }

        this.state.foodWidget = createWidget(widget.FILL_RECT, {
            x: gx * GRID_SIZE,
            y: gy * GRID_SIZE,
            w: GRID_SIZE - 2,
            h: GRID_SIZE - 2,
            color: COLOR_FOOD,
            radius: (GRID_SIZE - 2) / 2
        })
    },

    createExplosion(gx, gy) {
        const cx = gx * GRID_SIZE + GRID_SIZE / 2
        const cy = gy * GRID_SIZE + GRID_SIZE / 2

        for (let i = 0; i < 12; i++) {
            const size = 6 + Math.random() * 6
            const isRed = Math.random() > 0.5
            const pColor = isRed ? 0xFF0000 : 0xFFA500

            const w = createWidget(widget.FILL_RECT, {
                x: cx, y: cy, w: size, h: size,
                color: pColor,
                radius: size / 2
            })

            const angle = Math.random() * 2 * Math.PI
            const speed = 8 + Math.random() * 12

            this.state.particles.push({
                widget: w,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 12
            })
        }
    },

    updateParticles() {
        if (this.state.particles.length === 0) return

        this.state.particles.forEach(p => {
            if (p.life > 0) {
                p.life--
                const propX = p.widget.getProperty(prop.X)
                const propY = p.widget.getProperty(prop.Y)
                p.widget.setProperty(prop.X, propX + p.vx)
                p.widget.setProperty(prop.Y, propY + p.vy)
            }
        })

        const stillAlive = []
        this.state.particles.forEach(p => {
            if (p.life <= 0) {
                deleteWidget(p.widget)
            } else {
                stillAlive.push(p)
            }
        })
        this.state.particles = stillAlive
    },

    renderSnakeFull() {
        this.state.snakeWidgets.forEach(w => deleteWidget(w))
        this.state.snakeWidgets = []

        this.state.snake.forEach(seg => {
            const w = createWidget(widget.FILL_RECT, {
                x: seg.x * GRID_SIZE,
                y: seg.y * GRID_SIZE,
                w: GRID_SIZE - 2,
                h: GRID_SIZE - 2,
                color: this.state.snakeColor,
                radius: 4
            })
            this.state.snakeWidgets.push(w)
        })
    },

    gameLoop() {
        if (this.state.gameOver || this.state.paused) return

        this.updateParticles()

        this.state.direction = this.state.nextDirection
        const head = this.state.snake[0]
        let nx = head.x
        let ny = head.y

        if (this.state.direction === 'UP') ny--
        if (this.state.direction === 'DOWN') ny++
        if (this.state.direction === 'LEFT') nx--
        if (this.state.direction === 'RIGHT') nx++

        if (this.state.wallMode === 'solid') {
            if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
                this.gameOver()
                return
            }
        } else {
            if (nx < 0) nx = COLS - 1
            if (nx >= COLS) nx = 0
            if (ny < 0) ny = ROWS - 1
            if (ny >= ROWS) ny = 0
        }

        if (this.state.snake.some(s => s.x === nx && s.y === ny)) {
            this.gameOver()
            return
        }

        const newHead = { x: nx, y: ny }
        this.state.snake.unshift(newHead)

        if (nx === this.state.food.x && ny === this.state.food.y) {
            console.log('--- ATE FOOD ---')
            this.state.score += 10
            this.state.foodEatenThisGame++
            this.state.maxSnakeLength = Math.max(this.state.maxSnakeLength, this.state.snake.length)
            this.updateScore()

            // Speed up check
            if (this.state.score > 0 && this.state.score % 50 === 0) {
                this.state.speed = Math.max(60, this.state.speed - 20)
                console.log('SPEED UP! New interval:', this.state.speed)
                this.startGameLoop() // Restart timer
            }

            this.createExplosion(nx, ny)
            this.spawnFood()

            if (this.state.vibrationEnabled) {
                const vibrator = new Vibrator()
                vibrator.start()
                vibrator.stop()
            }
        } else {
            this.state.snake.pop()
        }

        const headW = createWidget(widget.FILL_RECT, {
            x: nx * GRID_SIZE,
            y: ny * GRID_SIZE,
            w: GRID_SIZE - 2,
            h: GRID_SIZE - 2,
            color: this.state.snakeColor,
            radius: 4
        })
        this.state.snakeWidgets.unshift(headW)

        if (this.state.snakeWidgets.length > this.state.snake.length) {
            const tailW = this.state.snakeWidgets.pop()
            deleteWidget(tailW)
        }
    },

    updateScore() {
        this.state.scoreWidget.setProperty(prop.TEXT, `Score: ${this.state.score}`)
    },

    gameOver() {
        this.state.gameOver = true
        this.stopGameLoop()

        this.state.gamesPlayed++
        this.state.totalFoodEaten += this.state.foodEatenThisGame
        this.state.longestSnake = Math.max(this.state.longestSnake, this.state.maxSnakeLength)
        this.state.bestStreak = Math.max(this.state.bestStreak, this.state.foodEatenThisGame)
        if (this.state.score > this.state.highScore) {
            this.state.highScore = this.state.score
        }

        saveData({
            highScore: this.state.highScore,
            vibration: this.state.vibrationEnabled,
            wallMode: this.state.wallMode,
            snakeColor: this.state.snakeColor,
            gamesPlayed: this.state.gamesPlayed,
            totalFoodEaten: this.state.totalFoodEaten,
            longestSnake: this.state.longestSnake,
            bestStreak: this.state.bestStreak
        })

        createWidget(widget.TEXT, {
            x: 0,
            y: DEVICE_HEIGHT / 2 - 20,
            w: DEVICE_WIDTH,
            h: 40,
            text: "GAME OVER",
            color: 0xFF0000,
            text_size: 30,
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        setTimeout(() => {
            replace({ url: 'page/home' })
        }, 2000)
    }
})
