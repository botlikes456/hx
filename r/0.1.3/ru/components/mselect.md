# MSelect

## Базовое использование

Выпадающий список множественного выбора на основе одиночного [Select](/components/select) — то же поведение всплывающего окна, фильтрации и клавиатуры, с семантикой множественного выбора: значение модели — массив выбранных значений опций, выбор переключается во всплывающем окне, а выбранные опции отрисовываются как удаляемые бейджи в поле ввода.

`HxWithCheckMSelect` добавляет валидацию (см. [WithCheck](/components/with-check)).

Значение модели может иметь любую форму благодаря преобразователям `toModel`/`fromModel`; без них поле содержит просто массив выбора. Пустой выбор записывает в модель `(void 0)`.

В компактном режиме выбранные опции отрисовываются в одну строку; переполняющиеся опции сворачиваются в бейдж `+N`. В режиме по умолчанию (не компактном) каждая выбранная опция отрисовывается как бейдж с кнопкой удаления.

Delete (или Backspace на Mac) на **поле выбора** очищает **все** выбранные значения через `clearValue()` — этот путь требует `clearable`. На отдельном **бейдже** он удаляет только это выбранное значение — кнопка удаления на бейдже и Delete / Backspace на уровне бейджа требуют лишь, чтобы компонент не был `$disabled`, независимо от `clearable`. Выбранные опции помечаются во всплывающем окне иконкой-галочкой, а в компактном режиме также сортируются в начало (сортировка опций, если включена, по-прежнему применяется внутри каждой группы).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Пропсы

Те же, что и [пропсы Select](/components/select#props), плюс:

`clearable` по умолчанию равно `true` для `HxMSelect` (у одиночного select значения по умолчанию нет); настраивается глобально через `configHxMSelect({ clearable: false })`.

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Преобразовать отображаемый массив выбранных значений в значение модели |
| `fromModel` | `(value, context) => Array<any>` | — | Преобразовать значение модели в отображаемый массив выбранных значений |
| `compact` | `boolean` | `false` | Однострочная отрисовка с переполнением, сворачиваемым в бейдж `+N`; выбранные опции во всплывающем окне сортируются в начало |

Также поддерживаются (с тем же значением, что и в `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (по умолчанию `'clear'`), `enterToOpenPopup` (по умолчанию `false`), `spaceToOpenPopup` (по умолчанию `true`), `sameWidthAtMinimum` (по умолчанию `true`).

У `HxMSelect` нет пропа `maxChecked`; только `HxMCheckbox` ограничивает число выбранных. Всплывающее окно остаётся открытым при переключении опций, а опции сравниваются нестрогим `==`.

## Пропсы всплывающего окна (HxMSelectPopup)

Те же, что и [пропсы всплывающего окна Select](/components/select#popup-props-hxselectpopup), с теми же значениями ключей i18n по умолчанию, что и у одиночного select.

## Навигация с клавиатуры

Та же, что и [навигация с клавиатуры Select](/components/select#keyboard-navigation), с двумя отличиями: Delete / Backspace на поле ввода очищает **все** выбранные значения (Delete / Backspace на уровне бейджа удаляет только этот бейдж), а Tab на триггере переводит фокус на поле фильтра только в компактном режиме или когда ничего не выбрано — при отрисованных бейджах они участвуют в стандартном порядке Tab.

## Внутренняя система событий

Повторяет `EventEmitter` select под именами `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — опция нажата/переключена (поле ввода обновляет модель)
- `EvtHxMSelect_OptionDeselect` — опция удалена кнопкой удаления на бейдже (всплывающее окно сбрасывает свою активную метку)
- `EvtHxMSelect_OptionDeselectAll` — все выбранные значения очищены (всплывающее окно сбрасывает все активные метки)
- `EvtHxMSelect_HoverPreviousOption` — стрелка вверх
- `EvtHxMSelect_HoverNextOption` — стрелка вниз
- `EvtHxMSelect_SelectHoverOption` — Enter на выделенном
- `EvtHxMSelect_ClosePopup` — Escape или клик снаружи
- `EvtHxMSelect_GetSelect` — триггер запрашивает DOM-узел select
- `EvtHxMSelect_GetFilterInput` — триггер запрашивает DOM-узел поля фильтра

## Глобальная конфигурация

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Также доступно через цепочечный API настроек: `HxSettings.mSelect({...})`.

## Асинхронные опции

## С валидацией

Валидация выполняется при изменении. Очистите выбор кнопкой ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
