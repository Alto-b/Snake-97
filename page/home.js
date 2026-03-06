import { push } from '@zos/router'
import { createWidget, widget, align, text_style, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px, py } from '../utils/screen'

Page({
    build() {
        setStatusBarVisible(false)
        // 1. Background Image (App Icon)
        createWidget(widget.IMG, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            src: 'bg.png', // Low-res file for blur effect
            // mode: widget.IMG_MODE_CENTER // Removed to force stretch
        })

        // 2. Dark Overlay (Darker for contrast)
        createWidget(widget.FILL_RECT, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            color: 0x000000,
            alpha: 200 // Very dark overlay
        })

        // 3. Title "SNAKE '97"
        createWidget(widget.TEXT, {
            x: 0,
            y: py(12),
            w: DEVICE_WIDTH,
            h: py(15),
            text: "SNAKE '97",
            color: 0x00FF00, // Retro Green
            text_size: px(36),
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
            text_style: text_style.BOLD
        })

        // Layout Constants
        const PLAY_BTN_W = px(180) // Wider pill
        const PLAY_BTN_H = px(70)
        const SEC_BTN_W = px(160)
        const SEC_BTN_H = px(50)
        const SPACING = py(4)

        // Center X
        const centerPlayX = (DEVICE_WIDTH - PLAY_BTN_W) / 2
        const centerSecX = (DEVICE_WIDTH - SEC_BTN_W) / 2

        // Start Y (Below Title)
        let curY = py(32)

        // 4. PLAY Button (Primary)
        createWidget(widget.BUTTON, {
            x: centerPlayX,
            y: curY,
            w: PLAY_BTN_W,
            h: PLAY_BTN_H,
            text: '▶ PLAY',
            text_size: px(28),
            color: 0xffffff,
            normal_color: 0x008800, // Green
            press_color: 0x005500,
            radius: px(35), // Fully rounded pill
            click_func: () => {
                push({ url: 'page/game' })
            }
        })

        curY += PLAY_BTN_H + py(5)

        // 5. High Score Button (Secondary)
        createWidget(widget.BUTTON, {
            x: centerSecX,
            y: curY,
            w: SEC_BTN_W,
            h: SEC_BTN_H,
            text: '🏆 SCORES',
            text_size: px(20),
            color: 0xcccccc,
            normal_color: 0x333333, // Dark Grey
            press_color: 0x555555,
            radius: px(20),
            click_func: () => {
                push({ url: 'page/highscore' })
            }
        })

        curY += SEC_BTN_H + SPACING

        // 6. Settings Button (Secondary)
        createWidget(widget.BUTTON, {
            x: centerSecX,
            y: curY,
            w: SEC_BTN_W,
            h: SEC_BTN_H,
            text: '⚙ SETTINGS',
            text_size: px(20),
            color: 0xcccccc,
            normal_color: 0x333333, // Dark Grey
            press_color: 0x555555,
            radius: px(20),
            click_func: () => {
                push({ url: 'page/settings' })
            }
        })
    }
})
