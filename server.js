const finalhandler = require('finalhandler');
const http = require('http');
const serveStatic = require('serve-static');
const compress = require('compression')();

const serve = serveStatic('build', {
    setHeaders(res, file) {
        if (/\/static\/.*\.[a-f0-9]{8}\./.test(file)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
    }
});

const server = http.createServer((req, res) => {
    const url = new URL('http://localhost' + req.url);
    if (/^\/(?:[a-z-]+\/)?index\.html$/.test(url.pathname)) {
        res.writeHead(301, {Location: url.pathname.slice(0, -'index.html'.length) + url.search});
        return res.end();
    }
    if (url.searchParams.has('hint')) res.setHeader('X-Robots-Tag', 'noindex');
    compress(req, res, () => serve(req, res, finalhandler(req, res)));
});

if (require.main === module) server.listen(process.env.PORT || 3000);
module.exports = server;
