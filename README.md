# Практична 6 — конвеєр CI/CD

Бровинський Максим, 23ПР2. Курс «Web-програмування».

Навчальний застосунок на Vite з функцією `slugify`, тестами Vitest і лінтером ESLint.
CI (`.github/workflows/ci.yml`) перевіряє стиль, тести й збірку на Node 20 і 22;
CD (`.github/workflows/deploy.yml`) публікує збірку на GitHub Pages лише після успішних тестів.

```bash
npm ci
npm run verify   # lint + test + build
npm run dev
```

Змінні середовища: скопіюйте `.env.example` у `.env`. `VITE_API_URL` — публічна адреса API,
потрапляє в клієнтський бандл, тому таємниці через `VITE_*` передавати не можна.
