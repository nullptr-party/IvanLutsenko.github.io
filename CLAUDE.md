# CLAUDE.md — IvanLutsenko.github.io

Личный сайт-портфолио (спикер, Android Tech Lead). Чистая статика, без сборки.

## Деплой и домен ⚠️ (главная пастка)

- Боевой домен: **https://lutsenko.dev** (куплен в Cloudflare). Хостинг — **Netlify**, мой сайт `ivanlutsenko`, собирается из `master` этой репы; www→apex и http→https — 301 на стороне Netlify. Не GitHub Pages: 404 на сайте — страница Netlify «Page not found».
- Старый домен **ivan.nullptr.party** обслуживает отдельный Netlify-сайт друга, собранный из этой же репы. Он целиком уходит 301 на lutsenko.dev с сохранением пути через `_redirects` (старые QR и ссылки на `res/**` живут). Первое правило — исключение для `google30cbb34ab6d9dcc3.html` (подтверждение Search Console для старого хоста): его и правило 301 не удалять и не менять местами. Правила только для `https://` — держатся на том, что Netlify сам отдаёт http→https 301 (проверено 2026-12-11).
- Репозиторий лежит под организацией `nullptr-party` (`github.com/nullptr-party/IvanLutsenko.github.io`). Адреса github.io (`ivanlutsenko.github.io`, `nullptr-party.github.io/...`) отдают 404 — сайт там не живёт.
- **Все абсолютные URL** (`og:image`, `og:url`, `twitter:image`, `canonical`, JSON-LD `url`/`image`) обязаны указывать на `https://lutsenko.dev`, иначе картинки/превью уходят через редирект или отдают 404 и в соцсетях не показываются.
- `netlify.toml` и CNAME в репо нет — домены и деплой настроены в панели Netlify; в репе только `_redirects` для старого домена.
- Деплой: push в `master` → Netlify подхватывает за 1–2 мин. Проверять изменения на lutsenko.dev.
- Telegram/соцсети агрессивно кешируют OG-превью. Принудительно обновить — прогнать ссылку через `@WebpageBot` в Telegram.

## Структура

- `index.html` — вся главная страница: разметка + CSS (`<style>`) + JS (`<script>`) инлайном. Внешних css/js нет, билда нет — правится напрямую.
- `plugins.html` — подстраница про маркетплейс `awac-ai-agent-plugins`, устроена так же (инлайн CSS/JS, три языка).
- `res/` — ассеты: картинки, PDF, шрифты и **самодостаточные презентации** (`ci-cd-lovestory*.html`, `crashlytics-talk.html`, `beetech-2026-pitch.html`) — каждая отдельный HTML-файл.
- В корне — favicon-набор, `site.webmanifest`.

## Версии плагинов на `plugins.html` — генерируются ⚠️

- Теги `tag-ver` и `tag-target` помечены `data-plugin="<id>"` и **правятся скриптом, не руками**: `scripts/sync-plugins.py` читает `.claude-plugin/marketplace.json` и `.agents/plugins/marketplace.json` из репы плагинов и переписывает их. Ручная правка переживёт до первого прогона.
- Прогоняет `.github/workflows/sync-plugins.yml`: по расписанию (ежечасно; GitHub задерживал суточный cron на 7–10 часов), по `workflow_dispatch` и на пуш в `master`. Коммитит от `github-actions[bot]` встроенным `GITHUB_TOKEN` — секретов и PAT не нужно, поэтому экшен и живёт здесь, а не в репе плагинов.
- Источник правды — **опубликованный** манифест на GitHub. Пока релиз плагина не запушен, сайт честно показывает старую версию.
- Всё остальное на странице — рукописная проза на трёх языках, скрипт её не трогает, а **проверяет**: появился плагин в манифесте — прогон падает, карточку и текст заводить руками.
- **Число плагинов пиши цифрой** («11 plugins», «11 плагинов», «11 плагінів») — скрипт переписывает его из манифеста, как версии. Число словом («ten plugins», «десять плагинов») валит прогон: оно бы молча устарело. Любое «N plugins / плагинов / плагінів» на этих двух страницах скрипт считает общим числом и перепишет — другое количество плагинов формулируй иначе («в трёх из них…»).
- Локально: `python3 scripts/sync-plugins.py --check` (только проверка) или `--local ../awac-ai-agent-plugins` (без сети).

## Трёхъязычность (en / uk / ru)

- Контент дублируется на 3 языках через атрибут `data-lang="en|uk|ru"`. Активный язык помечается классом `.active`; правило `[data-lang]:not(.active){display:none !important}` скрывает остальные.
- Переключатель — JS внизу `index.html`: хранит выбор в `localStorage` (`preferredLanguage`), дефолт `en`, обновляет `<html lang>`.
- **Добавляя любой текст — давай сразу все 3 языка** (en идёт первым и с `class="active"`). Иначе на части языков блок будет пустым.

## Галерея видео

- Карточка: `<div class="video-placeholder" data-video-id="<ID>" role="button" tabindex="0" aria-label="...">` с превью как `background-image` (`https://img.youtube.com/vi/<ID>/maxresdefault.jpg`).
- JS лениво подменяет плейсхолдер на `<iframe>` по клику и по Enter/Space (карточки доступны с клавиатуры).
- Новое видео = новая `.video-card` по образцу существующих + три языка + `aria-label`. Проверь, что превью отдаётся 200 (`maxresdefault.jpg`).

## Git / коммиты

- Личный репозиторий → сообщения свободные, imperative mood, English. Без AI-атрибуции (см. `~/CLAUDE.md`).
- `.claude/` не коммитить (в `.gitignore`).
- Коммитить и пушить только по явной просьбе.
