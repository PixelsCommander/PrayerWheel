const {JSDOM} = require('jsdom');
const locales = require('../content/locales');
const guides = require('../content/guides');

const origin = 'https://karmawheel.org';
const home = lang => lang === 'en' ? '/' : '/' + lang + '/';
const languages = Object.keys(locales);
const images = {
    'golden-prayer-wheel-detail': [720, 480, 'Raised golden ornaments on the prayer wheel'],
    'tibetan-buddhist-prayer-wheel': [1200, 900, 'The rotating drum of the 3D Tibetan prayer wheel'],
    'om-mani-padme-hum-prayer-wheel': [720, 480, 'Detail of the script around the prayer wheel drum']
};

function readingList(current) {
    return '<nav><h2>Prayer wheel guides</h2><ul>' + Object.entries(guides)
        .filter(([slug]) => slug !== current)
        .map(([slug, guide]) => `<li><a href="/${slug}/">${guide.title}</a></li>`).join('') + '</ul></nav>';
}

function page(template, path, lang, article) {
    const dom = new JSDOM(template);
    const doc = dom.window.document;
    const find = selector => doc.querySelector(selector);
    const url = origin + path;
    const locale = locales[lang];
    const info = article || locale;
    const guide = find('#guide');
    doc.documentElement.lang = lang;
    const description = info.description || find('meta[name=description]').content;
    if (article || lang !== 'en') doc.title = info.title + ' | Karma Wheel';
    find('meta[name=description]').content = description;
    find('link[rel=canonical]').href = url;
    find('[property="og:url"]').content = url;
    find('[property="og:title"]').content = doc.title;
    find('[property="og:description"]').content = description;
    doc.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="max-image-preview:large">');
    const schema = find('script[type="application/ld+json"]');
    const app = JSON.parse(schema.textContent);
    delete app['@context'];
    const graph = [{...app, url, description, inLanguage: lang,
        image: origin + '/images/tibetan-buddhist-prayer-wheel.webp'}];

    if (article) {
        // Reading pages need neither the 3D engine nor its preloads and styles.
        find('#wheel').remove();
        doc.querySelectorAll('noscript, link[rel=preload], link[href*="/static/"], link[href="/assets/loader.css"], script:not([data-gtm]):not([type="application/ld+json"]):not([src="/assets/metrics.js"])')
            .forEach(el => el.remove());
        const slug = path.split('/')[1];
        const src = '/images/' + article.image + '.webp';
        const [width, height, alt] = images[article.image];
        guide.innerHTML = `<header><a href="/">← Spin Karma Wheel</a>
            <h1>${article.title}</h1><p class="lead">${article.intro}</p></header>
            <img src="${src}" width="${width}" height="${height}" alt="${alt}">
            ${article.sections.map(([title, body]) => `<section><h2>${title}</h2><p>${body}</p></section>`).join('')}
            <a href="/">Spin the online prayer wheel →</a>${readingList(slug)}
            <footer><a href="/#faq">Prayer wheel FAQ</a> · <a href="/share/">Share Karma Wheel</a></footer>`;
        find('[property="og:type"]').content = 'article';
        for (const [suffix, value] of Object.entries({'': origin + src, ':width': width, ':height': height, ':alt': alt})) {
            find(`[property="og:image${suffix}"]`).content = value;
        }
        graph[0] = {'@type': 'Article', headline: article.title, description, url, inLanguage: lang,
            image: origin + src, mainEntityOfPage: url};
        graph.push({'@type': 'BreadcrumbList', itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Karma Wheel', item: origin + '/'},
            {'@type': 'ListItem', position: 2, name: article.title, item: url}
        ]});
    } else {
        for (const code of [...languages, 'x-default']) {
            const href = origin + home(code === 'x-default' ? 'en' : code);
            doc.head.insertAdjacentHTML('beforeend', `<link rel="alternate" hreflang="${code}" href="${href}">`);
        }
        if (lang === 'en') {
            find('#faq').insertAdjacentHTML('beforebegin', readingList());
            graph.push({'@type': 'WebSite', name: 'Karma Wheel', url});
        } else {
            const {faq, description, ...labels} = locale;
            find('#root').dataset.labels = JSON.stringify(labels);
            find('#wheel').setAttribute('aria-label', locale.title);
            find('.guide-link').firstChild.textContent = locale.guide + ' ';
            find('.loading').textContent = locale.loading;
            find('.error').textContent = locale.failed;
            guide.innerHTML = `<header><a class="return-link" href="#wheel">↑ ${locale.back}</a>
                <h1>${locale.title}</h1><p class="lead">${description}</p><p>${locale.spin}</p>
                <noscript>${locale.failed} JavaScript + WebGL</noscript></header>
                <section id="faq"><h2>${locale.guide}</h2>
                ${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
                <footer><a class="return-link" href="#wheel">↑ ${locale.back}</a></footer>`;
        }
        find('#guide header').insertAdjacentHTML('beforeend', '<nav class="languages">' + languages.map(code =>
            `<a lang="${code}" hreflang="${code}" href="${home(code)}"${code === lang ? ' aria-current="page"' : ''}>${locales[code].name}</a>`
        ).join(' ') + '</nav>');
    }
    for (const field of ['title', 'description', 'image', 'image:alt']) {
        const tag = doc.createElement('meta');
        tag.name = 'twitter:' + field;
        tag.content = find(`[property="og:${field}"]`).content;
        doc.head.appendChild(tag);
    }
    schema.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
    const result = dom.serialize();
    dom.window.close();
    return result;
}

function generate(template) {
    const pages = {};
    for (const lang of languages) pages[home(lang)] = page(template, home(lang), lang);
    const share = {
        title: 'Share or embed Karma Wheel',
        description: 'Add a free interactive Tibetan prayer wheel to a noncommercial website or send a link with your own dedication.',
        image: 'tibetan-buddhist-prayer-wheel',
        intro: 'Send a <a href="/personalized-prayer-wheel/">personal dedication</a> or copy the example below to add the wheel to a noncommercial site.',
        sections: [
            ['Embed the interactive wheel', 'Visitors can spin the wheel inside your page with JavaScript and WebGL. Include a direct link for anyone who prefers the full screen.'],
            ['HTML', '<textarea readonly rows="7" aria-label="Embed HTML">&lt;iframe src="https://karmawheel.org/" title="Karma Wheel" width="100%" height="600" loading="lazy"&gt;&lt;/iframe&gt;\n&lt;a href="https://karmawheel.org/"&gt;Spin Karma Wheel&lt;/a&gt;</textarea>']
        ]
    };
    for (const [slug, article] of Object.entries({...guides, share})) {
        const path = '/' + slug + '/';
        pages[path] = page(template, path, 'en', article);
    }
    pages['/sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.keys(pages).map(path => {
        const guide = guides[path.split('/')[1]];
        const image = guide ? guide.image : 'tibetan-buddhist-prayer-wheel';
        return `  <url><loc>${origin}${path}</loc><image:image><image:loc>${origin}/images/${image}.webp</image:loc></image:image></url>`;
    }).join('\n')}
</urlset>\n`;
    return pages;
}

module.exports = {generate};
