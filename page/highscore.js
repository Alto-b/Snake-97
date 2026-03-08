import { createWidget, widget, align, text_style, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px, py } from '../utils/screen'
import { loadData } from '../utils/storage'

Page({
    build() {
        setStatusBarVisible(false)
        const data = loadData()

        // Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x000000
        })

        // Title
        createWidget(widget.TEXT, {
            x: 0, y: py(12),
            w: DEVICE_WIDTH, h: py(8),
            text: 'STATS',
            color: 0x00FF00,
            text_size: px(28),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        // Separator under title
        const lineW = px(60)
        createWidget(widget.FILL_RECT, {
            x: (DEVICE_WIDTH - lineW) / 2, y: py(20),
            w: lineW, h: 1,
            color: 0x00FF00, alpha: 80
        })

        // High score label
        createWidget(widget.TEXT, {
            x: 0, y: py(23),
            w: DEVICE_WIDTH, h: py(5),
            text: 'HIGH SCORE',
            color: 0x888888,
            text_size: px(12),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })

        // High score value (featured)
        createWidget(widget.TEXT, {
            x: 0, y: py(27),
            w: DEVICE_WIDTH, h: py(12),
            text: '' + (data.highScore || 0),
            color: 0x00FF00,
            text_size: px(38),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        // Separator before stats
        createWidget(widget.FILL_RECT, {
            x: (DEVICE_WIDTH - lineW) / 2, y: py(40),
            w: lineW, h: 1,
            color: 0x333333
        })

        // Stats - single column, centered, scrollable
        const stats = [
            { label: 'GAMES PLAYED', value: data.gamesPlayed || 0 },
            { label: 'FOOD EATEN', value: data.totalFoodEaten || 0 },
            { label: 'LONGEST SNAKE', value: data.longestSnake || 0 },
            { label: 'BEST STREAK', value: data.bestStreak || 0 }
        ]

        const labelH = py(5)
        const valueH = py(10)
        const rowGap = py(4)
        let curY = py(44)

        stats.forEach((stat) => {
            // Label
            createWidget(widget.TEXT, {
                x: 0, y: curY,
                w: DEVICE_WIDTH, h: labelH,
                text: stat.label,
                color: 0x666666,
                text_size: px(11),
                align_h: align.CENTER_H,
                align_v: align.CENTER_V
            })
            // Value
            createWidget(widget.TEXT, {
                x: 0, y: curY + labelH,
                w: DEVICE_WIDTH, h: valueH,
                text: '' + stat.value,
                color: 0x00CC00,
                text_size: px(24),
                align_h: align.CENTER_H,
                align_v: align.CENTER_V,
                text_style: text_style.BOLD
            })
            curY += labelH + valueH + rowGap
        })
    }
})
