# Game Hub

MVP-платформа для публікації та завантаження ігор. Next.js + Vercel, без бази даних.

## Можливості

- Каталог ігор з картками та сторінкою деталей
- Завантаження ігор (upload) з метаданими та обкладинкою
- Завантаження файлів гри (download)
- i18n: 20 мов у конфігурації, повний переклад UI — **українська**
- Зберігання без БД: `data/games.json` + файли в `public/uploads/`

## Швидкий старт

```bash
cd game-hub
npm install
npm run dev
```

Відкрий [http://localhost:3000/uk](http://localhost:3000/uk)

## Деплой на Vercel

1. Запуш `game-hub/` у GitHub (окремий репозиторій або підпапка)
2. Імпортуй проєкт на [vercel.com](https://vercel.com)
3. Root Directory: `game-hub` (якщо в підпапці)
4. Deploy

**Важливо для MVP:** на Vercel файлова система read-only. Каталог і завантаження (download) працюють з файлами, що вже в репозиторії. **Upload нових ігор** працює лише локально (`npm run dev`). Для продакшен-upload підключи [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) або базу даних.

### Додати гру для Vercel (без upload API)

1. Поклади файл гри в `public/games/` або `public/uploads/`
2. Додай запис у `data/games.json`
3. Закоміть і задеплой

## Структура

```
game-hub/
├── app/
│   ├── [locale]/          # Сторінки з i18n
│   └── api/               # REST API (games, upload, download)
├── components/            # UI-компоненти
├── data/games.json        # Каталог ігор (JSON замість БД)
├── lib/                   # Логіка та i18n
├── messages/uk.json       # Переклади (додай en.json, pl.json…)
└── public/
    ├── covers/            # Обкладинки за замовчуванням
    ├── games/             # Демо-файли
    └── uploads/           # Завантажені файли (локально)
```

## Додати нову мову

1. Скопіюй `messages/uk.json` → `messages/en.json` (переклади)
2. Додай локаль у `activeLocales` у `lib/i18n/config.ts`

## Технології

- Next.js 15 (App Router)
- next-intl
- Tailwind CSS 4
- TypeScript
