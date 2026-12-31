# Материалы проекта

Этот документ — каталог реально загруженных в репозиторий исходных материалов. Он не является журналом коммитов: история добавления файлов хранится в Git.

## Графические референсы

| Файл в корне репозитория | Содержание | Назначение |
|---|---|---|
| `assets/references/holiday-poster.webp` | Рождественский постер: олень, ёлка, гирлянды, зелёно-золотой свет | Основной ориентир по атмосфере, палитре и праздничному свечению |
| `assets/references/olive-tree-graphic.png` | Светлая графичная ёлка на оливковом фоне с бусами-гирляндами | Ориентир по силуэтной графике, простоте композиции и печатной фактуре |
| `assets/references/green-sleigh-poster.webp` | Зелёный постер с ярким лучом света, оленями и санями | Ориентир по драматическому освещению и крупной композиции |

Это референсы, а не обязательные готовые фоны или элементы для прямого копирования. При разработке нужно адаптировать их визуальные принципы под содержание сайта.

## Шрифты

Исходные архивы собраны в `assets/fonts/sources/`.

| Архив | Обнаруженные файлы внутри | Роль |
|---|---|---|
| `Geist.zip` | Variable TTF для обычного и italic начертания; статические TTF веса; `OFL.txt`, `README.txt` | Основной шрифт сайта; на сайте используется сжатое variable начертание WOFF2 |
| `A24.zip` | `A24-Regular.otf` | Декоративный акцент |
| `Advaken-Sans.zip` | `Advaken_Sans.otf`, `readme_215.txt`, `COPYRIGHT.txt` | Декоративный акцент |
| `Midflite-C.zip` | `Midflite-C.ttf`, README и файлы лицензии/авторских прав | Декоративный акцент |
| `Nauryz-Red-Keds.zip` | `NauryzRedKeds.ttf`, `COPYRIGHT.txt` | Декоративный акцент |
| `Soledago.zip` | `Soledago.ttf` | Декоративный акцент |

### Текущая реализация шрифтов

- Geist используется для основного текста; A24, Advaken Sans, Midflite C, Nauryz Red Keds и Soledago — для заголовков.
- Сайт загружает локальные WOFF2 из `public/fonts/`. Исходные TTF и OTF сохранены в `assets/fonts/originals/`.
- Chetkiy не используется и удалён из репозитория по просьбе пользователя.
- Перед финальной публикацией проверить кириллическое покрытие и лицензии на встраивание файлов шрифтов.

## Что пока не подтверждено

- Кириллическое покрытие используемых декоративных шрифтов.
- Условия лицензирования и встраивания декоративных гарнитур.
- Какие изображения и декоративные элементы войдут в финальные месячные сцены.

## Правило для следующих чатов

При работе с референсами и исходными архивами используй актуальные пути из этой таблицы. Не скачивай повторно те же материалы без причины.


## Иллюстрации сайта

Оригиналы находятся в `assets/illustrations/originals/`, золотые версии — в `public/illustrations/`. Перекраску можно повторить командой `./assets/illustrations/prepare.ps1`. После неё SVG можно оптимизировать через SVGO с конфигурацией `assets/illustrations/svgo.config.mjs`.

Каждый месяц использует свой SVG без повторяющихся дополнительных украшений.

