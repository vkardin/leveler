<!-- header:start -->
<p align="center"><img src=".github/assets/banner-en.png" alt="Leveler: You hear the dialogue, explosions don’t blast" width="100%"></p>

<p align="center">
<a href="https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-chrome-en.svg" height="46" alt="Chrome"></a>
<a href="https://addons.mozilla.org/firefox/addon/leveler/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-firefox-en.svg" height="46" alt="Firefox"></a>
<a href="https://vkardin.github.io/leveler/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-site-en.svg" height="46" alt="Website"></a>
</p>

<p align="center">Chrome, Edge, Opera, Firefox · free · MIT<br>
<b>English</b> · <a href="README.ru.md">Русский</a> · <a href="README.uk.md">Українська</a></p>
<!-- header:end -->

Leveler evens out the sound of any HTML5 video or audio: quiet dialogue gets louder, explosions get softer, so you can watch a movie at night without reaching for the volume. It also boosts the volume up to 400 % and changes playback speed from 0.25× to 4× without changing the pitch. Free, no account, everything runs on your device.

<p align="center"><img src="docs/img/presets-en.png" width="720" alt="Leveler popup"></p>

## Install

- **Chrome, Edge, Brave, Opera:** [Chrome Web Store](https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/leveler/)
- **Manual install:** download `leveler-chrome-<version>.zip` from [Releases](../../releases), unzip it, open `chrome://extensions`, turn on **Developer mode** and click **Load unpacked** → choose the unzipped folder. Firefox: `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → `manifest.json` from `leveler-firefox-<version>.zip`.

## Features

- Presets: Night mode (strong compression), Louder dialogue, Podcasts, Headphones, Bass+, Music, Off. After install the preset is Off and nothing is processed until you pick one
- One “Level the sound” slider or full control: threshold, ratio, knee, attack, release, makeup gain; low cut and 3-band equalizer
- Volume boost up to 400 % with a safety limiter, level meter before / after compression
- Pan, left/right balance and forced mono, remembered for each site (handy with one earbud or a broken speaker)
- Your own presets: save, rename, delete; preset, volume and speed are remembered for each site
- Playback speed 0.25–4× without the chipmunk voice, hotkeys `[` `]` `\` (configurable), short speed overlay
- Live stream catch-up (off by default): if a stream on Twitch, YouTube or Kick falls behind, playback speeds up a little (up to 1.2×) until the buffer is back to a safe margin, without jumps or extra buffering
- Works in iframes and fullscreen, picks up videos added later, starts in open tabs right after install
- Smooth on / off without reloading the page; backup of all settings to a JSON file
- Background tabs (off by default): when sound starts in the tab you are looking at, other tabs with sound pause or get quieter and continue when it stops
- Light and dark theme, English, Русский, Українська

| Presets and level meter | Compressor and equalizer | Speed and volume boost |
|---|---|---|
| ![Presets and level meter](docs/img/presets-en.png) | ![Compressor and equalizer](docs/img/compressor-en.png) | ![Speed and volume boost](docs/img/speed-en.png) |

## Sites with DRM

Netflix, Disney+, Prime Video and other services with DRM protection do not let extensions process their sound: the browser gives Web Audio only silence. Leveler detects this before connecting, leaves the sound untouched and shows “This site does not support audio processing”. Speed control still works there.

## Tested

- Automated test in Chromium on a local page: `node store/tests/run.js` (sound chain, presets, per-site settings, hotkeys, backup, DRM/CORS fallback, background tabs). Runs in GitHub Actions for every pull request and push to `main`
- YouTube in Google Chrome: works (checked by the author after reloading the tab)
- Twitch, other players, Firefox: not verified yet. Please [report](../../issues/new/choose) what you find

## New in 1.5

- Compare original and processed audio temporarily in the current tab; closing the popup restores processing automatically.
- Disable processing per site, restore the current preset, reset EQ/stereo, and undo the last editing gesture.
- Choose which source drives the meters and see compressor/limiter gain reduction.
- Search, edit and copy site profiles. Backups include background-tab audio focus settings.
- Debounced profile writes finish in the background even if the popup closes immediately. Invalid extension runtimes exit before audio takeover.

## Questions

**Voices are too quiet and the action is too loud. What do I press?**<br>
Choose the “Louder dialogue” preset. For watching at night take “Night mode”: it evens out the sound more strongly. That is enough, the other controls are optional.

**Can it make a quiet video louder than 100%?**<br>
Yes, up to 400%. A limiter at the output keeps the boosted sound from clipping.

## Repository

| Folder | What is inside |
|---|---|
| [`extension/`](extension) | Extension source (load via `chrome://extensions` → Developer mode → Load unpacked) |
| [`docs/`](docs) | Maintenance notes and README screenshots. The website lives in [vkardin.github.io](https://github.com/vkardin/vkardin.github.io/tree/main/leveler) |
| [`store/`](store) | Store texts, screenshots, privacy policy, test and screenshot scripts |
| [`tools/`](tools) | `build.py` packs `leveler-chrome-<version>.zip` and `leveler-firefox-<version>.zip` |
| [`.github/workflows/`](.github/workflows) | `test.yml` runs the build checks and the automated test; `release.yml` publishes a release with both zips when a new version from `manifest.json` reaches `main` (or on demand: Actions → Release → Run workflow) |

## Development checks

Run `node --test --test-concurrency=1 store/tests/v15.test.cjs` with Playwright installed. These tests use real Chromium Web Audio and local media with extension API stubs. `CHROMIUM_PATH` can select an existing Chromium binary. The original `store/tests/run.js` additionally tests the installed extension and requires a full Chromium build with extension support.

## Privacy

Leveler collects no data and sends nothing anywhere: the sound is processed on your device. [Privacy policy](store/PRIVACY.md).

## Feedback and support

- Bugs and ideas: [GitHub Issues](https://github.com/vkardin/leveler/issues) or [feedback page](https://vkardin.github.io/leveler/support.html)
- The program is free. If it helps you, you can support it on [Ko-fi](https://ko-fi.com/vkardin), [Donatello](https://donatello.to/vkardin) or [with crypto](https://vkardin.github.io/leveler/#donate). A star here helps too.

## License

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## More programs

<p><a href="https://vkardin.github.io/video-glow/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-en.svg" alt="Video Glow: Soft light around the video, in the colours of the picture"></a><a href="https://vkardin.github.io/snapt/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-en.svg" alt="Snapt: A screenshot in one key, arrows right on top"></a><a href="https://vkardin.github.io/video-drift/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-en.svg" alt="Video Drift: Video in a small window above everything else"></a><a href="https://vkardin.github.io/koly/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-en.svg" alt="Коли Є: When the power goes off, and when it is back"></a><a href="https://vkardin.github.io/porih/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-en.svg" alt="Поріг: A courier’s route right to the door, with the intercom code"></a><a href="https://vkardin.github.io/blackoutmode/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-en.svg" alt="BlackoutMode: Your laptop lasts until the power is back"></a><a href="https://vkardin.github.io/tukk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-en.svg" alt="Tukk: Shake the phone, the flashlight is on"></a><a href="https://vkardin.github.io/klokko/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-en.svg" alt="Klokko: A calm clock while your phone charges"></a><a href="https://vkardin.github.io/uni-homebot/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-uni-homebot-en.svg" alt="UNI: Your home server answers in Telegram"></a></p>

<p align="center"><a href="https://vkardin.github.io/">All programs</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
