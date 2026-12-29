# Select

## Базовое использование

Выпадающий список с необязательной фильтрацией, сортировкой и очисткой. Внутри использует `HxPopup` для позиционирования.

`HxWithCheckSelect` добавляет валидацию (см. [WithCheck](/components/with-check)).

Длинные подписи выбранных значений обрезаются многоточием (в одну строку).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `options` | `HxSelectOptions<T>` | — | Источник опций ([см. Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Перезагружать опции при изменении указанного пути или путей |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Что делать с текущим значением при изменении опций |
| `clearable` | `boolean` | — | Показать кнопку очистки/X для сброса значения; также включает Delete (и Backspace на Mac) |
| `filter` | `boolean \| undefined` | — | Показать поле фильтра. Если не указано, появляется, когда число опций достигает `filterWhenOptionExceed`; `false` отключает его |
| `sort` | `boolean` | — | Сортировать опции по алфавиту по подписи |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Отрисовывает подпись закрытого контрола из выбранной опции (собственное поле опции `selectedLabel` всё равно имеет приоритет) |
| `placeholder` | `boolean` | `true` | Показывать ли текст плейсхолдера, когда ничего не выбрано |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Текст плейсхолдера или ключ i18n |
| `downIcon` | `ReactNode` | — | Пользовательская иконка раскрытия |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Прокручивать к текущему выбору / подсвечивать его при открытии |
| `filterWhenOptionExceed` | `number` | `8` | Автоматически включать фильтр, когда число опций **>=** этого значения (конфигурация ограничивает минимум 8) |
| `minPopupWidth` | `number` | — | Минимальная ширина всплывающего окна (px) |
| `maxPopupHeight` | `number` | `258` | Максимальная высота всплывающего окна (px); конфигурация ограничивает минимум 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Всплывающее окно не уже триггера |
| `enterToOpenPopup` | `boolean` | `false` | Enter открывает всплывающее окно, когда оно закрыто |
| `spaceToOpenPopup` | `boolean` | `true` | Пробел открывает всплывающее окно, когда оно закрыто |
| `popupPosition` | `'top' \| 'bottom'` | — | Принудительно разместить окно под / над триггером вместо автоопределения |
| `popupAlignTo` | `'left' \| 'right'` | — | Принудительно выровнять по горизонтали относительно триггера; логическое значение, поэтому отражается в RTL |
| `zIndex` | `number` | — | z-index всплывающего окна |
| `gapToEdge` | `number` | — | Минимальный зазор между всплывающим окном и краем **окна просмотра** (px) |

## Пропсы всплывающего окна (HxSelectPopup)

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Подпись во время асинхронной загрузки опций |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Подпись, когда ни одна опция не совпадает |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Плейсхолдер поля фильтра |

Фильтрация — это регистронезависимый поиск подстроки в подписи, выполняемый на стороне клиента по загруженным опциям; ввод в фильтре не перезапрашивает источник опций. Текст фильтра сохраняется при изменении опций: когда приходят новые опции, текст остаётся и применяется к ним заново. Когда при последующей загрузке опций их число становится меньше `filterWhenOptionExceed`, поле фильтра скрывается, его текст очищается, и ранее скрытые опции восстанавливаются.

## Навигация с клавиатуры

- **Стрелка вверх / вниз** — при закрытом окне открывает его; при открытом перемещает подсветку (манипуляции с DOM-атрибутами избегают перерисовок на больших списках). Отключённые опции пропускаются
- **Enter** — выбирает подсвеченную опцию; при закрытом окне открывает его, только если задан `enterToOpenPopup`
- **Пробел** — при закрытом окне открывает его, если задан `spaceToOpenPopup`; при открытом выбирает
- **Escape** — закрывает окно
- **Delete** / **Backspace (Mac)** — очищает значение, если задан `clearable`
- **Tab** — ловушки фокуса нет: на триггере Tab переводит фокус в поле фильтра; в фильтре Shift+Tab возвращает к триггеру, а Tab переходит к следующему узлу, доступному для фокуса

## Внутренняя система событий

Select использует `EventEmitter` для связи триггера и всплывающего окна:
- `EvtHxSelect_OptionSelect` — опция нажата/выбрана
- `EvtHxSelect_HoverPreviousOption` — стрелка вверх
- `EvtHxSelect_HoverNextOption` — стрелка вниз
- `EvtHxSelect_SelectHoverOption` — Enter на подсвеченной опции
- `EvtHxSelect_ClosePopup` — Escape или клик снаружи
- `EvtHxSelect_GetSelect` — триггер запрашивает DOM-узел select
- `EvtHxSelect_GetFilterInput` — триггер запрашивает DOM-узел поля фильтра

## Нативные DOM-события

Триггер-поле и всплывающее окно передают все стандартные DOM-события, но на практике они редко нужны — выбором управляет привязка `$model`/`$field`, а навигация с клавиатуры обрабатывается внутри. Используйте `onFocus`/`onBlur`, если нужно отслеживать состояние фокуса.

## Глобальная конфигурация

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Асинхронные опции

## С валидацией

Валидация запускается при изменении. Выберите страну, затем очистите значение кнопкой ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
