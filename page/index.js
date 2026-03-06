import { replace } from '@zos/router'
import { createWidget, widget, setStatusBarVisible } from '@zos/ui'
import { DEVICE_WIDTH, DEVICE_HEIGHT } from '../utils/screen'

Page({
    build() {
        setStatusBarVisible(false)

        // Background (Black)
        createWidget(widget.FILL_RECT, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            color: 0x000000
        })

        // Splash Logo (centered on screen)
        createWidget(widget.IMG, {
            x: 0,
            y: 0,
            w: DEVICE_WIDTH,
            h: DEVICE_HEIGHT,
            src: 'icon.png',
            auto_scale: 1,
            auto_scale_obj_fit: 2 // contain: scale to fit, preserve aspect ratio, center
        })

        // Redirect to Home after 1.5s
        setTimeout(() => {
            replace({
                url: 'page/home'
            })
        }, 1500)
    }
})
