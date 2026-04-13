# final_autotest

Це репозиторій для практичної API-автоматизації на базі **Playwright + TypeScript**.

## Що це за проєкт

- Проєкт містить набір API-тестів для `JSONPlaceholder`.
- Основний фокус — перевірка HTTP-операцій `GET`, `POST`, `DELETE`.
- Налаштований автоматичний запуск тестів у GitHub Actions при `push` та `pull_request`.

## Технології

- Node.js
- Playwright (`@playwright/test`)
- TypeScript-конфіг Playwright
- GitHub Actions CI

## Структура

```text
.
├── .github/workflows/playwright.yml
├── pages/
├── tests/api.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
└── .ginignore
```

## Що перевіряють тести

Файл `tests/api.spec.ts` містить 6 API-тестів:

1. Отримання поста через `GET /posts/1`
2. Створення нового поста через `POST /posts`
3. Валідація списку постів через `GET /posts`
4. Повна перевірка полів відповіді для `POST /posts`
5. Негативний кейс `GET /posts/9999` (404)
6. `DELETE /posts/1` з перевіркою ідемпотентності

## Локальний запуск

1. Встановити залежності:

```bash
npm ci
```

2. Встановити браузери Playwright:

```bash
npx playwright install
```

3. Запустити API-тести:

```bash
npx playwright test tests/api.spec.ts
```

4. Відкрити HTML-звіт (після запуску):

```bash
npx playwright show-report
```

## CI (GitHub Actions)

Workflow: `.github/workflows/playwright.yml`

Запускається на:
- `push` у `main` і `master`
- `pull_request` у `main` і `master`
- ручний запуск через `workflow_dispatch`

Кроки CI:
- checkout коду
- setup Node.js 20
- `npm ci`
- `npx playwright install --with-deps`
- `npx playwright test tests/api.spec.ts`
- завантаження `playwright-report` як artifact

## Призначення репозиторію

Репозиторій слугує як мінімальний, робочий шаблон для API-автотестів на Playwright з готовим CI-пайплайном.
