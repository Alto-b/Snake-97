import { back } from '@zos/router'
import { createWidget, widget, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, py, getCenter } from '../utils/screen'
import { loadData } from '../utils/storage'

Page({
    build() {
        setStatusBarVisible(false)
        const data = loadData()
        const score = data.highScore || 0

        // Background
        createWidget(widget.FILL_RECT, {
            x: 0, y: 0, w: DEVICE_WIDTH, h: DEVICE_HEIGHT,
            color: 0x111111
        })

        // Trophy Icon (Text placeholder)
        createWidget(widget.TEXT, {
            x: 0,
            y: py(25),
            w: DEVICE_WIDTH,
            h: 50,
            text: '🏆',
            text_size: 50,
            align_h: widget.ALIGN_H_CENTER
        })

        // Label
        createWidget(widget.TEXT, {
            x: 0,
            y: py(45),
            w: DEVICE_WIDTH,
            h: 40,
            text: 'HIGH SCORE',
            color: 0xAAAAAA,
            text_size: 24,
            align_h: widget.ALIGN_H_CENTER
        })

        // Value
        createWidget(widget.TEXT, {
            x: 0,
            y: py(55),
            w: DEVICE_WIDTH,
            h: 60,
            text: `${score}`,
            color: 0x00FF00,
            text_size: 48,
            align_h: widget.ALIGN_H_CENTER,
            text_style: widget.TEXT_STYLE_BOLD
        })
    }
})
