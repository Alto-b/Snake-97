const fs = require('fs');

const sourcePath = '../ShuttleStat/app.json';
const destPath = './app.json';

try {
    const sourceData = fs.readFileSync(sourcePath, 'utf8');
    const appConfig = JSON.parse(sourceData);

    // Update App Metadata
    appConfig.app.appId = 50012345;
    appConfig.app.appName = "Snake'97";
    appConfig.app.vender = "Antigravity";
    appConfig.app.description = "Classic Snake game";
    appConfig.app.icon = "assets/icon.png";

    // Update Runtime (fix missing compatible/target)
    appConfig.runtime = {
        "apiVersion": {
            "compatible": "3.0.0",
            "target": "3.0.0",
            "minVersion": "3.0.0"
        }
    };

    // Update Targets
    const snakePages = [
        "page/index",
        "page/home",
        "page/game",
        "page/settings",
        "page/highscore"
    ];

    for (const key in appConfig.targets) {
        const target = appConfig.targets[key];

        // Update pages
        if (target.module && target.module.page) {
            target.module.page.pages = snakePages;
        }

        // Remove unused modules
        if (target.module) {
            delete target.module['app-side'];
            delete target.module['setting'];
        }
    }

    fs.writeFileSync(destPath, JSON.stringify(appConfig, null, 2));
    console.log('Successfully updated app.json with all targets.');

} catch (err) {
    console.error('Error:', err);
}
