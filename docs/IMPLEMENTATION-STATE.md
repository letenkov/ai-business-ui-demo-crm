# Журнал реализации CRM

[Требования](../PLAN.md) · [Архитектура](ARCHITECTURE.md) · [Задачи и приёмка](BACKLOG.md)

## 20.12.2026 · Этап 1. Самостоятельная сборка

- Проверены SHA256SUMS выпуска и SHA-256 vendor/ui.tgz. После блокировки записи в кеш npm первая генерация прервалась. Повторный запуск в новом временном каталоге прошёл успешно. Перенесены только файлы из 1.5, исходный PLAN.md сохранил контрольную сумму.
- В репозитории и во временном проекте без соседних исходников прошли npm ci --prefer-offline --no-audit, npm ls react react-dom, npm test (1 из 1) и npm run build. AI Business UI 1.0.0, одна пара React и React DOM 19.3.1. npm предупредил о незаданных правилах allowScripts для esbuild и fsevents. Настройки npm не менялись.
- На npm run dev в изолированном проекте временный Playwright в Chrome проверил поиск «Сев», смену темы на indigo с сохранением ввода и открытие «Север». Это проверка учебного Records. Сценарии CRM запланированы на этап 3.

Ветка `chore/project-bootstrap`. Изменены .gitignore и LICENSE. Добавлены PLAN.md, AGENTS.md, документы в docs/, index.html, package.json, package-lock.json, tsconfig.json, test.mjs, src/ и vendor/ui.tgz. README сохранён.

Далее — заменить учебный реестр экраном «Клиенты». Проверка чистого клона и GitHub Actions запланированы на этап 4.

