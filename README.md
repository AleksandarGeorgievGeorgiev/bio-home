# Био Хоум Инжинеринг – уебсайт

Статичен сайт на [Astro](https://astro.build) + Tailwind CSS 4. Съдържанието е в Markdown/JSON файлове в репото и се редактира от клиента през [Sveltia CMS](https://github.com/sveltia/sveltia-cms) на адрес `/admin`.

## Разработка

Изисква Node.js ≥ 22.23 (`nvm use`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # проверка на типовете + build в dist/
```

Сайтът е на https://biohomebg.com (може да се смени с `SITE_URL` при build).

## Съдържание

| Какво | Къде |
| --- | --- |
| Продукти (серии с варианти и цени в €) | `src/content/products/*.md` |
| Марки | `src/content/brands/*.json` |
| Услуги | `src/content/services/*.md` |
| Фирмени данни, телефони, адрес, работно време | `src/data/site.json` |
| Снимки на продукти | `src/assets/products/` |

Схемата е в `src/content.config.ts`, а полетата за CMS-а – в `public/admin/config.yml`.

## Форма за запитване

Всички страници са статични; само `POST /api/quote` (`src/pages/api/quote.ts`) работи като Cloudflare Worker. Запитването се валидира, проверява се с Cloudflare Turnstile и се изпраща по имейл чрез Email Routing (`send_email` binding в `wrangler.jsonc`).

Локално: `cp .dev.vars.example .dev.vars`. Имейлите не се изпращат реално – записват се в `.wrangler/tmp/email/` и се виждат в лога на `npm run dev`.

### Настройка в Cloudflare (еднократно)

1. Домейнът да е в Cloudflare и да е включен **Email Routing**; адресът на получателя да е потвърден (Destination address).
2. Turnstile: публичният ключ е в `src/lib/turnstile.ts`. Тайният ключ се задава с `npx wrangler secret put TURNSTILE_SECRET`, а разрешените домейни – с `TURNSTILE_HOSTNAMES=biohomebg.com,www.biohomebg.com`.
3. Променливи на Worker-а: `QUOTE_FROM` (адрес от домейна) и `QUOTE_TO` (потвърденият получател).
4. `npm run deploy` или Workers Builds, свързан с GitHub репото.

След промяна в `wrangler.jsonc`: `npm run cf-typegen`.

## Стари адреси

`public/_redirects` пренасочва (301) адресите от предишната Vue версия към новите.