| Месяц | Иллюстрация и источник |
| --- | --- |
| Январь | [Snowflake 01, Tom Adams, public domain](https://commons.wikimedia.org/wiki/File:Snowflake_01.svg) |
| Февраль | [Envelope, Openclipart, CC0](https://openclipart.org/detail/46813/envelope) |
| Март | [Wyspianski Rose, Openclipart, CC0](https://openclipart.org/detail/182783/wyspianski-rose) |
| Апрель | [Lutz — Narcissus 1, E. G. Lutz, 1921, Openclipart, CC0](https://openclipart.org/detail/354241/lutz-narcissus-1-outline) |
| Май | [Daisy chain, Firkin, CC0](https://openclipart.org/detail/259279/daisy-chain) |
| Июнь | [Farfalla 02 side, Francesco Rollandin, CC0](https://openclipart.org/detail/102403/architetto-farfalla-02-side) |
| Июль | [Sun woodcut, johnny_automatic, CC0](https://openclipart.org/detail/551/sun-woodcut) |
| Август | [Sunflower, Walter Crane, Openclipart, CC0](https://openclipart.org/detail/7406/sunflower) |
| Сентябрь | [Autumn leaves, johnny_automatic, CC0](https://openclipart.org/detail/81643/autumn-leaves-by-johnny_automaticjohnny_automaticautumnfallfall2010leafleaves) |
| Октябрь | [Acorn 5, Firkin, CC0](https://openclipart.org/detail/245385/acorn-5) |
| Ноябрь | [Candle silhouette, Firkin, CC0](https://openclipart.org/detail/229927/candle-silhouette) |
| Декабрь | [Christmas Winter Scene 94, American Type Founders, 1923, public domain](https://commons.wikimedia.org/wiki/File:Christmas_Winter_Scene_94.svg) |

Для обложки используется [Christmas tree, johnny_automatic, CC0](https://openclipart.org/detail/1969). Декоративная звезда — [Star, msting, CC0](https://openclipart.org/detail/346337/star). Цвета SVG адаптированы к палитре сайта.

Колокольчик на экране начала — [Christmas Bell 193, American Type Founders, 1923](https://commons.wikimedia.org/wiki/File:Christmas_Bell_193.svg), общественное достояние.

В public/audio/its-going-down-now.ogg размещена предоставленная пользователем запись Azumi Takahashi, Lotus Juice, アトラスサウンドチーム, ATLUS GAME MUSIC — It's Going Down Now для музыкального сопровождения сайта.

Для тяжёлых иллюстраций розы и венка сайт использует прозрачные PNG размером до 1800 пикселей по длинной стороне. Исходные SVG сохранены рядом.

Фотографии января хранятся в public/photos/january и показываются в порядке, заданном автором.



## Иллюстрации для статистики и историй

Используются работы из Openclipart. Исходные SVG сохранены в `assets/illustrations/web-originals/`. Полутона исходных рисунков преобразуются в прозрачность золотой краски, белый фон становится прозрачным. Палитра адаптирована скриптом `assets/illustrations/prepare-web-art.mjs`. Иллюстрации загружаются из `public/illustrations/web-*.svg`.

| Мотив | Источник |
| --- | --- |
| Книги | [Books](https://openclipart.org/detail/7462) |
| Календарь | [Calendrier / calendar](https://openclipart.org/detail/104197) |
| Часы | [Grandfather clock](https://openclipart.org/detail/261134) |
| Счёты | [Abacus](https://openclipart.org/detail/239139) |
| Телефон | [Super Old Phone](https://openclipart.org/detail/320423) |
| Песочные часы | [Hourglass](https://openclipart.org/detail/262372) |
| Книга | [Open book](https://openclipart.org/detail/7555) |
| Конверт | [Letters](https://openclipart.org/detail/1187) |
| Дом | [House 4](https://openclipart.org/detail/232625) |
| Кольцо | [Ring](https://openclipart.org/detail/275892) |
| Письмо | [Landscape Parchment Background](https://openclipart.org/detail/3026) |
| Перо | [Quill and Ink](https://openclipart.org/detail/319835) |


Для финальной страницы используется предоставленный пользователем трек Wilbur Soot - Saline Solution, сохранённый в public/audio/saline-solution.ogg.

После месяцев используется предоставленный трек Eyedress, Dent May - Something About You из public/audio/something-about-you.ogg.

## Падающие иллюстрации

Исходные SVG скачаны в public/ambient-art с Openclipart. В браузере они окрашиваются в оттенок месяца и используются как полупрозрачные частицы.

| Месяц | Источник |
| --- | --- |
| Январь | [Snowflake outline](https://openclipart.org/detail/25932/snowflake-outline) |
| Февраль | [Envelope 2](https://openclipart.org/detail/5333/envelope-2) |
| Март | [Lutz - Rose](https://openclipart.org/detail/353965/lutz-rose) |
| Апрель | [Lutz - Narcissus 1](https://openclipart.org/detail/354241/lutz-narcissus-1-outline) |
| Май | [Lutz - Daisy 1](https://openclipart.org/detail/354269/lutz-daisy-1-outline) |
| Июнь | [Papilio turnus, Thomas Say](https://openclipart.org/detail/19659/butterfly-%28papilio-turnus%29-side-view-by-jbruce) |
| Июль | [Sun woodcut](https://openclipart.org/detail/551/sun-woodcut) |
| Август | [Sunflower, Walter Crane](https://openclipart.org/detail/7406/sunflower) |
| Сентябрь | [Maple Leaf](https://openclipart.org/detail/322843/maple-leaf) |
| Октябрь | [Acorn 5](https://openclipart.org/detail/245385/acorn-5) |
| Ноябрь | [Candle silhouette](https://openclipart.org/detail/229927/candle-silhouette) |
| Декабрь | [Fir branch with cones](https://openclipart.org/detail/173819/fir-branch-with-cones) |
