# Karma Wheel – Free Online Tibetan Prayer Wheel in 3D

[Spin the prayer wheel online](https://karmawheel.org/) from your phone or computer. Karma Wheel lets you turn a 3D Tibetan prayer wheel in your browser, read prayers as the drum spins and share a personal dedication with someone you care about.

[![Karma Wheel’s 3D Tibetan prayer wheel](public/images/karma-wheel.png)](https://karmawheel.org/)

## How to spin the prayer wheel

1. Bring someone to mind and choose a wish for them, such as “May you find peace.”
2. Swipe left across the drum or drag left with your mouse. With a keyboard, focus the wheel and press **Space** or **Enter** repeatedly.
3. Keep the wheel spinning quickly for a few seconds to see a prayer. Keep spinning to read the next one, or let the wheel slow down.

## What is a Tibetan prayer wheel?

A Tibetan Buddhist prayer wheel, also called a *mani wheel*, holds a roll of paper printed with mantras such as *Om Mani Padme Hum*. In Tibetan Buddhist practice, turning the wheel clockwise is a way of reciting the mantras inside. Practitioners may dedicate the merit of each turn to the well-being of others.

The [prayer wheel guides](content/guides.js) explore the history of the wheel, the meaning of the mantra and ways to use a prayer wheel in meditation.

## Share a personalized prayer wheel

Open the gear icon and write a dedication of up to 250 characters. Select **Include traditional prayers** to show them after your message. **Preview wheel** updates the URL and replays the introduction. **Share wheel** shares your draft even if you haven't previewed it. You can also display a QR code or download a card. **Restore defaults** clears your personalization.

For example, `/?hint=May+you+find+peace&includeDefaults=1` shows “May you find peace” for five seconds before the swipe hint. During fast rotation the message appears first, followed by the traditional prayers. Omit `includeDefaults=1` to repeat only your message.

**Anyone with the link can read your message.** It may also appear in browser history and server logs. Avoid sensitive information.

## Run Karma Wheel locally

The 3D wheel uses React, TypeScript and Babylon.js to render the drum with WebGL. Use Node 22 and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn dev
```

To preview the full static site at [localhost:3000](http://localhost:3000), run `yarn build` followed by `yarn start`.

### Tests

- `CI=true yarn test --watchAll=false --runInBand` checks the React shell, message timing and URL handling.
- `yarn test:site` checks the current build for broken internal links, missing assets, metadata, language alternates and sitemap coverage.
- `yarn test:browser` runs the production build on a temporary loopback port using an installed Chrome. It covers desktop, emulated touch, sharing and JavaScript-disabled reading.

### Site content and search indexing

Contributions and ideas are welcome. The English landing page lives in `public/index.html`. Edit the other languages in `content/locales.js`, English controls in `src/english.json` and the reading pages in `content/guides.js`. The build generates the language pages, articles, sharing instructions and image sitemap together. Deploy the contents of `build/` at the site root with directory indexes and real 404 responses for missing pages.

The canonical origin is `https://karmawheel.org`. Shared messages are excluded from the sitemap, canonical URLs, social previews and local Web Vitals events. The included Node server adds a noindex header to requests with a hint. On a static host, configure the same header at the host if needed. Links remain public to anyone who knows the URL.

The browser emits `wheel-metric` events with the canonical path, acquisition channel, metric name and numeric value. No analytics collector is configured by default.

## Production deployment

On pushes to `master`, [GitHub Actions](.github/workflows/deploy.yml) runs Jest, builds the site and checks the generated pages. If all checks pass, it copies the build over SCP to `/home/u4344/domains/karmawheel.org` on port 1222.

Configure the [`prayer-wheel` environment](https://github.com/PixelsCommander/PrayerWheel/settings/environments) under **Settings → Environments**. Store `FTP_PASSWORD` as a secret. The other settings can be secrets or variables. The workflow checks secrets first and also accepts repository-level settings.

| Setting | Value |
| --- | --- |
| `SSH_HOST` | Deployment hostname without a port |
| `FTP_USER` | SSH username |
| `FTP_PASSWORD` | SSH password |
| `SSH_KNOWN_HOSTS` | Verified OpenSSH host entry for `[hostname]:1222` using the same hostname as `SSH_HOST` |

Use the existing deployment credentials. To obtain the host entry, run `ssh-keyscan -p 1222 hostname` with the actual hostname. Verify the key fingerprint with the hosting provider before saving the matching line.

## License

Any use of this source code or graphics is free and is highly appreciated while it leads to prosperity or happiness of any living beings. Any content of the repository should not be used for commercial purpose.

Crafted 2019 by Denis Radin aka [PixelsCommander](http://pixelscommander.com)
