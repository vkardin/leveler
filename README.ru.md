<!-- header:start -->
<p align="center"><img src=".github/assets/banner-ru.png" alt="Leveler: Диалоги слышно, взрывы не оглушают" width="100%"></p>

<p align="center">
<a href="https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-chrome-ru.svg" height="46" alt="Chrome"></a>
<a href="https://addons.mozilla.org/firefox/addon/leveler/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-firefox-ru.svg" height="46" alt="Firefox"></a>
<a href="https://vkardin.github.io/leveler/ru/"><img src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/button-leveler-site-ru.svg" height="46" alt="Сайт"></a>
</p>

<p align="center">Chrome, Edge, Opera, Firefox · бесплатно · MIT<br>
<a href="README.md">English</a> · <b>Русский</b> · <a href="README.uk.md">Українська</a></p>
<!-- header:end -->

Leveler выравнивает звук любого HTML5-видео и аудио: тихие диалоги громче, взрывы тише, и фильм можно смотреть ночью, не держа руку на регуляторе. Ещё он усиливает громкость до 400 % и меняет скорость от 0.25× до 4× без изменения высоты голоса. Бесплатно, без регистрации, всё работает на вашем устройстве.

<p align="center"><img src="docs/img/presets-ru.png" width="720" alt="Окно Leveler"></p>

## Установка

