# Клонирование под нового клиента

## Что менять
| Файл | Что |
|---|---|
| `src/config/client.ts` | **Всё**: название, город, адрес, телефон, WhatsApp, Instagram, `accent`, тексты RU/KZ, прайс, врач, график, акция, рассрочка, ссылка 2ГИС |
| `public/images/logo.png`, `hero.jpg`, `doctor.jpg` | Фото (нет файла — покажется заглушка) |
| Vercel → Environment Variables | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |

Остальной код не трогаем. Если у бизнеса нет врача/рассрочки — удалите соответствующую `<section>` в `src/app/page.tsx` и кнопку в `src/app/bio/page.tsx`.

## Промпт для быстрого клонирования
```
Это шаблон сайта-визитки на Next.js (src/config/client.ts хранит все данные). Адаптируй под новый бизнес, меняя ТОЛЬКО client.ts (и при необходимости секции в page.tsx):
- Название / ниша: …
- Город, адрес: …
- Телефон / WhatsApp / Instagram: …
- Акцентный цвет и стиль: …
- Триггеры доверия и акция: …
- Прайс/услуги: …
- Специалист (имя, стаж, график): …
- График работы: …
Тексты на RU и живой естественный KZ (не калька). Замени «врач» на подходящую роль (мастер, тренер и т.п.), обнови названия секций в client.ui. В конце запусти npm run build и исправь ошибки.
```

## Чеклист деплоя на Vercel
- [ ] `npm install && npm run build` проходит локально
- [ ] Положить фото в `public/images/` (logo.png, hero.jpg, doctor.jpg)
- [ ] Создать бота в @BotFather, взять токен; chat id — у @userinfobot (и нажать Start у бота)
- [ ] Залить в новый GitHub-репозиторий → Vercel → Add New Project → Import
- [ ] Environment Variables: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (Production) → Deploy
- [ ] Открыть `сайт/?me=1` на своих устройствах — исключить свои визиты (`?me=0` — вернуть)
- [ ] Проверить: визит приходит в Telegram через ~3 сек, клик WhatsApp и смена RU/KZ тоже
- [ ] В шапку Instagram поставить ссылку `https://домен/bio`
- [ ] Подключить домен (Settings → Domains), обновить `mapUrl` на прямую ссылку 2ГИС
