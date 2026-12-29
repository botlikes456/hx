# Утилиты

Утилитарные функции и провайдеры контекста, экспортируемые из `@hxbl/components`.

---

## Построение контента

Создаёт контент меню действий из определений действий и групп.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Утилиты данных и атрибутов

| Экспорт | Назначение |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Разрешает дочернюю `$model`, молча материализуя `{}`, когда слот равен `null` / `undefined` (только для объектных слотов) |
| `HxDataPropToAttrValueComputer` | Реестр по компонентам, сопоставляющий пропсы с атрибутами `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Ключ реестра (`'HxCommon'`) для общего вычислителя |
| `HxDataAttributesUtils` | Помощники для вычисления и нормализации атрибутов данных |
| `HxConsole` / `HxConsoleDelegate` | Обёртка консоли, используемая библиотекой; поддерживает пользовательских делегатов |

## Утилиты ввода

Фабричные функции для обработчиков событий ввода.

```ts
import {
  createHxInputFocusHandler,
  createHxInputKeyDownHandler,
  createHxInputCompositionStartHandler,
  createHxInputCompositionEndHandler,
  createHxInputBlurHandler,
} from '@hxbl/components';
```

---

## Защита от повторных событий

`DOMUtils` отбрасывает повторные события для настроенных пар тег/событие, пока
предыдущий обработчик ещё выполняется. Конфигурация по умолчанию защищает `click`
на `button`, что покрывает такие сценарии, как двойная отправка формы.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Как обрабатывается защищённое событие:

- Перед запуском обработчика на элемент записывается временный атрибут
  `data-hx-aemt-<event>`. Если этот атрибут уже присутствует, повторное событие
  игнорируется и обработчик не вызывается.
- Синхронный обработчик снимает защиту, как только возвращает управление; обработчик,
  возвращающий Promise, держит её до завершения промиса. Отслеживается только
  собственный Promise обработчика — асинхронная работа, запущенная в другом месте
  (например, внутри слушателя модели), не покрывается.
- Если промис не завершился через 10 секунд, в `HxConsole` записывается ошибка.
  Добавьте к элементу `data-hx-aemt-suppress-error-report=""`, чтобы отказаться от
  этого сообщения; защита всё равно удерживается до завершения промиса.
- Синхронные исключения сохраняют обычную семантику, а ненастроенные события
  передаются без изменений.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` предоставляет ту же проверку
для пользовательских обработчиков. Вызывайте её синхронно внутри слушателя и
удаляйте возвращённый защитный атрибут после завершения обработчика.

---

## Утилита пагинации

Читает и нормализует данные пагинации из модели (или из корня `$model`, если `$field` не указан). `writePaginationData` — это парная функция записи, используемая `HxTable`. Более низкоуровневая `computePaginationData` является приватной для модуля.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` — необязательный маппер на уровне пропса `($model, value, context) => Partial<HxPaginationData>`. Все числовые поля приводятся с помощью `Number`; `pageNumber` по умолчанию равен `1`, `pageSize` — `allowedPageSizes[0]`, `totalPages` — `1`.

---

## Утилиты загрузки

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` определяет формат по сигнатуре байтов. Галерейная загрузка принимает JPEG, PNG, GIF, WEBP, BMP, APNG и AVIF.

---

## Проверка accept

Нормализует строку или массив accept в значение атрибута `accept`, объединённое запятыми. Возвращает `undefined` для пустого результата — это не функция валидации.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Саму валидацию типа файла выполняет компонент загрузки по значению браузерного `accept` и сигнатуре байтов; `useAcceptCheck` лишь предупреждает о неверной конфигурации режима галереи.

---

## Значения по умолчанию для SVG-иконок

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Строки / числа / файлы / форматирование / окружение

| Экспорт | Назначение |
|--------|---------|
| `StringUtils` | Помощники для строк (регистр, обрезка, проверка на пустоту, …) |
| `StringChange` | Набор помощников для посимвольного сравнения, используемый при редактировании format-input |
| `NumberUtils` | Локализованные помощники форматирования и разбора чисел |
| `FileUtils.sizeToStr(size)` | `[value, unit]` по количеству байт |
| `HxFmt` / `HxFormatSettings` | Общий форматтер, используемый метками и отображением дат/значений |
| `AnyUtils` | Небольшие универсальные помощники |
| `DeviceCheck` | Проверки возможностей браузера и устройства |
| `BodyScrollLock` | Основан на `body-scroll-lock`; используется оверлеями |

