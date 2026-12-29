# MCheckbox

## Базовое использование

Группа флажков множественного выбора. Отрисовывает список флажков из источника опций.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели (содержит массив выбранных значений) |
| `options` | `HxSelectOptions<T>` | — | Источник опций — статический массив или функция, возвращающая массив / промис ([см. Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Перезагружать опции при изменении указанного пути или путей |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Что делать с текущим значением при изменении опций |
| `toModel` | `(value, context) => any` | — | Преобразовать отображаемый массив отмеченных значений в значение модели |
| `fromModel` | `(value, context) => Array<any>` | — | Преобразовать значение модели в отображаемый массив отмеченных значений |
| `maxChecked` | `number` | — | Максимальное число выбранных одновременно. При достижении лимита неотмеченные опции отключаются; отмеченные остаются доступными |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Направление разметки |
| `lanes` | `number` | — | Число колонок сетки, 1–10 (для разметки `dir-x`, игнорируется при вертикальном направлении) |
| `gapX` | токен размера | — | Горизонтальный промежуток между опциями |
| `gapY` | токен размера | — | Вертикальный промежуток между опциями |
| `enterToSwitchValue` | `boolean` | `false` | Клавиша Enter переключает значение |
| `spaceToSwitchValue` | `boolean` | `true` | Клавиша Пробел переключает значение |
| `$disabled` | `DisabledPropValue<T>` | — | Отключает всю группу |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Текст состояния загрузки |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Текст при отсутствии опций |

`option.$disabled` отключает отдельную опцию. Пустой выбор записывается как `(void 0)`, а сравнение выбранных значений использует нестрогое `==`.

## Навигация с клавиатуры

Навигации стрелками на уровне группы нет. Каждая опция — отдельная точка останова Tab; Enter/Пробел переключает опцию в фокусе.

## Отрисовка

Каждая опция отрисовывает ARIA `<span role="checkbox">`, а не нативный input. Отдельные слушатели событий нужны редко — выбор обрабатывается привязкой `$model`/`$field`.

## Глобальная конфигурация

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` разрешаются для каждой опции из значений по умолчанию флажка — настраивайте их через `configHxCheckbox`, а не `configHxMCheckbox`. Существует готовый вариант `HxWithCheckMCheckbox` (см. [WithCheck](/components/with-check)).

## См. также

- [HxMRadio](/components/mradio) — вариант радиокнопок с одиночным выбором
- [HxSelectOptions](/components/common#select-options) — справочник по типу опций

## Горизонтальные колонки

## С валидацией

Валидация выполняется при изменении. Снимите отметки со всех опций.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
