# OptionsLabel

## Базовое использование

Компонент отображения, который преобразует связанное значение (одно или массив) в подписи опций. Использует тот же конвейер опций, что и `HxSelect` (статический массив или синхронная/асинхронная функция опций). Отрисовывает `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Совпавшая опция отрисовывает `option.selectedLabel ?? option.label`. Сравнение значений нестрогое (`==`), поэтому числовое значение модели соответствует числовому значению опции. Совпавшее значение также отражается в атрибуте `data-hx-options-label-value`.

## Состояния (`data-hx-options-label-state`)

| Состояние | Условие | Содержимое |
|-------|-----------|---------|
| `loading` | опции ещё не получены | `optionsOnLoadKey` |
| `no-options` | опции получены как пустой массив | `noOptionsKey` |
| `no-value` | связанное значение равно null/undefined | пусто |
| `option-found` | совпало одно значение или каждое значение массива | совпавшая подпись(и), массив объединён через `,` |
| `some-option-not-found` | массив с частичными совпадениями | только совпавшие подписи, отсутствующие значения пропущены |
| `option-not-found` | одно значение не совпало или ни одно значение массива не совпало | `optionNotFoundKey` (одно) / пусто (массив) |

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель (обязательно) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь к отображаемому значению |
| `options` | `HxSelectOptions<T>` | — | Источник опций: статический массив, синхронная или асинхронная функция |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Пути модели, запускающие перезагрузку опций |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Корректировка значения при перезагрузке опций через `optionsDependsOn`; при `'clear'` перезагрузка устанавливает значение в `null`, когда оно не равно null (не только когда оно исчезает из новых опций) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Текст состояния загрузки |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Текст состояния пустых опций |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Текст состояния «не найдено» |

## Глобальная конфигурация

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Значения-массивы

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