## Провайдеры контекста

Внутренние провайдеры, использующие `EventEmitter` для взаимодействия между компонентами:

| Провайдер | API контекста |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + слушатели `on…` / `off…` |
| `HxTabHeaderProvider` | регистрация слушателей: `checkActive`, `active` + слушатели `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + слушатели `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + слушатели `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + слушатели `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Эти провайдеры управляются событиями, а не являются контейнерами состояния. Модули провайдеров `select-options`, `tabs`, `panel` и `overlay` реэкспортируются из точки входа пакета; провайдеры загрузки и внутренний провайдер оверлея остаются внутренними. `HxOverlayInternalProvider` не существует; фактический компонент — `HxOverlayInternalContextProvider`.

---

## Наборы паттернов (FormatInput)

Встроенные реализации наборов паттернов и реестр, используемый `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

Абстрактный базовый класс (`AbstractHxFormatInputPatternKit`) **не** экспортируется из точки входа пакета, поэтому внешние наборы пока нельзя создавать наследованием от него. Регистрируйте через `HxFormatInputPatternKitsInner.register(builder)`; нераспознанный паттерн молча деградирует до обычного `HxInput` и записывает ошибку в консоль.

---

## Локализация дат

`DateLocaleFormatUtils` предоставляет локализованное форматирование отдельных частей даты и времени с помощью `Intl.DateTimeFormat.formatToParts()`. Всё форматирование **основано на UTC** — даты передаются как `UTCDate` (обёртка без часового пояса над JS `Date`), поэтому часовой пояс хоста никогда не влияет на вывод.

```ts
import { DateLocaleFormatUtils, UTCDate } from '@hxbl/components';

const date = UTCDate.of(2025, 6, 6); // 2025-07-06

// Locale-aware part formatting
DateLocaleFormatUtils.formatYear(date, 'ja-JP', false);  // "7年" (era is a separate part)
DateLocaleFormatUtils.formatYear(date, 'ja-JP', true);   // "2025" (forced Gregorian, digits only)
DateLocaleFormatUtils.formatMonth(date, 'zh-CN', false); // "7月"
DateLocaleFormatUtils.formatDay(date, 'en-US', true);    // "6"
DateLocaleFormatUtils.formatWeekday(date, 'zh-CN', true); // "日" (weekday prefix omitted)
DateLocaleFormatUtils.formatEra(date, 'ja-JP', false);   // "令和"
```

### Архитектура плагинов

Негригорианские календари (японский, минго, буддийский, корейский, коптский, эфиопский, еврейский, исламские ×3, персидский, индийский, китайский) управляются через систему плагинов, реализующих интерфейс `DateLocaleNotGregorianProvider`. Каждый плагин объявляет собственные методы `accept()`, `calendar()`, `supportedLanguages()`, а также необязательные `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. Для навигации по календарю дополнительно нужен провайдер перемещения, реализующий `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / хуки границ), регистрируемый через `DateMoveUtils.enableNotGregorianMoveProvider()`.

Включите поддержку календарей для конкретных локалей:

```ts
import {
  DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils,
  DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils,
  DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils,
  DatePersianUtils
} from '@hxbl/components';

DateCopticUtils.enable();           // ar-EG → coptic (Anno Martyrum)
DateEthiopicUtils.enable();         // am-ET / ti-ET → ethiopic (Incarnation Era)
DateJapaneseUtils.enable();         // ja / ja-JP → japanese
DateMinguoUtils.enable();           // zh-TW / zh-Hant-TW → roc (Minguo)
DateKoreanUtils.enable();           // ko / ko-KR / ko-KP → Gregorian (no special calendar)
DateBuddhistUtils.enable();         // th / th-TH → buddhist
DateHebrewUtils.enable();           // he / he-IL → hebrew
DateIslamicUtils.enable();          // ar-DZ / ar-MA / ar-TN → islamic
DateIslamicCivilUtils.enable();     // ar-AE / ar-IQ / ar-SY / ... → islamic-civil
DateIslamicUmalquraUtils.enable();  // ar-SA / ar-OM / ar-YE / ... → islamic-umalqura
DateIndianUtils.enable();           // hi / hi-IN / en-IN → indian
DatePersianUtils.enable();          // fa / fa-IR / ckb-IR / ... → persian
DateChineseUtils.enable();          // zh-CN → chinese

