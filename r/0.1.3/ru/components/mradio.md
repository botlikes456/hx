# MRadio

## Базовое использование

Группа радиокнопок для одиночного выбора. Отрисовывает список радиокнопок из источника опций.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `options` | `HxSelectOptions<T>` | — | Источник опций ([см. Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Перезагружать опции при изменении указанного пути(ей) |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Что делать с текущим значением при изменении опций |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Направление разметки |
| `lanes` | `number` | — | Количество колонок сетки, 1–10 (для разметки `dir-x`, игнорируется при вертикальном направлении) |
| `gapX` | токен размера | — | Горизонтальный промежуток между опциями |
| `gapY` | токен размера | — | Вертикальный промежуток между опциями |
| `enterToSwitchValue` | `boolean` | `false` | Переключение клавишей Enter |
| `spaceToSwitchValue` | `boolean` | `true` | Переключение клавишей пробел |
| `$disabled` | `DisabledPropValue<T>` | — | Отключает всю группу |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Текст состояния загрузки |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Текст пустого списка опций |

`option.$disabled` отключает отдельную опцию. Сравнение выбранного значения строгое `===`. Нет `toModel` / `fromModel`, и нет группового `allowUnchecked` — клик по выбранной опции никогда не снимает выбор.

## Навигация с клавиатуры

Навигации стрелками на уровне группы нет. Каждая опция — отдельная точка остановки табуляции; Enter/Space выбирает опцию в фокусе.

## Отрисовка

Каждая опция отрисовывает ARIA-элемент `<span role="radio">`, а не нативный input. Индивидуальные слушатели событий обычно не нужны — выбор обрабатывается привязкой `$model`/`$field`.

## Глобальная конфигурация

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` разрешаются для каждой опции из настроек radio по умолчанию — настраивайте их через `configHxRadio`, а не `configHxMRadio`. Существует готовый вариант `HxWithCheckMRadio` (см. [WithCheck](/components/with-check)).

## См. также

- [HxMCheckbox](/components/mcheckbox) — вариант множественного выбора
- [HxRadio](/components/radio) — одиночная радиокнопка

## Вертикальная разметка

## С валидацией

Валидация выполняется при изменении. Выберите Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
