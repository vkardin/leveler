<!-- header:start -->
<p align="center"><img src=".github/assets/banner-uk.png" alt="Leveler: Діалоги чути, вибухи не глушать" width="100%"></p>

<p align="center">
<a href="https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-chrome-uk.svg" height="46" alt="Chrome"></a>
<a href="https://addons.mozilla.org/firefox/addon/leveler/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-firefox-uk.svg" height="46" alt="Firefox"></a>
<a href="https://vkardin.github.io/leveler/uk/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-site-uk.svg" height="46" alt="Сайт"></a>
</p>

<p align="center">Chrome, Edge, Opera, Firefox · безкоштовно · MIT<br>
<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <b>Українська</b></p>
<!-- header:end -->

Leveler вирівнює звук будь-якого HTML5-відео та аудіо: тихі діалоги гучніші, вибухи тихіші, і фільм можна дивитися вночі, не тримаючи руку на регуляторі. Ще він підсилює гучність до 400 % і змінює швидкість від 0.25× до 4× без зміни висоти голосу. Безкоштовно, без реєстрації, усе працює на вашому пристрої.

<p align="center"><img src="docs/img/presets-uk.png" width="720" alt="Вікно Leveler"></p>

## Встановлення

- **Chrome, Edge, Brave, Opera:** [Chrome Web Store](https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/leveler/)
- **Вручну:** завантажте `leveler-chrome-<версія>.zip` на сторінці [Releases](../../releases), розпакуйте, відкрийте `chrome://extensions`, увімкніть **Режим розробника** і натисніть **Завантажити розпаковане** → виберіть розпаковану папку. Firefox: `about:debugging#/runtime/this-firefox` → **Завантажити тимчасовий додаток…** → `manifest.json` з `leveler-firefox-<версія>.zip`.

## Можливості

