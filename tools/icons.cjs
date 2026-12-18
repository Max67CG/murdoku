const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const svg = fs.readFileSync(path.join(__dirname, '../icons/icon.svg'), 'utf8');
  for (const [s, name] of [[192, 'icon-192.png'], [512, 'icon-512.png'], [180, 'apple-touch-icon.png']]) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<html><body style="margin:0">${svg.replace('width="1024" height="1024"', `width="${s}" height="${s}"`)}</body></html>`);
    await p.screenshot({ path: path.join(__dirname, '../icons/' + name) });
  }
  await b.close();
})();
