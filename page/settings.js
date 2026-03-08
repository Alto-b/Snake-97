import { createWidget, widget, deleteWidget, align, text_style, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px, py } from '../utils/screen'
import { saveData, loadData } from '../utils/storage'

const SNAKE_COLORS = [
    { name: 'GREEN', value: 0x00FF00 },
    { name: 'CYAN', value: 0x00FFFF },
    { name: 'YELLOW', value: 0xFFFF00 },
    { name: 'MAGENTA', value: 0xFF00FF },
    { name: 'ORANGE', value: 0xFF8800 },
    { name: 'WHITE', value: 0xFFFFFF }
]

Page({
    state: {
        saved: null,
        vibBtnWidget: null,
        wallBtnWidget: null,
        colorBtnWidget: null,
        colorPreviewWidget: null,
        colorIndex: 0,
        resetBtnWidget: null
    },

    onInit() {
        this.state.saved = loadData()
        // Find current color index
        const currentColor = this.state.saved.snakeColor || 0x00FF00
        const idx = SNAKE_COLORS.findIndex(c => c.value === currentColor)
        this.state.colorIndex = idx >= 0 ? idx : 0
    },

    build() {
        setStatusBarVisible(false)

        // Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x000000
        })

        // Title
        createWidget(widget.TEXT, {
            x: 0, y: py(10),
            w: DEVICE_WIDTH, h: py(8),
            text: 'SETTINGS',
            color: 0x00FF00,
            text_size: px(28),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        // Separator
        const lineW = px(60)
        createWidget(widget.FILL_RECT, {
            x: (DEVICE_WIDTH - lineW) / 2, y: py(18),
            w: lineW, h: 1,
            color: 0x00FF00, alpha: 80
        })

        // Settings layout
        const BTN_W = px(160)
        const BTN_H = py(10)
        const btnX = (DEVICE_WIDTH - BTN_W) / 2
        let curY = py(22)

        // --- Vibration ---
        createWidget(widget.TEXT, {
            x: 0, y: curY,
            w: DEVICE_WIDTH, h: py(5),
            text: 'VIBRATION',
            color: 0x666666,
            text_size: px(11),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })
        curY += py(5)
        const vibY = curY
        this.renderVibBtn(btnX, vibY, BTN_W, BTN_H)

        curY += BTN_H + py(4)

        // --- Wall Mode ---
        createWidget(widget.TEXT, {
            x: 0, y: curY,
            w: DEVICE_WIDTH, h: py(5),
            text: 'WALL MODE',
            color: 0x666666,
            text_size: px(11),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })
        curY += py(5)
        const wallY = curY
        this.renderWallBtn(btnX, wallY, BTN_W, BTN_H)

        curY += BTN_H + py(4)

        // --- Snake Color ---
        createWidget(widget.TEXT, {
            x: 0, y: curY,
            w: DEVICE_WIDTH, h: py(5),
            text: 'SNAKE COLOR',
            color: 0x666666,
            text_size: px(11),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })
        curY += py(5)
        const colorY = curY
        this.renderColorBtn(btnX, colorY, BTN_W, BTN_H)

        curY += BTN_H + py(6)

        // --- Reset Stats ---
        const resetW = px(140)
        const resetX = (DEVICE_WIDTH - resetW) / 2
        const resetY = curY
        this.state.resetBtnWidget = createWidget(widget.BUTTON, {
            x: resetX, y: resetY,
            w: resetW, h: BTN_H,
            text: 'RESET STATS',
            text_size: px(14),
            color: 0xFF4444,
            normal_color: 0x1a1a1a,
            press_color: 0x330000,
            radius: BTN_H / 2,
            click_func: () => this.resetStats(resetX, resetY, resetW, BTN_H)
        })
    },

    createToggleBtn(x, y, w, h, isOn, onClick) {
        return createWidget(widget.BUTTON, {
            x, y, w, h,
            text: isOn ? 'ON' : 'OFF',
            text_size: px(16),
            color: isOn ? 0x000000 : 0x888888,
            normal_color: isOn ? 0x00DD00 : 0x1a1a1a,
            press_color: isOn ? 0x00AA00 : 0x2a2a2a,
            radius: h / 2,
            click_func: onClick
        })
    },

    renderVibBtn(x, y, w, h) {
        if (this.state.vibBtnWidget) deleteWidget(this.state.vibBtnWidget)
        const isOn = this.state.saved.vibration !== false
        this.state.vibBtnWidget = this.createToggleBtn(x, y, w, h, isOn, () => {
            this.state.saved.vibration = !this.state.saved.vibration
            this.persist()
            this.renderVibBtn(x, y, w, h)
        })
    },

    createWallBtn(x, y, w, h) {
        const isWrap = (this.state.saved.wallMode || 'wrap') === 'wrap'
        return createWidget(widget.BUTTON, {
            x, y, w, h,
            text: isWrap ? 'WRAPAROUND' : 'SOLID WALLS',
            text_size: px(14),
            color: 0x00FF00,
            normal_color: 0x1a1a1a,
            press_color: 0x2a2a2a,
            radius: h / 2,
            click_func: () => {
                this.state.saved.wallMode = isWrap ? 'solid' : 'wrap'
                this.persist()
                this.renderWallBtn(x, y, w, h)
            }
        })
    },

    renderWallBtn(x, y, w, h) {
        if (this.state.wallBtnWidget) deleteWidget(this.state.wallBtnWidget)
        this.state.wallBtnWidget = this.createWallBtn(x, y, w, h)
    },

    renderColorBtn(x, y, w, h) {
        if (this.state.colorBtnWidget) deleteWidget(this.state.colorBtnWidget)
        if (this.state.colorPreviewWidget) deleteWidget(this.state.colorPreviewWidget)

        const color = SNAKE_COLORS[this.state.colorIndex]
        const previewSize = h - px(12)
        const previewX = x + px(8)
        const previewY = y + (h - previewSize) / 2

        // Color preview dot
        this.state.colorPreviewWidget = createWidget(widget.FILL_RECT, {
            x: previewX, y: previewY,
            w: previewSize, h: previewSize,
            color: color.value,
            radius: previewSize / 2
        })

        // Button
        this.state.colorBtnWidget = createWidget(widget.BUTTON, {
            x, y, w, h,
            text: color.name,
            text_size: px(14),
            color: color.value,
            normal_color: 0x1a1a1a,
            press_color: 0x2a2a2a,
            radius: h / 2,
            click_func: () => {
                this.state.colorIndex = (this.state.colorIndex + 1) % SNAKE_COLORS.length
                this.state.saved.snakeColor = SNAKE_COLORS[this.state.colorIndex].value
                this.persist()
                this.renderColorBtn(x, y, w, h)
            }
        })
    },

    resetStats(x, y, w, h) {
        // Reset all stats but keep settings
        this.state.saved.highScore = 0
        this.state.saved.gamesPlayed = 0
        this.state.saved.totalFoodEaten = 0
        this.state.saved.longestSnake = 0
        this.state.saved.bestStreak = 0
        this.persist()

        // Update button to show confirmation
        if (this.state.resetBtnWidget) deleteWidget(this.state.resetBtnWidget)
        this.state.resetBtnWidget = createWidget(widget.BUTTON, {
            x, y, w, h,
            text: 'DONE!',
            text_size: px(14),
            color: 0x00FF00,
            normal_color: 0x003300,
            press_color: 0x003300,
            radius: h / 2,
            click_func: () => {}
        })
    },

    persist() {
        saveData(this.state.saved)
    }
})
