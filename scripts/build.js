const {execFileSync} = require('child_process');
const fs = require('fs');
const {generate} = require('./site');

const flags = Number(process.versions.node.split('.')[0]) >= 17 ? ['--openssl-legacy-provider'] : [];
execFileSync(process.execPath, [...flags, require.resolve('react-scripts/scripts/build')], {stdio: 'inherit'});
fs.copyFileSync("node_modules/web-vitals/dist/web-vitals.js", "build/assets/web-vitals.js");
const pages = generate(fs.readFileSync('build/index.html', 'utf8'));
for (const [path, content] of Object.entries(pages)) {
    if (path.endsWith('/')) fs.mkdirSync('build' + path, {recursive: true});
    fs.writeFileSync('build' + path + (path.endsWith('/') ? 'index.html' : ''), content);
}
// Keep the full resolution texture sources in the repository only.
for (const file of fs.readdirSync('build/assets/prayer-wheel')) {
    if (file.endsWith('.jpg')) fs.unlinkSync('build/assets/prayer-wheel/' + file);
}
