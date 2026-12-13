### Karma Wheel

According to Tibetan Buddhist tradition, a prayer wheel produces positive karma when spinning, blessing all sentinel beings around and most of all the one who spins. Based on the lineage texts regarding prayer wheels, spinning such a wheel will have much the same meritorious effect as orally reciting the prayers.

[Thubten Zopa Rinpoche](https://en.wikipedia.org/wiki/Thubten_Zopa_Rinpoche)  has commented that having a prayer wheel has the capacity to completely transform a place, which becomes "...peaceful, pleasant, and conducive to the mind." Simply touching a prayer wheel is said to bring great purification to negative karmas and obscurations.

His Holiness, the Dalai Lama, has said that having the mantra on your computer works the same as a traditional Mani wheel. So here comes open source 3d prayer wheel built with WebGL, ReactJS and physical based rendering.

[Spin the wheel](https://karmawheel.org/)

All contributions and ideas are welcome.

## Personalize and share

Open the gear icon, enter a message of up to 250 characters, and choose whether to include the traditional prayers. **Preview wheel** updates the current URL and replays the introduction. **Share wheel** shares the draft directly, even before previewing it. **Restore defaults** clears the personalization.

A link such as `/?hint=May+you+find+peace&includeDefaults=1` shows the message for five seconds before the swipe hint. During fast rotation the message appears first, followed by the traditional prayers. Omit `includeDefaults=1` to repeat only the custom message.

The message is visible in the URL, browser history, and potentially server logs. Avoid sensitive information.

## License

Any use of this source code or graphics is free and is highly appreciated while it leads to prosperity or happiness of any living beings. Any content of the repository should not be used for commercial purpose. 

Crafted 2019 by Denis Radin aka [PixelsCommander](http://pixelscommander.com)
## Build and verification

Use Node 22 and Yarn Classic. Run `yarn install --frozen-lockfile`, then `yarn dev` to work on the React wheel. Use `yarn build` and `yarn start` to preview the full static site on port 3000.

- `CI=true yarn test --watchAll=false --runInBand` checks the React shell, message timing and URL handling.
- `yarn test:site` checks the current build for broken internal links, missing assets, metadata, language alternates and sitemap coverage.
- `yarn test:browser` runs the production build on a temporary loopback port using an installed Chrome. It covers desktop, emulated touch, sharing and JavaScript-disabled reading.

The English landing page lives in `public/index.html`. Edit the other languages in `content/locales.js`, English controls in `src/english.json` and the reading pages in `content/guides.js`. The build generates the language pages, articles, sharing instructions and image sitemap together. Deploy the contents of `build/` at the site root with directory indexes and real 404 responses for missing pages.

The canonical origin is `https://karmawheel.org`. Shared messages are excluded from the sitemap, canonical URLs, social previews and local Web Vitals events. The included Node server adds a noindex header to requests with a hint. On a static host, configure the same header at the host if needed. Links remain public to anyone who knows the URL.

The browser emits `wheel-metric` events with the canonical path, acquisition channel, metric name and numeric value. No analytics collector is configured by default.

## Production deployment

On pushes to `master`, [GitHub Actions](.github/workflows/deploy.yml) runs Jest, builds the site and checks the generated pages. If all checks pass, it copies the build over SCP to `/home/u4344/domains/karmawheel.org` on port 1222.

Before the first push, set these [repository Actions secrets](https://github.com/PixelsCommander/PrayerWheel/settings/secrets/actions).

| Secret | Value |
| --- | --- |
| `SSH_HOST` | Deployment hostname without a port |
| `FTP_USER` | SSH username |
| `FTP_PASSWORD` | SSH password |
| `SSH_KNOWN_HOSTS` | Verified OpenSSH host entry for `[hostname]:1222` using the same hostname as `SSH_HOST` |

Use the existing deployment credentials. To obtain the host entry, run `ssh-keyscan -p 1222 hostname` with the actual hostname. Verify the key fingerprint with the hosting provider before saving the matching line.
