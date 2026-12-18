# Запчасти для ВАЗ 2108

Каталог запчастей и аксессуаров для ВАЗ 2108 из шести магазинов Челябинска с ценами, фото и сравнением цен.

Сайт: https://shuraaas.github.io/vaz2108-parts/

## Разработка

Нужен Node 20.19+.

```bash
npm install
npm run dev
```

`npm run build` собирает сайт в `dist/`: один `index.html` со всем кодом и данными и картинки `s*.webp`. Такой `index.html` открывается и с диска, без сервера.

## Папки

| Папка | Что там |
|-------|---------|
| `src/` | приложение на React и TypeScript |
| `src/catalog.json` | данные для страницы, их пишет `npm run data`; в git не попадает |
| `public/` | картинки-спрайты `s*.webp` |
| `scripts/` | сбор и подготовка данных |
| `data/` | собранные данные по магазинам |
| `data/images/` | исходные фото товаров, в git не попадают |

Данные магазинов:

| Папка | Магазин |
|-------|---------|
| `data/baza-vaza/` | База Ваза |
| `data/dinamika74/` | Динамика 74 (белые-детали.рф) |
| `data/planetavto/` | Планета Авто |
| `data/interkom/` | Интерком-Л |
| `data/avtoshop74/` | Автошоп 74 |
| `data/cs20/` | CS20 |

## Обновление данных

Нужен Python с Pillow для картинок.

```bash
node scripts/build.mjs
node scripts/match2.mjs
python scripts/sprite.py
npm run build
```

- `build.mjs` объединяет товары магазинов в `data/combined.json` и раскладывает их по категориям.
- `match2.mjs` ищет одинаковые товары в разных магазинах: `data/cmp.json`.
- `sprite.py` собирает фото из `data/images/` в `public/s*.webp` и пишет `data/spritemap.json`.
- `scripts/export.mjs` (`npm run data`, запускается сам перед `dev` и `build`) готовит `src/catalog.json`.

Сбор данных с сайтов: `crawl.mjs` и `cats.mjs` (База Ваза), `crawl2.mjs` и `crawl2b.mjs` (Динамика 74), `crawl3.mjs` и `crawl3b.mjs` (Планета Авто), `crawl4.mjs` (Интерком-Л), `crawl6.mjs` (CS20). Автошоп 74 собран через Store API WooCommerce: `/wp-json/wc/store/v1/products?category=72`.

## Публикация

После push в `main` GitHub Action `.github/workflows/pages.yml` собирает сайт и выкладывает `dist/` на GitHub Pages. В настройках репозитория Settings → Pages → Source должно стоять «GitHub Actions».
