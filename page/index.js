import { replace } from '@zos/router'
import { createWidget, widget, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT, getCenter } from '../utils/screen'

Page({
    build() {
        setStatusBarVisible(false)
        const { x, y } = getCenter()

        // Background (Black)
        createWidget(widget.FILL_RECT, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            color: 0x000000
        })

        // Splash Text/Logo
        createWidget(widget.TEXT, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            text_size: 40,
            color: 0x00FF00, // Retro green
            align_h: widget.ALIGN_H_CENTER,
            align_v: widget.ALIGN_V_CENTER,
            text: "SNAKE '97"
        })

        // Redirect to Home after 1.5s
        setTimeout(() => {
            replace({
                url: 'page/home'
            })
        }, 1500)
    }
})
