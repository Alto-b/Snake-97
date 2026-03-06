const fs = require('fs');
const path = require('path');

const appJsonPath = './app.json';
const iconPath = './icon.png';
const assetsDir = './assets';

try {
    if (!fs.existsSync(iconPath)) {
        console.error('Error: icon.png not found in root.');
        process.exit(1);
    }

    const appConfig = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
    const targets = Object.keys(appConfig.targets);

    if (!fs.existsSync(assetsDir)) {
        fs.mkdirSync(assetsDir);
    }

    targets.forEach(target => {
        const targetDir = path.join(assetsDir, target);
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }
        fs.copyFileSync(iconPath, path.join(targetDir, 'icon.png'));
        if (fs.existsSync('./assets/logo.png')) {
            fs.copyFileSync('./assets/logo.png', path.join(targetDir, 'logo.png'));
        }
        console.log(`Copied icon and logo to ${targetDir}`);
    });

    console.log('Asset setup complete.');

} catch (err) {
    console.error('Error:', err);
}