- **Chrome, Edge, Brave, Opera:** [Chrome Web Store](https://chromewebstore.google.com/detail/phbjpipnbhffcegccfbbfabbhmgaelko)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/leveler/)
- **Вручную:** скачайте `leveler-chrome-<версия>.zip` на странице [Releases](../../releases), распакуйте, откройте `chrome://extensions`, включите **Режим разработчика** и нажмите **Загрузить распакованное** → выберите распакованную папку. Firefox: `about:debugging#/runtime/this-firefox` → **Загрузить временное дополнение…** → `manifest.json` из `leveler-firefox-<версия>.zip`.

## Возможности

- Пресеты: «Ночной режим» (сильное сжатие), «Диалоги громче», «Подкасты», «Наушники», «Бас+», «Музыка», «Выкл». После установки стоит «Выкл»: звук не обрабатывается, пока вы не выберете пресет
- Один ползунок «Выровнять звук» или полная настройка: порог, степень сжатия, мягкость, атака, восстановление, усиление; срез низов и эквалайзер на 3 полосы
- Усиление громкости до 400 % с защитным лимитером, индикатор уровня до и после компрессии
- Панорама, баланс левого и правого канала и принудительное моно, запоминаются для каждого сайта (пригодится с одним наушником или сломанной колонкой)
- Свои пресеты: сохранить, переименовать, удалить; пресет, громкость и скорость запоминаются для каждого сайта
- Скорость 0.25–4× без «мультяшного» голоса, горячие клавиши `[` `]` `\` (настраиваются), короткий оверлей со скоростью
- Догон прямого эфира (по умолчанию выключен): если трансляция на Twitch, YouTube или Kick отстала, воспроизведение немного ускоряется (до 1.2×), пока запас буфера не станет безопасным, без перескоков и лишних подгрузок
- Работает в iframe и на весь экран, находит видео, которые появились позже, начинает работать в открытых вкладках сразу после установки
- Плавное включение и выключение без перезагрузки страницы; резервная копия всех настроек в JSON
- Фоновые вкладки (по умолчанию выключено): когда звук включается во вкладке, которую вы смотрите, остальные вкладки со звуком ставятся на паузу или звучат тише и продолжают, когда он стихает
- Светлая и тёмная тема, English, Русский, Українська

| Пресеты и индикатор уровня | Компрессор и эквалайзер | Скорость и усиление |
|---|---|---|
| ![Пресеты и индикатор уровня](docs/img/presets-ru.png) | ![Компрессор и эквалайзер](docs/img/compressor-ru.png) | ![Скорость и усиление](docs/img/speed-ru.png) |

## Сайты с DRM

Netflix, Кинопоиск, Okko, Иви и другие сервисы с защитой DRM не дают расширениям обрабатывать звук: браузер отдаёт в Web Audio только тишину. Leveler распознаёт это до подключения, не трогает звук и пишет «Этот сайт не поддерживает обработку звука». Скорость там работает.

## Проверено

- Автотест в Chromium на локальной странице: `node store/tests/run.js` (звуковая цепочка, пресеты, настройки сайтов, горячие клавиши, резервная копия, откат для DRM/CORS, фоновые вкладки). Запускается в GitHub Actions для каждого pull request и push в `main`
- YouTube в Google Chrome: работает (проверил автор после перезагрузки вкладки)
- Twitch, другие плееры, Firefox: ещё не проверено. [Напишите](../../issues/new/choose), что получилось

## Новое в 1.5

- Временное сравнение оригинала с обработкой в текущей вкладке; после закрытия popup обработка возвращается.
- Отключение звуковой обработки для сайта, возврат пресета, сброс EQ/стерео и отмена последнего изменения.
- Выбор источника индикаторов, показ сжатия компрессором и снижения лимитером.
- Поиск, редактирование и копирование профилей сайтов. Копии включают настройки фоновых вкладок.
- Фоновое сохранение завершает запись после закрытия popup; недоступный контекст расширения не перехватывает звуковую цепочку.

## Вопросы

**Голоса тихие, а взрывы громкие. Что нажать?**<br>
Выберите пресет «Диалоги громче». Для просмотра ночью возьмите «Ночной режим»: он выравнивает звук сильнее. Этого достаточно, остальное можно не трогать.

**Можно ли сделать тихое видео громче 100%?**<br>
Да, до 400%. Ограничитель на выходе не даёт усиленному звуку перегружаться.

## Репозиторий

| Папка | Что внутри |
|---|---|
| [`extension/`](extension) | Исходники расширения (загрузка через `chrome://extensions` → Режим разработчика → Загрузить распакованное) |
| [`docs/`](docs) | Заметки по поддержке и скриншоты для README. Сайт живёт в [vkardin.github.io](https://github.com/vkardin/vkardin.github.io/tree/main/leveler) |
| [`store/`](store) | Тексты для магазинов, скриншоты, политика конфиденциальности, скрипты тестов и скриншотов |
| [`tools/`](tools) | `build.py` собирает `leveler-chrome-<версия>.zip` и `leveler-firefox-<версия>.zip` |
| [`.github/workflows/`](.github/workflows) | `test.yml` запускает проверки сборки и автотест; `release.yml` публикует релиз с обоими zip, когда в `main` приходит новая версия из `manifest.json` (или вручную: Actions → Release → Run workflow) |

## Конфиденциальность

Leveler не собирает данные и ничего никуда не отправляет: звук обрабатывается на вашем устройстве. [Политика конфиденциальности](store/PRIVACY.md).

## Обратная связь и поддержка

- Ошибки и идеи: [GitHub Issues](https://github.com/vkardin/leveler/issues) или [страница обратной связи](https://vkardin.github.io/leveler/ru/support.html)
- Программа бесплатная. Если она вам помогает, её можно поддержать на [Ko-fi](https://ko-fi.com/vkardin), [Donatello](https://donatello.to/vkardin) или [криптовалютой](https://vkardin.github.io/leveler/ru/#donate). Звезда здесь тоже помогает.

## Лицензия

[MIT](LICENSE) © vkardin

<!-- project-family:start -->
## Другие программы

<p><a href="https://vkardin.github.io/video-glow/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-glow-ru.svg" alt="Video Glow: Мягкий свет вокруг видео в цвет кадра"></a><a href="https://vkardin.github.io/snapt/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-snapt-ru.svg" alt="Snapt: Скриншот одной клавишей, стрелки сразу поверх"></a><a href="https://vkardin.github.io/video-drift/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-video-drift-ru.svg" alt="Video Drift: Видео в окошке поверх всего остального"></a><a href="https://vkardin.github.io/koly/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-koly-ru.svg" alt="Коли Є: Когда выключат и когда включат свет"></a><a href="https://vkardin.github.io/porih/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-porih-ru.svg" alt="Поріг: Маршрут курьера до самой двери, с кодом домофона"></a><a href="https://vkardin.github.io/blackoutmode/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-blackoutmode-ru.svg" alt="BlackoutMode: Ноутбук доживает до конца отключения"></a><a href="https://vkardin.github.io/tukk/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-tukk-ru.svg" alt="Tukk: Встряхнул телефон, загорелся фонарик"></a><a href="https://vkardin.github.io/klokko/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-klokko-ru.svg" alt="Klokko: Спокойные часы, пока телефон заряжается"></a><a href="https://vkardin.github.io/uni-homebot/ru/"><img align="top" width="33.33%" src="https://raw.githubusercontent.com/vkardin/vkardin/main/assets/readme/tile-uni-homebot-ru.svg" alt="UNI: Домашний сервер отвечает в Telegram"></a></p>

<p align="center"><a href="https://vkardin.github.io/ru/">Все программы</a> · <a href="https://github.com/vkardin">github.com/vkardin</a></p>
<!-- project-family:end -->
