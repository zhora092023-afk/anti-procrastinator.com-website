# Anti-Procrastinator — сайт

Статический двуязычный лендинг научно-популярного проекта о прокрастинации.
Объясняет природу прокрастинации и ведёт в приложение **CutTails** — [app.cuttails.com](https://app.cuttails.com).

## Стек

Чистый статический сайт без сборки и зависимостей:

- **HTML5** — две самодостаточные страницы (`ru/index.html`, `en/index.html`) + корневой редирект;
- **CSS3** — один файл `css/styles.css` (CSS-переменные, Grid/Flex, адаптив вплоть до 1920px+);
- **Vanilla JS (ES6+)** — `js/main.js`: конфиг и тест «какой вы прокрастинатор»;
- **Яндекс.Метрика** — счётчик №114655816 на всех страницах.

Сборщиков, `package.json` и `node_modules` нет — сайт открывается и деплоится как есть.

## Структура

```
index.html        корневой редирект по языку браузера (RU/EN) + Метрика
ru/index.html     русская версия
en/index.html     английская версия
ru/privacy.html   политика конфиденциальности (RU)
en/privacy.html   политика конфиденциальности (EN)
css/styles.css    все стили
js/main.js        конфиг + тест
favicon.svg       иконка сайта (SVG)
apple-touch-icon.png  иконка для iOS (180×180)
og-image.png      превью для соцсетей (Open Graph / Twitter, 1200×630)
CNAME             домен для GitHub Pages
robots.txt        правила для краулеров
sitemap.xml       карта сайта с hreflang-альтернативами
```

## Локализация

Две версии сайта — отдельные самодостаточные страницы `/ru/` и `/en/` с корректными
`<html lang>`, `canonical` и `hreflang`. Корневой `index.html` определяет язык браузера
и перенаправляет (`navigator.language`), с запасными ссылками в `<noscript>`.

**Как добавить язык:**
1. Скопировать `en/index.html` → `<lang>/index.html`, перевести тексты, поменять `lang` и `hreflang`.
2. Продублировать строки теста в `js/main.js` (`QUIZ`, `TYPE_INFO`) — сейчас там ключи `ru`/`en`.
3. Добавить URL в `sitemap.xml` и ссылку в переключатель языков (`.langs`).

## Демо-ссылки и приложение

Все кнопки «Попробовать демо CutTails» и CTA после теста ведут на **https://app.cuttails.com**
(открываются в новой вкладке с `rel="noopener"`). Адрес задаётся в двух местах — держать в синхроне:

- `href` демо-кнопок в `ru/index.html` и `en/index.html`;
- `CONFIG.demoUrl` в `js/main.js` — для CTA теста, где добавляется `?type=…&source=site-quiz`.

## Локальный запуск

- Быстро: открыть `ru/index.html` или `en/index.html` двойным кликом (JS теста работает и по `file://`).
- Правильно: из корня проекта запустить
  ```
  python -m http.server 8000
  ```
  и открыть http://localhost:8000

## Публикация

GitHub Pages: содержимое ветки `main` раздаётся из корня репозитория, домен берётся из `CNAME`.
Любой статический хостинг (Netlify, Timeweb и т. п.) — просто залить содержимое корня.

## Аналитика и приватность

Счётчик Яндекс.Метрики (№114655816) с `webvisor` и `clickmap` подключён на всех страницах.
Подробности обработки данных — на страницах политики конфиденциальности:
`ru/privacy.html` и `en/privacy.html` (ссылки в футере). Страницы добавлены в `sitemap.xml`.

## SEO, соцсети и иконки

- Мета-теги **Open Graph** и **Twitter** (`summary_large_image`) с превью `og-image.png` (1200×630).
- **JSON-LD** разметка: `WebSite` + `Organization` и `FAQPage` (по вопросам из блока FAQ).
- Иконки: `favicon.svg` (масштабируемая) + `apple-touch-icon.png` для iOS; задан `theme-color`.
