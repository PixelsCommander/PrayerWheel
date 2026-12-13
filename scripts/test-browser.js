const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const server = require('../server');

async function check() {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const baseURL = 'http://127.0.0.1:' + server.address().port;
    const browser = await chromium.launch({channel: 'chrome', args: ['--enable-unsafe-swiftshader']});
    const errors = [];
    async function open(path, options) {
        const page = await browser.newPage({baseURL, ...options});
        page.on('pageerror', e => errors.push(e.message));
        page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
        page.on('console', m => { if (m.type() === 'error') console.error(m.text().slice(0,200)); });
        await page.goto(path);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
        return page;
    }
    try {
        assert.equal((await fetch(baseURL + '/unknown/')).status, 404);
        assert.equal((await fetch(baseURL + '/es/index.html')).url, baseURL + '/es/');
        assert.equal((await fetch(baseURL + '/?hint=test')).headers.get('x-robots-tag'), 'noindex');
        const page = await open('/');
        await page.waitForSelector('.CustomizeButton', {timeout: 60000});
        assert.equal(await page.locator('#Loader').count(), 0);
        if (process.env.WHEEL_SCREENSHOTS) await page.screenshot({path:'/tmp/kw-desktop.png'});
        const button = await page.locator('.guide-link').boundingBox();
        assert(button.x + button.width < 430, 'Keep guide link clear of the wheel at 1280px');
        const box = await page.locator('canvas').boundingBox();
        for (let i = 0; i < 9; i++) {
            await page.mouse.move(box.width * .6, box.height / 2);
            await page.mouse.down();
            await page.mouse.move(box.width * .4, box.height / 2, {steps: 3});
            await page.mouse.up();
            await page.waitForTimeout(650);
            if (await page.isVisible('.DialogContent:not(.Invisible)')) break;
        }
        await page.waitForSelector('.DialogContent:not(.Invisible)', {timeout: 10000});
        await page.locator('canvas').press('Enter');
        assert.equal(await page.evaluate(() => scrollY), 0);
        await page.click('.CustomizeButton');
        await page.fill('#hint', 'Peace 🙏');
        await page.getByText('QR code', {exact:true}).click();
        await page.waitForSelector('.ShareCode');
        const download = page.waitForEvent('download');
        await page.getByText('Download card', {exact:true}).click();
        assert.equal((await download).suggestedFilename(), 'karma-wheel.png');
        await page.evaluate(() => {
            navigator.clipboard.writeText = async url => { window.shared = url; };
        });
        await page.click('.ShareButton');
        assert.equal(new URL(await page.evaluate(() => window.shared)).searchParams.get('hint'), 'Peace 🙏');
        await page.getByText(/Link copied|Copy this link/).waitFor();
        await page.click('.PreviewButton');
        await page.getByText('Peace 🙏', {exact:true}).waitFor();
        await page.click('.guide-link');
        await page.locator('summary').first().click();
        assert(await page.locator('details').first().evaluate(el => el.open));
        await page.locator('.return-link').first().click();
        await page.close();

        const mobile = {viewport: {width: 360, height: 740}, hasTouch: true, isMobile: true};
        const phone = await open('/es/', mobile);
        await phone.waitForSelector('.CustomizeButton');
        if (process.env.WHEEL_SCREENSHOTS) await phone.screenshot({path:'/tmp/kw-mobile.png'});
        const client = await phone.context().newCDPSession(phone);
        for (let i = 0; i < 9; i++) {
            for (const [type,x] of [['touchStart',260],['touchMove',190],['touchMove',110],['touchEnd']]) {
                await client.send('Input.dispatchTouchEvent', {type, touchPoints: x ? [{x,y:370}] : []});
            }
            await phone.waitForTimeout(650);
            if (await phone.isVisible('.DialogContent:not(.Invisible)')) break;
        }
        await phone.waitForSelector('.DialogContent:not(.Invisible)', {timeout: 10000});
        await phone.tap('.CustomizeButton');
        assert.equal(await phone.textContent('dialog h2'), 'Personaliza tu molino');
        await phone.tap('.CloseButton');
        await phone.setViewportSize({width:740, height:360});
        assert.equal((await phone.locator('canvas').boundingBox()).width,740);
        await phone.close();
        const fallback = await browser.newPage({baseURL});
        await fallback.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
        await fallback.goto('/');
        await fallback.waitForSelector('#Loader.failed .error');
        await fallback.click('.guide-link');
        assert(await fallback.isVisible('#guide h1'));
        await fallback.close();
        const reader = await open('/', {...mobile, javaScriptEnabled:false});
        assert(!await reader.isVisible('#wheel'));
        await reader.click('a[href="/tibetan-prayer-wheel/"]');
        assert(await reader.isVisible('article img'));
        for (const path of require('fs').readdirSync('build', {withFileTypes:true})) {
            if (!path.isDirectory() || !require('fs').existsSync('build/' + path.name + '/index.html')) continue;
            await reader.goto('/' + path.name + '/');
            assert(await reader.isVisible('h1'), path.name);
            assert(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path.name);
        }
        assert.deepEqual(errors, []);
        console.log('Desktop drag, mobile swipe, sharing, navigation and no-JS checks passed');
    } finally {
        await browser.close();
    }
}

check().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
