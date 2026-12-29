# Checkbox

## Базовое использование

Одиночный флажок, привязанный к полю модели. Значение сопоставляется с настраиваемой парой значений.

`HxWithCheckCheckbox` добавляет валидацию (см. [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 1-е значение = отмечено, 2-е = не отмечено. Необязательный 3-й элемент `(modelValue) => boolean` вызывается только тогда, когда значение модели не равно ни одному из первых двух |
| `text` | `ReactNode` | — | Текст подписи рядом с флажком |
| `enterToSwitchValue` | `boolean` | `false` | Клавиша Enter переключает значение |
| `spaceToSwitchValue` | `boolean` | `true` | Клавиша Space переключает значение |

## Отрисовка и события

Элемент управления отрисовывает ARIA `<span role="checkbox">`, а не нативный `<input>`; переключение вызывает `ERO.setValue` и перерисовывает компонент. Поэтому нативное событие `change` не возникает — реагируйте через `$model` / `$field` или `onClick` на корне.

`$disabled` блокирует клик и клавиатуру и убирает элемент управления из порядка обхода по Tab. `$visible` доступен через `HxEditSingleFieldProps`.

Передаются все стандартные события `<div>` — обычно используются: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Глобальная конфигурация

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Пользовательская пара значений

## С валидацией

Валидация запускается при изменении. Снимите отметку с флажка.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
