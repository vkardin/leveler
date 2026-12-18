<p align="center"><img src=".github/assets/banner-uk.png" alt="Leveler: Діалоги чути, вибухи не глушать" width="100%"></p>

<h1 align="center">Leveler</h1>

<p align="center"><b>Рівна гучність будь-якого відео в браузері</b><br>
<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · Українська</p>

<p align="center">
<a href="https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/phbjpipnbhffcegccfbbfabbhmgaelko?label=Chrome&logo=googlechrome&logoColor=white"></a>
<a href="https://addons.mozilla.org/firefox/addon/leveler/"><img alt="Firefox Add-ons" src="https://img.shields.io/amo/v/leveler?label=Firefox&logo=firefoxbrowser&logoColor=white"></a>
<a href="https://vkardin.github.io/leveler/"><img alt="Website" src="https://img.shields.io/badge/site-vkardin.github.io%2Fleveler-222"></a>
<a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
</p>

Leveler вирівнює звук будь-якого HTML5-відео та аудіо: тихі діалоги гучніші, вибухи тихіші, і фільм можна дивитися вночі, не тримаючи руку на регуляторі. Ще він підсилює гучність до 400 % і змінює швидкість від 0.25× до 4× без зміни висоти голосу. Безкоштовно, без реєстрації, усе працює на вашому пристрої.

<p align="center"><img src="docs/img/presets-uk.png" width="720" alt="Вікно Leveler"></p>

## Встановлення

- **Chrome, Edge, Brave, Opera:** [Chrome Web Store](https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/leveler/)
- **Вручну:** завантажте `leveler-chrome-<версія>.zip` на сторінці [Releases](../../releases), розпакуйте, відкрийте `chrome://extensions`, увімкніть **Режим розробника** і натисніть **Завантажити розпаковане** → виберіть розпаковану папку. Firefox: `about:debugging#/runtime/this-firefox` → **Завантажити тимчасовий додаток…** → `manifest.json` з `leveler-firefox-<версія>.zip`.

## Нове в 1.5

- Тимчасове порівняння оригіналу з обробкою в поточній вкладці; після закриття popup обробка повертається.
- Вимкнення звукової обробки для сайту, повернення пресету, скидання EQ/стерео та скасування останньої зміни.
- Вибір джерела індикаторів, показ стиснення компресором і зниження лімітером.
- Пошук, редагування та копіювання профілів сайтів. Копії містять налаштування фонових вкладок.
- Фонове збереження завершує запис після закриття popup; недоступний контекст розширення не перехоплює звуковий ланцюжок.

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

## Конфіденційність

Leveler не збирає дані й нічого нікуди не надсилає: звук обробляється на вашому пристрої. [Політика конфіденційності](store/PRIVACY.md).

## Зворотний зв’язок і підтримка

- Ідеї та помилки: [GitHub Issues](../../issues/new/choose) або [сторінка підтримки](https://vkardin.github.io/leveler/support.html)
- Підтримати проєкт: [vkardin.github.io/leveler/#donate](https://vkardin.github.io/leveler/#donate)

## Репозиторій

| Папка | Що всередині |
|---|---|
| [`extension/`](extension) | Вихідний код розширення (завантаження через `chrome://extensions` → Режим розробника → Завантажити розпаковане) |
| [`docs/`](docs) | Нотатки з підтримки та знімки для README. Сайт живе у [vkardin.github.io](https://github.com/vkardin/vkardin.github.io/tree/main/leveler) |
| [`store/`](store) | Тексти для магазинів, скриншоти, політика конфіденційності, скрипти тестів і скриншотів |
| [`tools/`](tools) | `build.py` збирає `leveler-chrome-<версія>.zip` і `leveler-firefox-<версія>.zip` |
| [`.github/workflows/`](.github/workflows) | `test.yml` запускає перевірки збирання й автотест; `release.yml` публікує реліз з обома zip, коли в `main` надходить нова версія з `manifest.json` (або вручну: Actions → Release → Run workflow) |


## Ліцензія

[MIT](LICENSE) © vkardin

<!-- project-family:start -->

[**vkardin / tools — каталог усіх проєктів ↗**](https://vkardin.github.io/)
## Інші інструменти від vkardin

| Проєкт | Опис |
| --- | --- |
| **[Video Glow](https://vkardin.github.io/video-glow/)** | Підсвічування навколо відео в колір кадру. М’яке світло, LED-стрічка й колір кімнати. [GitHub](https://github.com/vkardin/video-glow) |
| **[Snapt](https://vkardin.github.io/snapt/)** | Знімки екрана, стрілки й підписи. Застосунок для Windows, macOS та Linux і розширення браузера. [GitHub](https://github.com/vkardin/snapt) |
| **[Video Drift](https://vkardin.github.io/video-drift/)** | Відео поверх інших вікон, субтитри, збереження позиції й нотатки до моментів. [GitHub](https://github.com/vkardin/video-drift) |
| **[Коли Є](https://vkardin.github.io/koly/uk/)** | Графіки відключень світла для всіх областей України: статус зараз, зворотний відлік, сьогодні й завтра. Віджет для Windows. [GitHub](https://github.com/vkardin/koly) |
| **[BlackoutMode](https://vkardin.github.io/blackoutmode/uk/)** | Ноутбук доживає до кінця відключення світла: знижує споживання, рахує, на скільки вистачить батареї та павербанка. Windows. [GitHub](https://github.com/vkardin/blackoutmode) |
| **[Tukk](https://vkardin.github.io/tukk/uk/)** | Жести телефоном для щоденних дій: струсити для ліхтарика, перевернути для тиші. Android. [GitHub](https://github.com/vkardin/tukk) |
| **[UNI](https://vkardin.github.io/uni-homebot/)** | Домашній сервер у Telegram: застосунки, моніторинг, сповіщення й мінізастосунок. [GitHub](https://github.com/vkardin/uni-homebot) |

[github.com/vkardin](https://github.com/vkardin) · Незалежні інструменти · відкритий код
<!-- project-family:end -->
