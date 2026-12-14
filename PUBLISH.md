# Публикация на GitHub Pages

Сайт уже готов: все файлы лежат в корне этой папки, `index.html` — главная.
GitHub Pages отдаёт такие сайты по адресу `https://<логин>.github.io/<репозиторий>/`.

## Вариант 1 — через сайт GitHub (без установки программ)

1. Зайдите на github.com и создайте репозиторий, например `umnyi-navigator`. Видимость — **Public** (для бесплатного Pages).
2. На странице пустого репозитория нажмите **Add file → Upload files**.
3. Перетащите туда **всё содержимое этой папки** (не саму папку, а файлы: `index.html`, `search.html`, `navigator.html`, `transport.html`, `app.html`, `assets`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `README.md`).
4. Commit changes.
5. **Settings → Pages**: Source — `Deploy from a branch`, Branch — `main`, папка `/ (root)`, Save.
6. Через 1–2 минуты сайт откроется по адресу `https://<логин>.github.io/umnyi-navigator/`.

## Вариант 2 — через Git (если установлен)

```bash
cd umnyi-navigator
git init
git add .
git commit -m "Умный навигатор: сайт и PWA"
git branch -M main
git remote add origin https://github.com/<логин>/umnyi-navigator.git
git push -u origin main
```
Дальше — включить Pages в Settings → Pages.

## Что заменить после публикации

В `robots.txt` и `sitemap.xml` сейчас стоит `example.ru`. Замените на реальный адрес:
- `robots.txt` → строка `Sitemap: https://<логин>.github.io/umnyi-navigator/sitemap.xml`
- `sitemap.xml` → все `<loc>` на `https://<логин>.github.io/umnyi-navigator/...`

Потом добавьте сайт в **Яндекс.Вебмастер** (webmaster.yandex.ru) и **Google Search Console** — без этого страницы не попадут в поиск.

## Свой домен

`<логин>.github.io/<репозиторий>` — бесплатный адрес. Если нужен свой (например `умный-навигатор.рф`):
1. Купить домен у регистратора (REG.RU, Timeweb, Beget) — от ~200 ₽/год.
2. **Settings → Pages → Custom domain** — вписать домен.
3. У регистратора прописать CNAME `www` → `<логин>.github.io` и A-записи на IP GitHub Pages.
4. Включить **Enforce HTTPS**.

Домен `*.github.io` бесплатный; покупку и оплату своего домена нужно оформить самостоятельно.

## APK

APK собирается из онлайн-версии: после публикации откройте https://www.pwabuilder.com, вставьте адрес сайта и скачайте готовый Android-пакет. Положите файл рядом с `index.html` как `app.apk` — кнопка «Скачать APK» на странице «приложение» начнёт его отдавать.
