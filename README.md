# Запчасти для ВАЗ 2108

Каталог запчастей и аксессуаров для ВАЗ 2108 из шести магазинов Челябинска с ценами, фото и сравнением цен.

Сайт: https://shuraaas.github.io/vaz2108-parts/

## Папки

| Папка | Что там |
|-------|---------|
| `site/` | готовый сайт: `index.html` и картинки-спрайты `s*.webp`. Его выкладывает GitHub Pages |
| `src/template.html` | шаблон страницы: вёрстка, стили и скрипт |
| `scripts/` | сбор данных и сборка страницы |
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

## Сборка

Нужны Node 18+ и, для картинок, Python с Pillow.

```bash
node scripts/build.mjs
node scripts/match2.mjs
python scripts/sprite.py
node scripts/page.mjs
```

- `build.mjs` объединяет товары магазинов в `data/combined.json` и раскладывает их по категориям.
- `match2.mjs` ищет одинаковые товары в разных магазинах: `data/cmp.json`.
- `sprite.py` собирает фото из `data/images/` в `site/s*.webp` и пишет `data/spritemap.json`.
- `page.mjs` подставляет данные в `src/template.html` и пишет `site/index.html`.

Если менялся только шаблон, достаточно `node scripts/page.mjs`.

Сбор данных с сайтов: `crawl.mjs` и `cats.mjs` (База Ваза), `crawl2.mjs` и `crawl2b.mjs` (Динамика 74), `crawl3.mjs` и `crawl3b.mjs` (Планета Авто), `crawl4.mjs` (Интерком-Л), `crawl6.mjs` (CS20). Автошоп 74 собран через Store API WooCommerce: `/wp-json/wc/store/v1/products?category=72`.

## Публикация

После push в `main` с изменениями в `site/` GitHub Action `.github/workflows/pages.yml` выкладывает папку `site/` на GitHub Pages. В настройках репозитория Settings → Pages → Source должно стоять «GitHub Actions».
