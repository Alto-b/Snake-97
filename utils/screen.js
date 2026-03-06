import { getDeviceInfo } from '@zos/device'

const { width, height, screenShape } = getDeviceInfo()

export const DEVICE_WIDTH = width
export const DEVICE_HEIGHT = height
export const IS_ROUND = screenShape === 1 // 0: square, 1: round (checking docs, typically 1 is round)

// Helper to center widgets
export function getCenter() {
    return {
        x: DEVICE_WIDTH / 2,
        y: DEVICE_HEIGHT / 2
    }
}

// Convert percentage to pixels for responsive design
export function px(percentage) {
    return Math.floor((DEVICE_WIDTH * percentage) / 100)
}

export function py(percentage) {
    return Math.floor((DEVICE_HEIGHT * percentage) / 100)
}
