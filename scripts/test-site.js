const assert = require('node:assert/strict');
const fs = require('fs');
const {JSDOM} = require('jsdom');
const locales = require('../content/locales');
const guides = require('../content/guides');
const origin = 'https://karmawheel.org';
const read = path => fs.readFileSync('build' + path, 'utf8');
const xml = new JSDOM(read('/sitemap.xml'), {contentType: 'text/xml'}).window.document;
const paths = [...xml.querySelectorAll('url > loc')].map(loc => loc.textContent);
const expected = ['', 'share', ...Object.keys(guides), ...Object.keys(locales).filter(k => k !== 'en')]
    .map(slug => origin + '/' + (slug ? slug + '/' : ''));
assert.deepEqual(paths.sort(), expected.sort());
const imageLocations = xml.getElementsByTagNameNS('http://www.google.com/schemas/sitemap-image/1.1', 'loc');
assert.equal(imageLocations.length, paths.length);
for (const node of Array.from(imageLocations)) {
    const url = new URL(node.textContent);
    assert.equal(url.origin, origin);
    assert(fs.existsSync('build' + url.pathname), url.href);
}
assert(read('/robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
const titles = new Set(), descriptions = new Set(), linked = new Set();
const documents = new Map(paths.map(url => [url, new JSDOM(read(new URL(url).pathname + 'index.html'), {url}).window.document]));
for (const [url, doc] of documents) {
    const find = sel => doc.querySelector(sel);
    const lang = doc.documentElement.lang;
    const desc = find('meta[name=description]').content;
    assert(doc.title && desc && !titles.has(doc.title) && !descriptions.has(desc), url);
    titles.add(doc.title);
    descriptions.add(desc);
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(find('link[rel=canonical]').href, url);
    assert.equal(find('[property="og:url"]').content, url);
    assert.equal(find('[property="og:title"]').content, doc.title);
    assert.equal(find('[property="og:description"]').content, desc);
    for (const field of ['title', 'description', 'image', 'image:alt']) {
        assert.equal(find('[name="twitter:' + field + '"]').content, find('[property="og:' + field + '"]').content);
    }
    assert(!find('meta[name=robots]').content.includes('noindex'));
    const graph = JSON.parse(find('script[type="application/ld+json"]').textContent)['@graph'];
    assert.equal(graph[0].url, url);
    assert.equal(graph[0].inLanguage, lang);
    if (find('#wheel')) {
        assert(find('script[src^="/static/"]'));
        assert.equal(find('h1').textContent, locales[lang].title);
        assert.equal(doc.querySelectorAll('details').length, lang === 'en' ? 7 : locales[lang].faq.length);
        const labels = JSON.parse(find('#root').dataset.labels || 'null') || locales.en;
        for (const key of Object.keys(locales.en)) assert(labels[key], lang + ' ' + key);
        for (const code of [...Object.keys(locales), 'x-default']) {
            const path = ['en','x-default'].includes(code) ? '/' : '/' + code + '/';
            assert.equal(find('link[hreflang="' + code + '"]').href, origin + path);
        }
    } else {
        assert(!find('script[src^="/static/"],link[rel=preload]'));
        assert.equal(graph[0].headline, find('h1').textContent);
        assert(find('img[alt][width][height]'));
    }
    for (const el of doc.querySelectorAll('a[href],link[href],[src],meta[property="og:image"]')) {
        const target = new URL(el.href || el.src || el.content, url);
        if (target.origin !== origin) continue;
        const dest = origin + target.pathname;
        if (target.pathname.endsWith('/')) {
            assert(documents.has(dest), dest);
            if (target.hash) assert(documents.get(dest).getElementById(target.hash.slice(1)), target.href);
            if (el.tagName === 'A' && dest !== url) linked.add(dest);
        } else assert(fs.existsSync('build' + target.pathname), target.href);
    }
}
assert.deepEqual([...linked].sort(), paths);
const model = JSON.parse(read('/assets/prayer-wheel/prayerdrum.gltf'));
for (const asset of [...model.images, ...model.buffers]) assert(fs.existsSync('build/assets/prayer-wheel/' + asset.uri));
console.log('Verified metadata, links, sitemap and assets for', paths.length, 'pages');
