# Karma Wheel project specification

This document describes the implementation at Git revision `ebc7b44` (package version `0.1.0`).

## Purpose and scope

Karma Wheel is a free, single-page WebGL experience for Tibetan Buddhist prayer wheel practice on desktop and mobile. Visitors can watch a 3D wheel turn, swipe or drag to accelerate it, and read English prayers while it spins quickly. The [README](README.md) explains the tradition behind the project and identifies [karmawheel.org](https://karmawheel.org/) as the public site.

The experience requires JavaScript and WebGL. It has no accounts, application API, or saved practice history. Reloading starts a fresh session.

## User experience

### Loading and guidance

Timing starts when Babylon.js finishes importing the wheel model. Asset download time comes before this sequence.

| Time | Behavior |
| --- | --- |
| Before import completes | The HTML loader shows an animated wheel, title, blinking loading message, project description, and links to the repository and creation article. |
| 0 seconds | The wheel starts rotating, drag handling attaches, and the loader begins fading out. |
| 1 second | The app removes the loader and marks the scene as loaded. |
| 2 seconds | React mounts the swipe hint and mantra overlay. The hint demonstrates a leftward swipe. |
| 6 seconds | The hint begins a 0.5-second fade. Interaction does not dismiss it early. |
| 10 seconds | React removes the hidden hint from the page. |

The canvas fills the window and resizes with it. Both React overlays ignore pointer events so visitors can keep spinning the wheel while reading.

### Rotation and input

- The wheel rotates around the world Y axis by the negative of its speed each animation frame. Speed starts at 0.01 radians per frame.
- A horizontal drag on the wheel changes its speed. The app estimates angular movement from successive 3D pointer positions. It accepts only positive angular changes, so dragging cannot reverse the wheel.
- Each accepted movement closes 20% of the gap between the current speed and a faster drag speed. A slower drag does not brake the wheel.
- Each frame multiplies speed by 0.99. Automatic rotation keeps speed at or above 0.01. There is no visible pause or speed control.
- Rotation and deceleration depend on frame rate. The same swipe can produce different durations on different displays.

See [Wheel.ts](src/components/3d/Wheel.ts) for the rotation and input logic.

### Prayer display

The [mantra overlay](src/components/Mantra.tsx) shows centered white serif text on a translucent black band. The [timing constants](src/constants.ts) define a strict speed threshold of **more than 0.03 radians per frame**.

On the first sustained spin above the threshold, the overlay starts hidden. After five seconds it shows the first prayer. Every five seconds it alternates between visible and hidden, with a 0.5-second fade. After fading out, it advances to the next prayer. Continuous fast rotation produces a new prayer every ten seconds in this repeating order.

1. May all beings everywhere be happy and free
2. May all beings everywhere be free of suffering
3. May my thoughts, words, and actions contribute in some way to happiness and freedom for all

At or below the threshold, the text fades out and the interval stops. The component retains its prayer index and visibility state. If speed drops while a prayer is visible, that prayer can reappear immediately when the wheel speeds up again.

## Technical design

| Component | Responsibility |
| --- | --- |
| [Entry point](src/index.tsx) and [App](src/components/App.tsx) | Mount React 16 on DOM readiness, load the pointer event polyfill, and wrap the scene and interface in a shared provider. |
| [ViewPort](src/components/ViewPort.tsx) | Create the Babylon.js 4 engine, scene, directional light, skybox, and environment reflections. Render continuously and resize the engine on window resize. |
| [WheelCamera](src/components/3d/WheelCamera.ts) | Frame the wheel with a fixed arc-rotate camera. The optional speed-dependent camera mode is disabled. |
| [Context](src/Context.ts) and [provider](src/EContext.tsx) | Share loading and rotation state. The wheel publishes speed changes to React at the mantra threshold. The separate [observable](src/observables.ts) receives every speed update. |
| [UserInterface](src/components/UserInterface.tsx) | Delay mounting the [swipe hint](src/components/SwipeIcon.tsx) and prayer display after loading. The initial loader lives in [index.html](public/index.html). |

The wheel sets `everSpinned` on the first accepted drag. The `spins` field starts at zero and is never incremented. The interface displays no spin count.

### Asset requirements

- Keep [prayerdrum.gltf](public/assets/prayer-wheel/prayerdrum.gltf), its binary buffer, and its referenced normal, occlusion, albedo, and roughness textures together. The wheel code locates the rotating mesh by the name `baked`. Renaming it breaks rotation and drag handling.
- Serve [environment-specular.env](public/assets/environment-specular.env) at `/assets/environment-specular.env`. The skybox and scene lighting use this root-relative path.
- Keep the loading artwork, stylesheets, and swipe icon under [public/assets](public/assets). The separate React `LoadingScreen` component is unused.

### Runtime limitations and external requests

The model loader has no custom error screen or retry action. If import fails, the loading screen can remain visible. There is no keyboard equivalent for dragging or fallback scene for browsers without WebGL.

The [manifest](public/manifest.json) requests standalone display. The entry point unregisters the service worker, and the HTML does not activate the legacy app cache. Offline operation is unsupported.

The HTML includes a hidden LiveInternet counter that requests an image from `counter.yadro.ru` with the page URL, referrer, title, and available screen details.

## Development and delivery

The project uses TypeScript 3.4.5, Create React App with `react-scripts` 3.0.1, and a Yarn lockfile. Run commands from the repository root.

| Command | Purpose |
| --- | --- |
| `yarn install` | Install dependencies. |
| `yarn dev` | Start the development server. |
| `yarn test` | Run the Jest test runner. |
| `yarn build` | Generate production files in `build/`. |
| `yarn start` | Serve an existing production build on port 3000 using [server.js](server.js). |

The server imports `serve-static` and `finalhandler`. Neither is a direct dependency in [package.json](package.json), which lists `server-static`. Startup depends on those imports being available through the installed dependency tree.

The [CircleCI configuration](.circleci/config.yml) targets `master`, uses a Node 8 image, installs dependencies, builds, and copies the output to the karmawheel.org host over SCP. It has no test step. This describes the checked-in configuration. Current deployment status and compatibility with newer Node versions are unverified.

## Acceptance checks

The only [automated test](src/components/App.test.tsx) attempts to mount and unmount the app. Use these manual checks to verify the interactive behavior.

| Action | Expected result |
| --- | --- |
| Open a fresh session and leave it idle. | The loader fades, the hint appears and disappears on schedule, and the wheel keeps turning without prayer text. |
| Drag with a mouse and swipe on a touchscreen in the indicated direction. | The wheel accelerates. An opposite gesture does not reverse it. |
| Keep the wheel above the threshold for just over 35 seconds from the first fast spin. | Prayers appear at approximately 5, 15, and 25 seconds. The first returns at 35 seconds. |
| Release the wheel and let it slow. | The text disappears at the threshold and the wheel settles into slow automatic rotation. |
| Resize the window or rotate a mobile device. | The canvas fills the new viewport, overlays remain centered, and the wheel still responds to input. |

## Usage terms

The [README license section](README.md#license) describes permitted use of the code and graphics and states that repository content should not be used commercially.
