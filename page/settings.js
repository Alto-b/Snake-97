import { back } from '@zos/router'
import { createWidget, widget, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, px, py } from '../utils/screen'
import { saveData, loadData } from '../utils/storage'

Page({
    state: {
        vibration: true,
        highScore: 0,
        btnWidget: null
    },

    onInit() {
        const data = loadData()
        this.state.vibration = data.vibration !== false
        this.state.highScore = data.highScore || 0
    },

    build() {
        setStatusBarVisible(false)
        // Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x111111
        })

        // Title
        createWidget(widget.TEXT, {
            x: 0,
            y: py(20),
            w: DEVICE_WIDTH,
            h: 40,
            text: 'SETTINGS',
            color: 0xFFFFFF,
            text_size: 28,
            align_h: widget.ALIGN_H_CENTER
        })

        // Vibration Toggle Button
        this.renderButton()
    },

    renderButton() {
        const { vibration } = this.state
        const text = `Vibration: ${vibration ? 'ON' : 'OFF'}`
        const color = vibration ? 0x00AA00 : 0xAA0000

        if (this.state.btnWidget) {
            deleteWidget(this.state.btnWidget)
        }

        this.state.btnWidget = createWidget(widget.BUTTON, {
            x: (DEVICE_WIDTH - px(70)) / 2,
            y: DEVICE_HEIGHT / 2 - 30,
            w: px(70),
            h: 60,
            radius: 12,
            normal_color: 0x333333,
            press_color: 0x555555,
            text: text,
            color: color,
            text_size: 20,
            click_func: () => {
                this.toggleVibration()
            }
        })
    },

    toggleVibration() {
        this.state.vibration = !this.state.vibration
        saveData({
            highScore: this.state.highScore,
            vibration: this.state.vibration
        })
        this.renderButton()
    }
})
