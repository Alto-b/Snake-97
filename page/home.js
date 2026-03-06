import { push } from '@zos/router'
import { createWidget, widget, align, text_style, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px, py } from '../utils/screen'
import { loadData } from '../utils/storage'

Page({
    build() {
        setStatusBarVisible(false)
        const saved = loadData()
        const highScore = saved.highScore || 0

        // Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x000000
        })

        // Decorative snake border (top-left corner accent)
        const dotSize = 6
        const dotGap = 10
        const dotColor = 0x004400
        for (let i = 0; i < 8; i++) {
            createWidget(widget.FILL_RECT, {
                x: px(8) + i * dotGap, y: py(8),
                w: dotSize, h: dotSize,
                color: dotColor, radius: 1
            })
        }
        for (let i = 1; i < 5; i++) {
            createWidget(widget.FILL_RECT, {
                x: px(8), y: py(8) + i * dotGap,
                w: dotSize, h: dotSize,
                color: dotColor, radius: 1
            })
        }
        // Bottom-right corner accent (mirror)
        for (let i = 0; i < 8; i++) {
            createWidget(widget.FILL_RECT, {
                x: DEVICE_WIDTH - px(8) - dotSize - i * dotGap, y: DEVICE_HEIGHT - py(8) - dotSize,
                w: dotSize, h: dotSize,
                color: dotColor, radius: 1
            })
        }
        for (let i = 1; i < 5; i++) {
            createWidget(widget.FILL_RECT, {
                x: DEVICE_WIDTH - px(8) - dotSize, y: DEVICE_HEIGHT - py(8) - dotSize - i * dotGap,
                w: dotSize, h: dotSize,
                color: dotColor, radius: 1
            })
        }

        // Title
        createWidget(widget.TEXT, {
            x: 0, y: py(14),
            w: DEVICE_WIDTH, h: py(10),
            text: "SNAKE",
            color: 0x00FF00,
            text_size: px(42),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        // Subtitle
        createWidget(widget.TEXT, {
            x: 0, y: py(23),
            w: DEVICE_WIDTH, h: py(6),
            text: "'97",
            color: 0x00AA00,
            text_size: px(22),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V
        })

        // High score display
        if (highScore > 0) {
            createWidget(widget.TEXT, {
                x: 0, y: py(30),
                w: DEVICE_WIDTH, h: py(5),
                text: 'BEST: ' + highScore,
                color: 0x666666,
                text_size: px(14),
                align_h: align.CENTER_H,
                align_v: align.CENTER_V
            })
        }

        // Separator line
        const lineW = px(100)
        createWidget(widget.FILL_RECT, {
            x: (DEVICE_WIDTH - lineW) / 2, y: py(36),
            w: lineW, h: 1,
            color: 0x00FF00, alpha: 80
        })

        // Button layout
        const BTN_W = px(160)
        const BTN_H = py(11)
        const btnX = (DEVICE_WIDTH - BTN_W) / 2
        let curY = py(40)

        // PLAY button
        createWidget(widget.BUTTON, {
            x: btnX, y: curY,
            w: BTN_W, h: BTN_H,
            text: 'PLAY',
            text_size: px(24),
            color: 0x000000,
            normal_color: 0x00DD00,
            press_color: 0x00AA00,
            radius: BTN_H / 2,
            click_func: () => push({ url: 'page/game' })
        })

        curY += BTN_H + py(4)

        // SCORES button
        createWidget(widget.BUTTON, {
            x: btnX, y: curY,
            w: BTN_W, h: BTN_H,
            text: 'SCORES',
            text_size: px(18),
            color: 0x00FF00,
            normal_color: 0x1a1a1a,
            press_color: 0x2a2a2a,
            radius: BTN_H / 2,
            click_func: () => push({ url: 'page/highscore' })
        })

        curY += BTN_H + py(4)

        // SETTINGS button
        createWidget(widget.BUTTON, {
            x: btnX, y: curY,
            w: BTN_W, h: BTN_H,
            text: 'SETTINGS',
            text_size: px(18),
            color: 0x00FF00,
            normal_color: 0x1a1a1a,
            press_color: 0x2a2a2a,
            radius: BTN_H / 2,
            click_func: () => push({ url: 'page/settings' })
        })
    }
})
