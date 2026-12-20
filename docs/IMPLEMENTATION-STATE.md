# Журнал реализации CRM

[Требования](../PLAN.md) · [Архитектура](ARCHITECTURE.md) · [Задачи и приёмка](BACKLOG.md)

## 20.12.2026 · Этап 1. Самостоятельная сборка

- Проверены SHA256SUMS выпуска и SHA-256 vendor/ui.tgz. После блокировки записи в кеш npm первая генерация прервалась. Повторный запуск в новом временном каталоге прошёл успешно. Перенесены только файлы из 1.5, исходный PLAN.md сохранил контрольную сумму.
- В репозитории и во временном проекте без соседних исходников прошли npm ci --prefer-offline --no-audit, npm ls react react-dom, npm test (1 из 1) и npm run build. AI Business UI 1.0.0, одна пара React и React DOM 19.3.1. npm предупредил о незаданных правилах allowScripts для esbuild и fsevents. Настройки npm не менялись.
- На npm run dev в изолированном проекте временный Playwright в Chrome проверил поиск «Сев», смену темы на indigo с сохранением ввода и открытие «Север». Это проверка учебного Records. Сценарии CRM запланированы на этап 3.

Ветка `chore/project-bootstrap`. Изменены .gitignore и LICENSE. Добавлены PLAN.md, AGENTS.md, документы в docs/, index.html, package.json, package-lock.json, tsconfig.json, test.mjs, src/ и vendor/ui.tgz. README сохранён.

Далее — заменить учебный реестр экраном «Клиенты». Проверка чистого клона и GitHub Actions запланированы на этап 4.

[Коммит реализации 40e1b17](https://github.com/letenkov/ai-business-ui-demo-crm/commit/40e1b17463209e86f677712debc1198a1b6446ed) отправлен в origin. Открыт [PR #1](https://github.com/letenkov/ai-business-ui-demo-crm/pull/1) в main. Включение PLAN.md и vendor/ui.tgz проверено через git ls-files.
