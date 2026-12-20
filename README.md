# CRM · Карточка клиента

**[Открыть демо CRM](https://letenkov.github.io/ai-business-ui-demo-crm/)**

Найдите клиента по части названия, проверьте контакт и вернитесь к той же строке списка с клавиатуры. Демо построено на React, TypeScript, Vite и [AI Business UI 1.0.0](https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0).

![Список из трёх клиентов со статусами и фокусом в поле поиска, тема emerald](docs/screenshots/emerald-1440-list.png)

## Запуск

Нужны Git, Node.js 26.15.1 и npm 11.21.3. Архив библиотеки и lockfile входят в репозиторий. Отдельно клонировать дизайн-систему не требуется.

```sh
git clone https://github.com/letenkov/ai-business-ui-demo-crm.git
cd ai-business-ui-demo-crm
npm ci
npm run dev
```

Откройте адрес из вывода Vite, обычно [localhost:5173](http://localhost:5173/). Для остановки нажмите Ctrl+C.

## Проверка с клавиатуры

1. Клавишей Tab перейдите в поле «Название клиента» и введите `парус`. Регистр и пробелы по краям не влияют на поиск.
2. Нажмите Tab, затем Enter. Откроется карточка «Бюро Парус» с контактом «Анна К.». Фокус окажется на заголовке.
3. Нажмите Tab и Enter на кнопке «Назад к списку». Запрос останется в поле, фокус вернётся на «Бюро Парус».
4. Дважды нажмите Shift+Tab, затем Enter на кнопке «Очистить». В списке снова три клиента.
5. Введите `zzz`, чтобы увидеть пустой результат. Очистите запрос и попробуйте другую тему.

Тема по умолчанию — emerald. Кнопка в заголовке переключает emerald и indigo. Поиск и выбор сохраняются при смене темы и посещении раздела «О проекте».

| Карточка на телефоне · 360 px | Пустой результат · 768 px |
| --- | --- |
| <img src="docs/screenshots/emerald-360-card.png" width="300" alt="Карточка Бюро Парус с контактом и фокусом на заголовке"> | <img src="docs/screenshots/indigo-768-empty.png" width="510" alt="В теме indigo запрос zzz даёт сообщение Совпадений нет"> |

## Данные и ограничения

Все три организации и контакт вымышлены. При отсутствии контакта строка с ним скрыта. Состояние хранится в памяти страницы. Перезагрузка возвращает начальную тему, пустой поиск и полный список. Приложение работает без backend, авторизации, внешних API и записи данных.

## Проверки и сборка

```sh
npm ls react react-dom
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Сборка проверяет типы приложения и тестов, затем создаёт статический каталог `dist/`. Playwright самостоятельно запускает сервер на порту 5188. Для проверки готовой сборки на macOS или Linux выполните `PW_PREVIEW=1 npm run test:e2e`. Этот набор использует порт 4188 и дополнительно проверяет пути JS и CSS после перезагрузки.

Для просмотра сборки выполните `npm run preview` и откройте [локальную страницу проекта](http://localhost:4173/ai-business-ui-demo-crm/). При занятом порте используйте адрес из вывода Vite. В разработке приложение доступно от корня, в сборке — по пути `/ai-business-ui-demo-crm/`.

[GitHub Actions](.github/workflows/ci.yml) проверяет PR в main и изменения main. После успешной проверки main обновляется [демо на GitHub Pages](https://letenkov.github.io/ai-business-ui-demo-crm/). [Управление публикацией и откат](docs/PAGES.md).

## Устройство проекта

- [App.tsx](src/App.tsx) управляет меню, темой и состоянием поиска.
- [clients.ts](src/adapters/clients.ts) содержит синтетические записи и функции поиска.
- [ClientDirectory.tsx](src/screens/ClientDirectory.tsx) отвечает за список, карточку и перенос фокуса.
- [Конфигурация тем](src/theme/config.ts) подключает базовые стили и две палитры через публичный API.

[Архитектура](docs/ARCHITECTURE.md) · [Приёмка](docs/ACCEPTANCE.md) · [План](PLAN.md) · [Задачи](docs/BACKLOG.md) · [Журнал реализации](docs/IMPLEMENTATION-STATE.md) · [Правила разработки](AGENTS.md)

## Зависимости и лицензия

Демо распространяется по [Apache-2.0](LICENSE). Copyright 2026 Eugene Letenkov.

[AI Business UI 1.0.0](https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0) © 2026 Eugene Letenkov, [Apache-2.0](https://github.com/letenkov/ai-business-ui/blob/v1.0.0/LICENSE). Опубликованный архив хранится без изменений в `vendor/ui.tgz`. Его SHA-256 — `63b5f59de7653f10cf78cd84f245b9ca2458425a8a2701a0ce4c1fb7a79ae9c4`. Сверить файл можно командой `shasum -a 256 vendor/ui.tgz`.

[Тексты лицензий](public/licenses.txt) включаются в сборку. Версия приложения ведётся отдельно от версии дизайн-системы.
