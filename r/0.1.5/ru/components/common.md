# Общие концепции

Общие паттерны, применимые ко всем компонентам Hx: глобальная конфигурация, контексты, соглашение о стилизации, проброс нативных событий и общие типы опций.

---

## Глобальная конфигурация

Каждая группа компонентов предоставляет функцию `configHx*()`. Значения по умолчанию читаются во время рендеринга (а не захватываются в замыканиях), поэтому конфигурация действует глобально и немедленно.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

Для единой точки входа `HxSettings.setup(settings)` принимает объект с ключами по именам групп (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) и вызывает соответствующие функции `configHx*`.

### Форматы модели

`configHxRoot()` также задаёт глобальные шаблоны форматирования для отображения значений модели:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## Контексты и тема

| Экспорт | Назначение |
|--------|---------|
| `HxRoot` / `useHxContext` | Корень приложения; обеспечивает поддержку переопределения `$model`, тему, язык, оверлей, подсказки, иерархию, реестр проверок `checks` и глобальные флаги сброса; рендерит `data-hx-root` с уникальным `data-hx-root-handle` |
| `HxThemeProvider` / `useHxTheme` | Управление темой: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. Переключение записывает `data-hx-theme` на корневые/портальные узлы и не перерисовывает дочерние элементы |
| `HxLanguageProvider` / `useHxLanguage` | Управление языком (см. [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` для шаблонов оверлеев (см. [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | Регистрация экземпляра для шаблона и завершение скрытия |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` и `hide` для экземпляра; доступно из любого контекста через `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | Оборачивает контекст компонента в цепочку предков (зеркалирует дерево React); вместе с `useHxHierarchy` / `useHxHierarchyBound` и DOM-поисковиками (см. [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | Портал и жизненный цикл подсказок (см. [Tooltip](/components/tooltip)) |

`HxRoot` уже вкладывает провайдеры темы, языка, оверлеев и подсказок; рендерите отдельные провайдеры только при сборке вне него.

## Подсказка (аксессуар)

Подсказки — это аксессуар, а не самостоятельный компонент. Любой компонент, принимающий общие пропсы, может прикрепить её через общий пропс `tooltip`; `usePropsToDomExpose` подключает `onMouseEnter` / `onMouseLeave` (только наведение, не фокус). Для полного контроля компоненты используют контекст подсказок (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

См. [Tooltip](/components/tooltip) о 12 позициях, API контекста и значениях по умолчанию `configHxTooltip`.

---

## Соглашение о стилизации

Компоненты используют атрибуты `data-*` для стилизации — без CSS-in-JS. Все токены дизайна находятся в `src/styles/variables/`, разбиты по категориям и агрегированы в `variables/index.css`. Стили компонентов организованы как общие правила в `src/styles/common/` плюс модули по компонентам в `src/styles/components/<name>/`; каждый модуль задаёт слот-переменные стилизации (`--hx-*-this` / `--hx-*-this-default`), которые потребляют общие правила, поэтому родитель или потребитель переопределяет один аспект компонента, задав один слот, вместо перестилизации его внутренностей.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

Значения вроде `HxColor`, `HxSize`, `HxDirection` и т. д. — это объединения строковых литералов, напрямую сопоставляемые с CSS-переменными.

### Каскадный слой

Каждая таблица стилей импортируется в каскадный слой `hx`: `src/styles/index.css` импортирует каждый файл с `layer(hx)`, а собранный `hx-components.css` поставляется одним блоком `@layer hx { ... }`. Поэтому неслоёные стили приложения всегда побеждают стили hx независимо от специфичности селектора — для переопределения правила компонента не нужны ни `!important`, ни более сильный селектор.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

Токены дизайна следуют тому же правилу: объявление токена в неслоёном CSS переопределяет значение hx по умолчанию. Токены шрифтов компонентов (`--hx-button-font-family`, `--hx-input-font-family`, ...) по умолчанию равны `--hx-font-family`, и каждое объявление `font-family` потребляет свой токен как весь стек шрифтов, поэтому при переопределении токена включайте в его значение общее семейство (например, `system-ui`).

### Глобальный сброс

Библиотека сбрасывает только то, чем владеет. `box-sizing: border-box` и `div { position: relative }` ограничены деревьями `[data-hx-root]` и `[data-hx-portal-root]`, поэтому хост-страница сохраняет собственную блочную модель.

Сброс `html` и `body` управляется атрибутом `data-hx-reset-styles`:

| Элемент | Атрибут | Переключается |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | Пропс `HxRoot` `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | Пропс `HxRoot` `resetBodyStyles` |

Оба по умолчанию равны `true`. Отключите их для провайдера или глобально:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## Проброс нативных DOM-событий

Все компоненты пробрасывают нативные DOM-события в базовый HTML-элемент. События, не потреблённые внутри, передаются дальше. Поддерживаемые категории событий по типам элементов:

| Элемент | События |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | Всё вышеперечисленное + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | То же, что `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | Все стандартные события указателя и фокуса SVG |

---

## Временный паралич

Намеренно странное имя атрибута, который блокирует элемент управления на короткую операцию:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

Сейчас его учитывает только `HxSelect`. Пока атрибут присутствует, поле выбора игнорирует активацию указателем, активацию с клавиатуры и кнопку очистки, поэтому выпадающий список нельзя открыть. Это не визуальное состояние `disabled` — элемент сохраняет внешний вид и фокус — и защищает он только точки входа: уже открытый попап находится вне его досягаемости.

`HxPagination` устанавливает атрибут на оба своих списка, пока запрос страницы или размера страницы в пути, чтобы список не мог запустить второй запрос. Используйте его, только когда элемент управления нужно заблокировать без изменения его состояния `$disabled`; обычное отключение по-прежнему должно использовать `$disabled`.

---

## Опции выбора

Система опций (`HxSelectOptions`) используется `HxSelect`, `HxMSelect`, `HxMCheckbox` и `HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

Нет поля `disabled` и нет открытой индексной сигнатуры.

### HxSelectOptions (тип-объединение)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

Функциональная форма получает модель и контекст, **не** строку поиска. После загрузки опций фильтрация выполняется на стороне клиента по меткам; изменение фильтра не выполняет повторный запрос.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

Связанные пропсы, общие для этих потребителей: `optionsDependsOn` (обновление при изменении заданного пути или путей) и `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, по умолчанию `'clear'`).
