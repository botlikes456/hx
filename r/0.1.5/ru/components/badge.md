# Badge

## Базовое использование

Небольшой тег/капсула для обозначения статуса. Отрисовывает `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Содержимое бейджа |
| `color` | `HxColor` | `'primary'` | Цвет текста и фона |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Визуальный стиль |
| `size` | `'sm' \| 'std'` | `'sm'` | Вариант размера |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Радиус скругления. `'round'` = полностью скруглённая капсула |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Горизонтальные внутренние отступы |
| `valueUseI18N` | `boolean` | `false` | Применять i18n к значению, прочитанному из `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели для реактивного текста |

Плюс все пропсы `HxLabel`, кроме `opaque`, `borderRadius`. `variant="solid"` (по умолчанию) отрисовывает базовый label непрозрачным, поэтому цвет заполняет бейдж; `outline` и `dashed` — нет.

## Нативные DOM-события

Передаются все стандартные события `<span>`: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. На практике Badge обычно является только отображаемым элементом.

## Глобальная конфигурация

Задаёт значения по умолчанию для каждого `HxBadge`. Значения по умолчанию читаются при отрисовке, поэтому конфигурация применяется глобально и сразу; проп, переданный бейджу, всегда побеждает.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Варианты статуса

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