[Коммит реализации 40e1b17](https://github.com/letenkov/ai-business-ui-demo-crm/commit/40e1b17463209e86f677712debc1198a1b6446ed) отправлен в origin. Открыт [PR #1](https://github.com/letenkov/ai-business-ui-demo-crm/pull/1) в main. Включение PLAN.md и vendor/ui.tgz проверено через git ls-files.

PR #1 объединён с main после согласования. Merge-коммит [bb09fe5](https://github.com/letenkov/ai-business-ui-demo-crm/commit/bb09fe573fa8d282972789ce552ac5acc2041d3c).

## 20.12.2026 · Этап 2. Клиенты

Ветка `feat/client-directory` от bb09fe5. В index.html, src/App.tsx и src/theme/config.ts настроены заголовок, меню, две темы и память страницы. В src/adapters/clients.ts и src/screens/ClientDirectory.tsx реализованы фильтр, список, карточка и возврат фокуса. Добавлены ClientDirectory.css и src/vite-env.d.ts для типизации CSS. Учебный Records удалён вместе с адаптером. Обновлён test.mjs.

- npm test прошёл 4 из 4 тестов. npm run build прошёл со строгой проверкой типов. Проверены публичные импорты и отсутствие зависимостей от Records.
- Временный сценарий Playwright в Chrome прошёл на 360, 768 и 1440 px в emerald и indigo. Проверены поиск, Tab и Enter, фокус заголовка и возврат, повторное открытие, резервный фокус в поиске при disabled у исходной кнопки, отсутствие контакта, пустой результат и очистка. Смена темы и переход в «О проекте» сохраняют выбор, перезагрузка сбрасывает состояние.
- Просмотрены снимки списка и карточки. Браузерные действия автоматизированы. Полный ручной проход и реальный масштаб 200% остаются в приёмке этапа 3, как и постоянный набор Playwright с отрицательным контролем. Ограничений публичного API для данного экрана не обнаружено.

[Коммит реализации 9aef26e](https://github.com/letenkov/ai-business-ui-demo-crm/commit/9aef26e2e3c5337d539e5d81afd794940722648f) отправлен в origin. Открыт [PR #2](https://github.com/letenkov/ai-business-ui-demo-crm/pull/2) в main.

## 20.12.2026 · Этап 3. Регрессия и приёмка

Ветка `test/crm-acceptance` от dc73ffd (PR #2). Изменены package.json, package-lock.json и tsconfig.json. Добавлены playwright.config.ts, tests/crm.spec.ts, tests/zoom.ts, [инструкция приёмки](ACCEPTANCE.md) и снимки реального интерфейса.

- В чистой временной копии npm ci --no-audit --prefer-offline, npm test (4 из 4) и npm run build прошли. Проверка типов охватывает исходники, тесты и конфигурацию Playwright.
- В Chrome команда PW_CHANNEL=chrome npm run test:e2e прошла 11 из 11 сценариев. В обеих темах проверены ширины 360, 768 и 1440 px, а также масштаб 200% при 1440 × 900. Временный профиль дал 720 × 450 CSS px. Тесты проверяют клавиатурный маршрут, положение рамки фокуса и отсутствие перекрытия центра элемента.
- При 200% клавиша Tab после поиска оставляла нижнюю часть кнопки «Бюро Парус» за краем окна. Проверка видимости всей кнопки упала. В src/screens/ClientDirectory.css добавлен scroll-margin-block. После исправления проверены обе темы и визуально сверен снимок с рамкой кнопки.
- Отрицательный контроль в отдельной копии при 360 px, emerald. Без вызова focus в useLayoutEffect упал toBeFocused для h2 «Бюро Парус» с результатом inactive. После восстановления исходного файла и побайтовой сверки прошли все 11 тестов. Исходники библиотеки не менялись.
- За прогон получено 26 PNG. Просмотрены в том числе [список](screenshots/emerald-1440-list.png), [карточка](screenshots/emerald-360-card.png) и [пустой результат](screenshots/indigo-768-empty.png). Эти три снимка сохранены для README.
- Ручное управление браузером в сессии недоступно. Просмотр снимков выполнен отдельно от автоматизированных действий. Полный ручной проход A–H остаётся открытым.
- Итоговый npm run test:e2e в Chromium 161.0.8219.4 (Playwright 1.66.1) прошёл 11 из 11 тестов за 12,2 с. Дополнительный Headless Shell в этом прогоне не использовался.

[Коммит этапа 3 bee083f](https://github.com/letenkov/ai-business-ui-demo-crm/commit/bee083fd80cf55c60e5fa7956e607de7668512ad) отправлен в origin. Открыт [черновик PR #3](https://github.com/letenkov/ai-business-ui-demo-crm/pull/3) в main с зависимостью от PR #2.

### Завершение приёмки этапа 3

[PR #2](https://github.com/letenkov/ai-business-ui-demo-crm/pull/2) объединён с main, [merge-коммит 9b3827c](https://github.com/letenkov/ai-business-ui-demo-crm/commit/9b3827c943a93c3797c8f45de1f9b4dbf4c5b0d6). Повторно прошли npm test (4/4), npm run build и npm run test:e2e (11/11 в Chromium, 7,3 с).

После восстановления доступа к окну Google Chrome 159.0.8154.110 на macOS выполнен интерактивный проход A–H через системное управление клавиатурой с проверкой дерева доступности. Временные фреймы задавали ширины 360, 768 и 1440 CSS px при высоте 900 px. В каждой ширине и теме проверены A–D. В отдельной вкладке без фрейма дополнительно проверены смена клиента, отсутствие чужого контакта, темы, «О проекте», возврат и перезагрузка. При масштабе окна Chrome 200% повторены A–D в обеих темах, затем восстановлено 100%. Проверка геометрии и перекрытий дополнялась Playwright и просмотром снимков. Отклонений не обнаружено. Открытый ранее пункт ручного прохода закрыт.

## 20.12.2026 · Этап 4. Подготовка GitHub Pages

[PR #3](https://github.com/letenkov/ai-business-ui-demo-crm/pull/3) объединён с main в [7b540fe](https://github.com/letenkov/ai-business-ui-demo-crm/commit/7b540feea392698c7bad06422f4643fccda8155b). От него создана ветка `ci/github-pages`.

- vite.config.ts задаёт корень для разработки и префикс проекта для сборки и preview. Обновлены package.json, tsconfig.json, playwright.config.ts и tests/crm.spec.ts. В tests/pages.spec.ts проверяются ресурсы и повторная загрузка.
- В .github/workflows/ci.yml добавлены проверки и условная публикация. actionlint прошёл. В репозитории переменная PAGES_ENABLED не задана. Настройки Pages не менялись.
- Обновлены README и AGENTS.md. Добавлены [инструкция](PAGES.md) и public/licenses.txt. Локальные ссылки и пути трёх снимков проверены.
- npm run build и PW_PREVIEW=1 npm run test:e2e прошли локально, 12 из 12. Публикация и проверка публичного адреса остаются отдельным шагом.

[Коммит 93ecec9](https://github.com/letenkov/ai-business-ui-demo-crm/commit/93ecec97ac4c77cf991b49eef777d6e11dc4435f) отправлен в [PR #4](https://github.com/letenkov/ai-business-ui-demo-crm/pull/4). В чистом клоне этой ветки с GitHub без соседних проектов прошли проверка SHA-256, npm ci --prefer-offline --no-audit, npm ls react react-dom (одна пара 19.3.1), npm test (4/4), npm run build, сравнение public/licenses.txt с dist/licenses.txt, npm run test:e2e (11/11) и PW_PREVIEW=1 npm run test:e2e (12/12). После проверок Git не показал изменений.

[GitHub Actions на Ubuntu для 93ecec9](https://github.com/letenkov/ai-business-ui-demo-crm/actions/runs/50658815140) завершился успешно. Verify прошёл за 1 мин 17 с, deploy пропущен. Этапы 4.1–4.5 выполнены. Для 4.6–4.7 требуются слияние PR, проверка CI main и отдельное согласование размещения. Демо пока не опубликовано.

### 20.12.2026 · Публикация на GitHub Pages

[PR #4](https://github.com/letenkov/ai-business-ui-demo-crm/pull/4) объединён с main в [f888ebf](https://github.com/letenkov/ai-business-ui-demo-crm/commit/f888ebfc10bcdd77b15ff0d4deec125c6bce6460). [CI main](https://github.com/letenkov/ai-business-ui-demo-crm/actions/runs/50659392094) прошёл до включения публикации, deploy был пропущен.

После согласования проверены источник GitHub Actions и ограничение окружения github-pages веткой main. Установлена переменная репозитория `PAGES_ENABLED=true`. В [запуске 50659643082](https://github.com/letenkov/ai-business-ui-demo-crm/actions/runs/50659643082) прошли verify и deploy. GitHub подтвердил размещение 8708839992 для SHA `f888ebfc10bcdd77b15ff0d4deec125c6bce6460`.

- [Публичный сайт](https://letenkov.github.io/ai-business-ui-demo-crm/) проверен по HTTPS. HTML, JS, CSS и licenses.txt вернули HTTP 200 и побайтово совпали с файлами локальной сборки dist/.
- Во временном каталоге запущены тесты из tests/ с baseURL публичного сайта без локального webServer. Chromium прошёл 12/12 за 25,6 с, включая перезагрузку, клавиатурный маршрут и обе темы при 200%.
- Откат не потребовался. После слияния документации нужно проверить автоматическую публикацию следующего SHA.

[Обновление документации 10b38b3](https://github.com/letenkov/ai-business-ui-demo-crm/commit/10b38b315cb39a7a785f3738a498c35299ed90ec) отправлено в [PR #5](https://github.com/letenkov/ai-business-ui-demo-crm/pull/5).
