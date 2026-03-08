import * as fs from '@zos/fs'

const FILE_NAME = 'snake_data.json'

export function saveData(data) {
    try {
        const str = JSON.stringify(data)
        const buffer = new ArrayBuffer(str.length * 2) // Approximate/Safe buffer size for utf16 or simply use utf8 methods if available. 
        // Simplified: ZeppOS FS typically writes strings or buffers. 
        // Using simple writeFileSync with string if supported, else buffer.
        // Standard ZeppOS JS API supports writing text directly in recent versions, checking docs...
        // Let's use the standard `writeFileSync` with generic object if possible or string.
        fs.writeFileSync({
            path: FILE_NAME,
            data: str
        })
    } catch (e) {
        console.log('Save Error', e)
    }
}

export function loadData() {
    try {
        const data = fs.readFileSync({
            path: FILE_NAME,
            options: {
                encoding: 'utf8'
            }
        })
        if (data) {
            return JSON.parse(data)
        }
    } catch (e) {
        console.log('Load Error', e)
    }
    return {
        highScore: 0,
        vibration: true,
        wallMode: 'wrap',
        snakeColor: 0x00FF00,
        gamesPlayed: 0,
        totalFoodEaten: 0,
        longestSnake: 0,
        bestStreak: 0
    }
}
