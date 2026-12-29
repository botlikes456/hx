# Radio

## Базовое использование

Одиночная радиокнопка, привязанная к полю модели.

`HxWithCheckRadio` добавляет валидацию (см. [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 1-е значение = отмечено, 2-е = не отмечено. Необязательный 3-й элемент `(modelValue) => boolean` вызывается только тогда, когда значение модели не равно ни одному из первых двух |
| `allowUnchecked` | `boolean` | `false` | Разрешить снятие выбора с уже выбранной радиокнопки; применяется к клику и клавиатуре |
| `text` | `ReactNode` | — | Текст подписи рядом с радиокнопкой |
| `enterToSwitchValue` | `boolean` | `false` | Клавиша Enter переключает |
| `spaceToSwitchValue` | `boolean` | `true` | Клавиша Space переключает |
| `$visible` | `VisiblePropValue<T>` | `true` | Те же три формы, что и `$disabled`, через `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Блокирует клик и клавиатуру и убирает элемент управления из порядка обхода по Tab |
| `$change` | `ChangePropValue<T>` | — | Слушатель(и), вызываемые с `(event, model, context)` при изменении отслеживаемого пути |

## Отрисовка и события

Элемент управления отрисовывает ARIA `<span role="radio">`, а не нативный `<input>`. Переключение только вызывает `ERO.setValue` и перерисовывает компонент, поэтому нативное событие `change` не возникает — реагируйте через `$model` / `$field` или `onClick` на корне.

## Глобальная конфигурация

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Разрешить снятие выбора

## С валидацией

Валидация запускается при изменении. Нажмите ещё раз на выбранную радиокнопку, чтобы снять выбор.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
