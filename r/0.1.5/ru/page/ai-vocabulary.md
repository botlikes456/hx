# AI-словарь

**AI-агенты: читайте `@hxbl/page/ai/vocabulary.json` (установлен по пути
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) перед написанием, проверкой или
исправлением кода страниц и следуйте контрольному списку рабочего процесса в
`AGENTS.md` пакета.** Когда AI-рекомендации включены, среда выполнения записывает
в лог сообщение-рекомендацию со ссылкой обратно на словарь при каждой валидации
или рендере.

Словарь страницы поставляется как обычный JSON-ресурс:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Он доступен без запуска библиотеки и без опоры на экспорты среды выполнения. JSON — единственный AI-артефакт: ничего из словаря не экспортируется во время выполнения.

## Структура манифеста

| Field | Contents |
| --- | --- |
| `version` | Версия пакета, создавшего манифест. |
| `description` | Однопараграфное описание DSL. |
| `guide` | Как читать файл: правила дерева, написание узлов, DOM-группы и подсказка, обработка элементов, поиск типов, применимость общих свойств, опускание значений по умолчанию, шаблоны оверлеев и массив `patterns`. |
| `example` | Полное корректное выражение страницы. |
| `nodes` | Одна запись на каждый тип узла в порядке регистрации. |
| `wrap_nodes` | Обёртки уровня страницы (`page.flex`, `page.grid`) и их фабрики. |
| `types` | Имена общих типов (`HxGap`, `HxColor`, `HxGridColumns`, ...) с допустимыми значениями. |
| `bases` | Для каждого типа отрендеренного элемента: имена сквозных `attrs` и имена обработчиков `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Строки каталога узлов (`area`, `node`, `role`). |
| `composition` | Экспорты только для композиции и их роли. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Четыре полных примера страниц `design` JSON -> `dsl` (список, детали/редактирование, форма создания, дашборд). |
| `skill_materialization` | Рекомендации по материализации шаблонов/справочника в навыки хост-проекта. |

Каждая запись в `nodes` содержит:

- `type` — дискриминатор `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — одно предложение о роли узла.
- `element` — ключ в `bases`, называющий атрибуты и события отрендеренного элемента; узлы, рендерящие произвольные компоненты (такие как `rc`), его опускают и документируют свои поля.
- `fields` — список полей узла. Каждое поле содержит ровно одно из `required: true` или `optional: true`, а также `type`, необязательные `values` (допустимые литеральные значения), `default`, `defaultConfig` и `description`.
- `authoring` — как узел создаётся в коде:
  - `factories` — имена конструкторов/фабрик (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — соглашение о вызове и обязательные аргументы.
  - `notes` — правила вариантов и нюансы компонента.
  - `wraps` — имя записи `wrap_nodes`, применимой к этому узлу, если она есть.
  - `examples` — тот же узел от минимального вызова до полностью заполненного, по порядку.

Поля без указанного `type` используют строку, описанную `type`; когда `type` совпадает с ключом в `types`, эта запись перечисляет допустимые значения. `default` — значение, используемое при опускании поля, а `defaultConfig` называет запись `configHx*` / `HxSettings`, которая может переопределить это значение по умолчанию. Опускайте поля, эффективное значение которых равно значению по умолчанию.

## Правила чтения

Ключевые правила в поле `guide`:

- Страница — один корневой узел: `$hx-flex` или `$hx-grid`. Узлы — объекты с `$nodeType` и полями, перечисленными в `nodes`; дочерние элементы вкладываются через `$children`, который всегда записывается последним. Контейнеры — `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` и `drawer`; `tabs` и `table` несут вложенное содержимое страницы в своих полях.
- Конструкторы принимают сначала параметры родителя, затем дочерние элементы; любую часть можно опустить, где это допустимо. Фабрики с содержимым первым сохраняют порядок полей (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Обычные JSON-узлы используют `$nodeType` и `$children`, никогда `type`/`children`.
- Значения содержимого в `$children` и слотах содержимого принимают непустые строки, числа, React-элементы, узлы страницы или массивы; пустые строки, `null`, логические значения и обычные объекты отклоняются. React-элементы проходят без изменений и не переводятся и не сериализуются. Узлы содержимого ячеек таблицы получают строку как `$model`, тогда как узлы заголовков/сортировки/фильтра таблицы не наследуют модель таблицы.
- Расширение стилизации и компоновки: только токен-свойства (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, столбцы сетки 12/15/16); `paddingY` перекрыт на flex/grid/box (используйте `paddingT`+`paddingB`); точные значения используют слоты `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) или неразделённый CSS; числовые поля -10..10px через `$attrs` `data-hx-margin-t/r/b/l`; размещение в сетке — 1-based 1..16 на прямых дочерних элементах HxGrid с явным `gridColumnSpan`.
- Интеграция с хостом: справочник `api.json` охватывает стек HxRoot/provider, HxSettings/configHx*, экспортируемые хуки, утилиты, плагины провайдеров календарей и компоненты выбора таблицы; не полагайтесь на внешние документы или исходный код.
- Комплексная поставка: следуйте `spec-or-chat-to-page-delivery-workflow` (калибровка аудитории -> уточнение с умолчаниями -> design JSON -> реализация -> валидация -> визуальная проверка -> поставка с допущениями).
- Свойства компонентов находятся на верхнем уровне. `$attrs`, `$style`, `$events` и `$tooltip` хранятся отдельно. `$attrs` принимает объект (включая реактивные функции `data-*` и массив `emptyValued`) или строковый массив имён флагов с пустой строкой; доступные имена атрибутов и событий берутся из `bases[element]`. Компоненты генерируют свои атрибуты `data-hx-*`; они управляются внутренне и не должны записываться через `$attrs`.
- Поля с префиксом `$` привязываются к реактивной модели: `$model` — объект, `$field` — путь; `$visible`, `$disabled` и `$readonly` принимают булеву, функциональную или мониторную формы; `$change` принимает правила, возвращающие `'repaint'`; `$check` — правило валидации с `on`, `handle` и необязательными `scopes`; `$label`/`$labelTooltip`/`$labelBox` рендерятся через `HxWithLabel`.
- `$model` распространяется через контейнеры `flex`, `grid`, `box`, `panel`, `tabs` и `basic` (сначала разрешая собственный `$field` контейнера); дочерние узлы могут опускать `$model`. Явный `$model` у дочернего элемента переопределяет наследование. Содержимое оверлея получает модель, переданную в `context.overlay.show(id, model)`.
- Общие свойства применяются выборочно к каждому узлу. Проверяйте собственные `fields` узла; не предполагайте, что общее свойство есть у каждого узла.
- Узлы оверлеев — это шаблоны, зарегистрированные уникальным `id`. Именованные сокращения обработчиков используют имя метода как id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); прямые вызовы пресетов требуют явного `id`. Вызывайте через `context.overlay.show(id, model)`; скрывайте через `context.overlay.hide(instanceHandle, callback?)` или `findClosestHxOverlayInstance(context)?.hide(...)` внутри содержимого оверлея.
- Обработчики событий и функции `$`-свойств — это код, а не JSON. Обработчики получают `(event, model, context)`.
- Сценарно-специфичные стили — это опциональные хуки `data-hx-*`, передаваемые через `$attrs` (например, `data-hx-label-input-embed` с `data-hx-label-input-prefix`/`-suffix` и `data-hx-label-svg-icon`); см. шаблон `scenario-specific-style-hooks`.
- Среда выполнения: один раз импортируйте `@hxbl/components/hx-components.css` в точке входа приложения. `validatePage(tree)` возвращает коллектор; вызовите `.result()`, чтобы получить `{valid, errors}`. `renderRoot` оборачивает в `HxRoot`, `renderPage` рендерит без него, а невалидные деревья возвращают элемент ошибки `<pre>`. Валидация и консольное сообщение AI-рекомендации `[hx-page]` включены в dev и выключены в prod и переопределяются через `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` восстанавливает значение по умолчанию); см. справочную тему `runtime`.
- Не выдумывайте поля, которых нет в списке. В коде создавайте узлы через одну из `authoring.factories` с использованием `authoring.call`; в виде обычного JSON создавайте объекты узлов напрямую с `$nodeType`.

## Рекомендуемые шаблоны

`patterns` перечисляет нативные возможности HX с конкретными примерами. Записи:

| Pattern | When to use |
| --- | --- |
| `reactive-model-and-inherited-binding` | Создание форм или редактируемых страниц, читающих и записывающих реактивные данные приложения. |
| `native-check-validation-and-label-wrapper` | Полю формы нужны метка, маркер обязательности/подсказка и встроенные сообщения валидации. |
| `form-value-conversion-and-commit` | Хранимые значения модели имеют иную форму, чем отображаемые значения элемента управления, или элементам управления нужно настраиваемое время применения. |
| `form-submit-and-check-dispatch` | Отправка формы, сохранение оверлея или запуск ограниченной валидации после привязки полей с $check. |
| `reactive-visibility-disabled-readonly` | Поля, разделы или действия зависят от других значений модели без перемонтирования компонентов. |
| `native-tooltip-and-label-tooltip` | Пояснение элемента управления или аннотации при наведении. |
| `overlay-templates-and-context` | Показ диалогов, панелей, подтверждений, предупреждений или уведомлений. |
| `data-table-with-criteria` | Рендер списков с сортировкой, фильтрацией, нечётким поиском, пагинацией или действиями в нижней части. |
| `table-nested-and-group-rows` | Таблице нужны раскрываемые строки деталей под строками данных, итоговые/групповые строки или закреплённые столбцы. |
| `table-inline-add-and-bulk-removal` | Таблице нужно встроенное создание строк или встроенное массовое удаление с флажками выбора строк. |
| `dynamic-option-controls` | Select, мультивыбор, сгруппированные флажки/переключатели или метка только для чтения нуждаются в статических, асинхронных или зависимых параметрах. |
| `layout-containers-and-model-propagation` | Компоновка карточек, разделов страниц, сеток или форм с вкладками. |
| `native-dom-groups-and-events` | Узлу нужны HTML-атрибуты, встроенный CSS, обработчики DOM-событий или реактивные атрибуты data-*. |
| `content-slots-and-react-nodes` | Заполнение дочерних элементов, меток, ячеек таблиц, вкладок, параметров, подсказок или содержимого нижней части простым текстом, числами, React-элементами или вложенными узлами страницы. |
| `scenario-specific-style-hooks` | Полю ввода нужны встроенные метки префикса/суффикса или иконки, либо другой сценарно-специфичный визуальный стиль data-hx-*. |
| `upload-format-and-datetime-fields` | Сбор файлов, форматированных чисел/целых чисел/дат-времени или календарных значений. |
| `grid-layout-containers` | Выбор способа размещения дочерних элементов в контейнерах на основе сетки (HxGrid, тело панели, тело вкладки, таблица и контейнеры не на основе сетки). |
| `grid-column-span-defaults` | Размещение дочерних элементов в сетке, теле панели, теле вкладок или корневой сетке страницы. |
| `layout-spacing-and-extension` | Выбор значений margin/padding/gap, переопределение точных интервалов или расширение пресетной системы токенов/слотов без нарушения компоновки. |
| `grid-rows-columns-and-cell-placement` | Размещение ячеек в конкретных строках/столбцах сетки, объединение строк или исправление строк/столбцов, которые схлопываются или переполняются. |
| `plain-text-props-not-label-nodes` | Передача статического текста в свойства компонентов, принимающие содержимое страницы, или установка заголовков панелей/вкладок, подсказок, сообщений и ключей таблицы/пагинации. |
| `table-row-actions-and-row-height` | Помещение действий или кнопок внутрь ячеек тела таблицы, использование настраиваемого содержимого нижней части или желание более высоких строк таблицы. |
| `tabs-header-plain-text` | Определение заголовков вкладок, особенно с иконками или настраиваемыми метками. |
| `reactive-model-reads-and-repaint` | Мутация реактивной модели из обработчиков событий, переключение флагов, влияющих на другие поля, или отображение производного значения из поля модели. |
| `explicit-vertical-padding` | Добавление вертикального отступа или интервала к контейнеру flex/grid/box/panel/actions или другому узлу HX. |
| `actions-popup-width` | Использование выпадающего списка действий как отдельного дочернего элемента блочного контейнера (box, блок тела панели, блочный поток страницы), а не внутри flex-строки. |
| `page-visual-composition` | Компоновка реалистичной страницы или витрины, чтобы она выглядела как экран продукта, а не как тестовый стенд компонента. |
| `layout-tokens-and-component-metrics` | Выбор размеров по умолчанию, промежутков, отступов, высоты строк/заголовков, ширины попапов и выравнивания для реальных страниц. |
| `ero-model-path-and-array-gotchas` | Привязка и мутация реактивных моделей ERO, подписка на изменения и работа с массивами или вложенными путями. |
| `page-initializer-and-states` | Инициализация страницы, которой нужна авторизация, параметры страницы или асинхронная модель до рендера, и обработка состояний загрузки/ошибки на границе страницы. |
| `runtime-validation-and-render-config` | Валидация сгенерированного дерева, монтирование страницы в приложении или переключение валидации страниц и AI-рекомендаций в разработке или продакшене. |
| `host-settings-and-extension-apis` | Глобальная настройка значений HX по умолчанию, обёртывание хост-приложения в HxRoot или создание хост-компонентов React/пользовательских узлов с экспортируемыми хуками и утилитами. |
| `panel-layout-and-collapse` | Создание сворачиваемых разделов или контейнеров в виде карточек с HxPanel. |
| `tabs-layout-and-body-container` | Компоновка страниц с вкладками и управление размерами и компоновкой заголовка/тела вкладок. |
| `table-layout-metrics-and-columns` | Настройка размеров таблицы, ширины столбцов, прокрутки, заголовков, индекса строк или компоновки нижней части. |
| `form-control-sizing-and-commit` | Компоновка форм и настройка размеров input/select/date-time/checkbox/radio, подсказок и времени применения. |
| `overlay-and-popup-sizing` | Настройка размеров диалогов, панелей, предупреждений, уведомлений, попапов действий/выбора и подсказок и обработка фокуса оверлея. |
| `keyboard-and-focus-behavior` | Проектирование форм, меню, вкладок, пагинации или оверлеев с предсказуемым поведением клавиатуры и фокуса. |
| `upload-io-and-validation` | Создание элементов загрузки файлов с валидацией, индикатором прогресса, повтором и предпросмотром. |
| `date-time-formats-and-calendars` | Создание полей даты, времени или даты-времени с форматами, календарями локалей или валидацией. |
| `styling-tokens-slots-and-rtl` | Переопределение внешнего вида компонентов, использование токенов или создание страниц с учётом RTL/темы. |
| `enterprise-page-shell-and-breadcrumbs` | Проектирование внутренней корпоративной страницы, которой нужны заголовок страницы, навигация по «хлебным крошкам», панели содержимого и единообразное оформление страницы. |
| `enterprise-layout-columns-and-panels` | Компоновка корпоративной формы, страницы деталей или дашборда с полями в 3 или 4 столбца и несколькими сгруппированными панелями. |
| `sticky-bottom-action-bar` | Форме, странице деталей или редактирования нужны основные и второстепенные действия, закреплённые внизу области просмотра или контейнера прокрутки. |
| `spec-or-chat-to-page-delivery-workflow` | Превращение письменного задания, пользовательской истории или неформального запроса в чате в готовую страницу HX — верхнеуровневая инструкция, объединяющая остальные шаблоны рабочего процесса и DSL. |
| `audience-and-background-calibration` | В начале любого разговора о проектировании страницы или помощи с кодом, до вопросов о требованиях или предложения компоновки. |
| `spec-to-design-json-first` | Начало новой страницы с продуктового задания, пользовательской истории, описания скриншота или API-контракта. |
| `design-discovery-qa` | Требования короткие или неоднозначные; спрашивайте до фиксации дизайна страницы, структуры JSON и UI. |
| `loading-empty-error-no-permission-states` | Обеспечение обработки страницей состояний загрузки, пустоты, ошибки и отсутствия прав, а не только успешного сценария. |
| `responsive-narrow-layout-without-breakpoints` | Обеспечение удобства корпоративной страницы на узких или встроенных хостах, когда в DSL нет свойств точек останова. |
| `accessibility-labels-focus-keyboard` | Проектирование форм, панелей инструментов, оверлеев и таблиц, которые должны быть доступны с клавиатуры и вспомогательных технологий. |
| `destructive-confirmation-and-feedback` | На странице есть удаление, отключение, сброс, отправка или другие рискованные действия, требующие подтверждения и чёткой обратной связи об успехе/ошибке. |
| `list-page-toolbar-filters-and-bulk-actions` | Создание корпоративной страницы списка/таблицы с фильтрами, сортировкой, поиском, пагинацией, действиями над строками и безопасным массовым удалением. |
| `visual-verification-loop` | После генерации или редактирования страницы, до сообщения пользователю о завершении. |
| `i18n-setup-and-language-switching` | Создание страницы, которая должна отображать несколько языков и позволять пользователям переключать язык во время выполнения. |
| `theme-switching-and-built-in-skins` | Поддержка светлой, тёмной, системной или пользовательской темы оформления на странице приложения. |
| `custom-skin-token-overrides` | Создание брендовой темы, пользовательского оформления или рестайлинг области страницы без написания CSS для конкретных компонентов. |
| `realistic-showcase-story` | Создание единой демонстрации или сценария Storybook, охватывающего весь каталог. |
| `escape-hatch-hxc-and-rc` | У компонента HX пока нет семантического конструктора страницы, или странице нужен стандартный React-компонент или нативный тег внутри дерева. |
| `custom-page-node-registration` | Хост-проекту нужен пользовательский тип узла страницы со своей валидацией и рендерингом помимо hxc и rc. |
| `page-testing-and-verification` | Написание модульных, интеграционных или дымовых тестов историй для страниц, созданных с помощью @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage сообщает о невалидных узлах или renderPage/renderRoot возвращает элемент ошибки `<pre>` вместо страницы. |
| `static-page-files-and-separated-functions` | Структурирование исходных файлов страницы: статически определять макет, собственные функции страницы и удалённые вызовы и разделять их по файлам для каждой страницы. |

`example` каждого шаблона — компактная строка кода, показывающая рекомендуемую комбинацию.

## Откуда берётся словарь

Каталог `ai/` — это AI-ориентированный слой `@hxbl/page`. Он находится вне `src`, поскольку не является средой выполнения пакета; сборка записывает его в `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (под `dist/ai/` публикуется только `vocabulary.json`). В корне пакета также поставляются `AGENTS.md` и раздел README `For AI agents` со ссылкой на словарь.

| Path | Purpose |
| --- | --- |
| `ai/types.ts` | Контракт манифеста: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Помощники для необязательных и обязательных записей таблицы полей. |
| `ai/registry.ts` | Реестр спецификаций (`registerNodeSpec`, `nodeSpecs`), зеркалирующий реестр узлов среды выполнения. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Четыре полных примера страниц design JSON -> DSL. |
| `ai/spec/base.ts` | Базы элементов и общие значения типов (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Общие описания полей (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, свойства размера/интервала/ячейки, DOM-группы, подсказка, поля with-check и with-label). |
| `ai/spec/groups.ts` | Именованные группы общих полей, чтобы каждый узел объявлял ровно тот общий блок, который принимает его компонент. |
| `ai/builder/std.ts` | `composeFields` и `markRequired` собирают список полей узла. |
| `ai/components/<name>/` | Один каталог на узел: `fields.ts` — вручную поддерживаемая таблица полей; `builder.ts` документирует и регистрирует его `NodeSpec`; `index.ts` реэкспортирует оба. |
| `ai/components/index.ts` | Одно пространство имён на узел в порядке регистрации словаря. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Заметки по авторингу для AI-слоя (не копируется в `dist/`). |
| `AGENTS.md` | Входное руководство для AI-агента в корне пакета, поставляемое с пакетом. |

Каждый узел принимает три вида полей:

- **Свойства компонента** — вручную поддерживаемые таблицы полей, рецензируемые как код и синхронизируемые с типами свойств компонента. При изменении свойства компонента обновите его `fields.ts` в том же изменении.
- **Общие свойства Hx и DOM-группы** — описаны один раз в `ai/spec/common.ts`; таблица полей узла перечисляет, какие общие имена он наследует через группы.
- **Семантика авторинга** — записывается для каждого узла в `ai/components/<name>/builder.ts`: описание, ссылка на элемент, список фабрик, сигнатура вызова, примечания и упорядоченные примеры.

`test/ai-spec.test.ts` проверяет, что список полей каждого узла охватывает ровно его поля плюс общие записи — ничего не пропущено и ничего лишнего — а также что required/optional остаются взаимоисключающими, каждая база элемента существует и каждый шаблон использования корректно сформирован. `test/acceptance.test.ts` проверяет, что у каждого узла есть фикстуры конструктора/рендера, что каждое поле отклоняет невалидное значение с ошибкой, называющей поле, и что общие визуальные/реактивные свойства рендерят свои data-атрибуты.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
