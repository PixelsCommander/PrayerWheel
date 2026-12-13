// Run against the local wheel. Capture only the Babylon canvas, without user messages.
const {chromium} = require('playwright-core');
const fs = require('fs');

(async () => {
    const browser = await chromium.launch({channel: 'chrome', args: ['--enable-unsafe-swiftshader']});
    try {
        const page = await browser.newPage({viewport: {width: 1440, height: 1080}});
        page.on('pageerror', console.error);
        await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ?
            route.continue() : route.abort());
        await page.goto(process.argv[2] || 'http://127.0.0.1:3187/');
        await page.waitForSelector('.CustomizeButton', {timeout: 60000});
        await page.addStyleTag({content: '#wheel :is(button,.DialogOverlay,a),.guide-link {display:none!important}'});
        const frame = await page.screenshot();
        const outputs = await page.evaluate(async data => {
            const img = new Image();
            img.src = 'data:image/png;base64,' + data;
            await img.decode();
            const images = {};
            function render(name, width, height, paint) {
                const c = document.createElement('canvas');
                c.width = width;
                c.height = height;
                paint(c.getContext('2d'));
                images[name] = c.toDataURL(name.endsWith('png') ? 'image/png' : 'image/webp', 0.88).split(',')[1];
            }
            render('tibetan-buddhist-prayer-wheel.webp', 1200, 900, ctx => ctx.drawImage(img, 0, 0, 1200, 900));
            render('preview.webp', 640, 480, ctx => ctx.drawImage(img, 0, 0, 640, 480));
            render('golden-prayer-wheel-detail.webp', 720, 480, ctx => ctx.drawImage(img, 360, 115, 720, 480, 0, 0, 720, 480));
            render('om-mani-padme-hum-prayer-wheel.webp', 720, 480, ctx => ctx.drawImage(img, 360, 360, 720, 480, 0, 0, 720, 480));
            render('karma-wheel.png', 1200, 630, ctx => {
                ctx.fillStyle = '#211b17';
                ctx.fillRect(0, 0, 1200, 630);
                ctx.drawImage(img, 180, 0, 1080, 1080, 570, 0, 630, 630);
                const shade = ctx.createLinearGradient(570,0,800,0);
                shade.addColorStop(0,'#211b17');
                shade.addColorStop(1,'#211b1700');
                ctx.fillStyle = shade;
                ctx.fillRect(570,0,230,630);
                ctx.fillStyle = '#edca88';
                ctx.font = '26px sans-serif';
                ctx.fillText('K A R M A   W H E E L', 65, 155);
                ctx.font = '74px Georgia';
                ctx.fillStyle = '#fff5e0';
                ctx.fillText('Online Tibetan', 62, 288);
                ctx.fillText('prayer wheel', 62, 372);
                ctx.fillStyle = '#edca88';
                ctx.font = '28px sans-serif';
                ctx.fillText('karmawheel.org', 65, 497);
            });
            const emblem = new Image();
            emblem.src = '/assets/loading-wheel.png';
            await emblem.decode();
            for (const size of [32, 48, 96, 180, 192, 512]) {
                render('icon-' + size + '.png', size, size, ctx => {
                    ctx.fillStyle = '#fff5df';
                    ctx.fillRect(0,0,size,size);
                    ctx.drawImage(emblem,size*.06,size*.07,size*.88,size*.86);
                });
            }
            return images;
        }, frame.toString('base64'));
        for (const [file, bytes] of Object.entries(outputs)) fs.writeFileSync('public/images/' + file, Buffer.from(bytes, 'base64'));
    } finally { await browser.close(); }
})().catch(err => {console.error(err); process.exitCode = 1;});