- Пресети: «Нічний режим» (сильне стиснення), «Діалоги гучніше», «Подкасти», «Навушники», «Бас+», «Музика», «Вимк». Після встановлення стоїть «Вимк»: звук не обробляється, доки ви не виберете пресет
- Один повзунок «Вирівняти звук» або повне налаштування: поріг, ступінь стиснення, м’якість, атака, відновлення, підсилення; зріз низів і еквалайзер на 3 смуги
- Підсилення гучності до 400 % із захисним лімітером, індикатор рівня до і після компресії
- Панорама, баланс лівого і правого каналу та примусове моно, запам’ятовуються для кожного сайту (стане в пригоді з одним навушником або зламаною колонкою)
- Власні пресети: зберегти, перейменувати, видалити; пресет, гучність і швидкість запам’ятовуються для кожного сайту
- Швидкість 0.25–4× без «мультяшного» голосу, гарячі клавіші `[` `]` `\` (налаштовуються), короткий оверлей зі швидкістю
- Наздоганяння прямої трансляції (типово вимкнено): якщо трансляція на Twitch, YouTube чи Kick відстала, відтворення трохи пришвидшується (до 1.2×), доки запас буфера не стане безпечним, без перескоків і зайвих підвантажень
- Працює в iframe і на весь екран, знаходить відео, що з’явилися пізніше, починає працювати у відкритих вкладках одразу після встановлення
- Плавне вмикання й вимикання без перезавантаження сторінки; резервна копія всіх налаштувань у JSON
- Фонові вкладки (типово вимкнено): коли звук вмикається у вкладці, яку ви дивитеся, інші вкладки зі звуком ставляться на паузу або звучать тихіше й продовжують, коли він стихає
- Світла й темна тема, English, Русский, Українська

| Пресети та індикатор рівня | Компресор і еквалайзер | Швидкість і підсилення |
|---|---|---|
| ![Пресети та індикатор рівня](docs/img/presets-uk.png) | ![Компресор і еквалайзер](docs/img/compressor-uk.png) | ![Швидкість і підсилення](docs/img/speed-uk.png) |

## Сайти з DRM

Netflix, Megogo, Sweet.tv та інші сервіси із захистом DRM не дозволяють розширенням обробляти звук: браузер віддає у Web Audio лише тишу. Leveler розпізнає це до підключення, не чіпає звук і пише «Цей сайт не підтримує обробку звуку». Швидкість там працює.

## Перевірено

- Автотест у Chromium на локальній сторінці: `node store/tests/run.js` (звуковий ланцюжок, пресети, налаштування сайтів, гарячі клавіші, резервна копія, відкат для DRM/CORS, фонові вкладки). Запускається в GitHub Actions для кожного pull request і push у `main`
- YouTube у Google Chrome: працює (перевірив автор після перезавантаження вкладки)
- Twitch, інші плеєри, Firefox: ще не перевірено. [Напишіть](../../issues/new/choose), що вийшло

## Нове в 1.5

- Тимчасове порівняння оригіналу з обробкою в поточній вкладці; після закриття popup обробка повертається.
- Вимкнення звукової обробки для сайту, повернення пресету, скидання EQ/стерео та скасування останньої зміни.
- Вибір джерела індикаторів, показ стиснення компресором і зниження лімітером.
- Пошук, редагування та копіювання профілів сайтів. Копії містять налаштування фонових вкладок.
- Фонове збереження завершує запис після закриття popup; недоступний контекст розширення не перехоплює звуковий ланцюжок.

## Запитання

**Голоси тихі, а вибухи гучні. Що натиснути?**<br>
Оберіть пресет «Діалоги гучніше». Для перегляду вночі візьміть «Нічний режим»: він вирівнює звук сильніше. Цього досить, решту можна не чіпати.

**Чи можна зробити тихе відео гучнішим за 100%?**<br>
Так, до 400%. Обмежувач на виході не дає підсиленому звуку перевантажуватися.

## Репозиторій

| Папка | Що всередині |
|---|---|
| [`extension/`](extension) | Вихідний код розширення (завантаження через `chrome://extensions` → Режим розробника → Завантажити розпаковане) |
| [`docs/`](docs) | Нотатки з підтримки та знімки для README. Сайт живе у [vkardin.github.io](https://github.com/vkardin/vkardin.github.io/tree/main/leveler) |
| [`store/`](store) | Тексти для магазинів, скриншоти, політика конфіденційності, скрипти тестів і скриншотів |
| [`tools/`](tools) | `build.py` збирає `leveler-chrome-<версія>.zip` і `leveler-firefox-<версія>.zip` |
| [`.github/workflows/`](.github/workflows) | `test.yml` запускає перевірки збирання й автотест; `release.yml` публікує реліз з обома zip, коли в `main` надходить нова версія з `manifest.json` (або вручну: Actions → Release → Run workflow) |

## Конфіденційність

Leveler не збирає дані й нічого нікуди не надсилає: звук обробляється на вашому пристрої. [Політика конфіденційності](store/PRIVACY.md).

## Зворотний зв’язок і підтримка

- Помилки та ідеї: [GitHub Issues](https://github.com/vkardin/leveler/issues) або [сторінка зворотного зв’язку](https://vkardin.github.io/leveler/uk/support.html)
- Програма безкоштовна. Якщо вона вам допомагає, її можна підтримати на [Ko-fi](https://ko-fi.com/vkardin), [Donatello](https://donatello.to/vkardin) або [криптовалютою](https://vkardin.github.io/leveler/uk/#donate). Зірка тут теж допомагає.

## Ліцензія

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## Інші програми

<p><a href="https://vkardin.github.io/video-glow/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-uk.svg" alt="Video Glow: М’яке світло навколо відео в колір кадру"></a><a href="https://vkardin.github.io/snapt/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-uk.svg" alt="Snapt: Скриншот однією клавішею, стрілки одразу поверх"></a><a href="https://vkardin.github.io/video-drift/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-uk.svg" alt="Video Drift: Відео у віконці поверх усього іншого"></a><a href="https://vkardin.github.io/koly/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-uk.svg" alt="Коли Є: Коли вимкнуть і коли ввімкнуть світло"></a><a href="https://vkardin.github.io/porih/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-uk.svg" alt="Поріг: Маршрут кур’єра до самих дверей, з кодом домофона"></a><a href="https://vkardin.github.io/blackoutmode/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-uk.svg" alt="BlackoutMode: Ноутбук доживає до кінця відключення"></a><a href="https://vkardin.github.io/tukk/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-uk.svg" alt="Tukk: Струснув телефон, засвітився ліхтарик"></a><a href="https://vkardin.github.io/klokko/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-uk.svg" alt="Klokko: Спокійний годинник, поки телефон заряджається"></a><a href="https://vkardin.github.io/uni-homebot/uk/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-uni-homebot-uk.svg" alt="UNI: Домашній сервер відповідає в Telegram"></a></p>

<p align="center"><a href="https://vkardin.github.io/uk/">Усі програми</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