DateCopticUtils.disable();          // Remove the Coptic plugin (each plugin also exposes disable())
```

Коптский календарь охватывает две эры: **Anno Martyrum** (AM, григорианский 284+) и **Before Diocletian**. Для дат до Диоклетиана `eraAs()` возвращает метку эры `"ق.د"`; сам год форматируется без дополнительного префикса.

Эфиопский календарь охватывает две эры: **Anno Incarnationis** (A.I., григорианский 8+) и **Before Incarnation**. `eraAs()` возвращает `"ዓ.ዓ."` для амхарского и `"A.A."` для тигринья для дат до Воплощения (и `''` в остальных случаях). Эра B.I. использует номера лет 5493–5500 (григорианские 1–8 н. э.).

Правило високосных лет персидского календаря следует ICU (persncal.cpp): базовый
33-летний цикл из 8 високосных лет (годы, остаток которых входит в
`{1, 5, 9, 13, 17, 22, 26, 30}`), переопределённый для персидских лет 1502–2987
таблицей сдвига високосного дня — каждая запись X делает год X обычным, а год X+1
високосным, сдвигая високосный день на год вперёд.
Годы ≥ 2988 возвращаются к простому правилу по модулю 33. Провайдер перемещения
реализует то же правило, чтобы навигация и форматирование всегда совпадали с
рантаймом Intl.

**Разрешение календаря** — плагины должны быть включены через `enable()` до того, как календари локалей станут доступны; незарегистрированная локаль молча откатывается к григорианскому календарю. Когда `gregorian` равно `false`, `DateLocaleFormatUtils` определяет календарь по локали через `CALENDAR_MAP`, который заполняется из `supportedLanguages()` каждого включённого плагина:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

Голые `fa` и `ps` не принимаются персидским плагином.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Управляются плагинами: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (не `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregorian (корейский плагин принимает локаль, но использует григорианский календарь)

`HxDateTimeFormatCalendar` поддерживает все 18 значений календарей ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Пользовательские плагины календарей

Реализуйте интерфейс `DateLocaleNotGregorianProvider`, чтобы добавить поддержку пользовательского календаря:

```ts
import type { DateLocaleNotGregorianProvider } from '@hxbl/components';
import { DateLocaleFormatUtils } from '@hxbl/components';

const myPlugin: DateLocaleNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  calendar() { return 'dangi'; },
  supportedLanguages() { return ['my-LOCALE']; },
  eraAs(date, partsOf, lang) { /* custom era formatting */ },
  yearAs(date, partsOf, lang) { /* custom year formatting */ },
  yearHeaderLabel(value, era, year, lang) { /* custom year label */ },
  monthHeaderLabel(value, era, year, month, lang) { /* custom month label */ },
  eraOfDays(days, lang) { /* era markers per day */ },
};

DateLocaleFormatUtils.enableNotGregorianLocaleProvider(myPlugin);
DateLocaleFormatUtils.disableNotGregorianLocaleProvider(myPlugin);
```

Для навигации по календарю дополнительно зарегистрируйте провайдер перемещения, реализующий `DateMoveNotGregorianProvider`:

```ts
import { DateMoveUtils, type DateMoveNotGregorianProvider } from '@hxbl/components';

const myMovePlugin: DateMoveNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  moveYear(date, yearOffset, lang) { /* ... */ },
  moveMonth(date, monthOffset, lang) { /* ... */ },
  isPreviousYearAllowed(lang, firstDayOfCurrentMonthOfGregory) { /* ... */ },
  // isNextYearAllowed / isPreviousMonthAllowed / isNextMonthAllowed ...
};

DateMoveUtils.enableNotGregorianMoveProvider(myMovePlugin);
```

`DateLocaleFormatUtils.getWeekInfo()` читает локализованные выходные и первый день недели из данных CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Когда `gregorian` равно `true`, всё форматирование использует григорианский календарь. Когда `gregorian` равно `false`, используется календарь локали из `CALENDAR_MAP`, с откатом к григорианскому, если сопоставление отсутствует.
