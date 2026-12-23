# Callout

## Базовое использование

Встроенное информационное сообщение с иконкой и текстом.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'` или пользовательский элемент иконки |
| `message` | `ReactNode` | — | Содержимое сообщения |

`HxCalloutProps` расширяет `HxFlexProps` (кроме `direction`, `wrap` и `children`), поэтому принимаются `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, пропсы ячеек flex/grid и сквозная передача атрибутов данных. `configHxCallout` задаёт значения по умолчанию для `border`, `borderRadius` и внутренних отступов.

## Соответствие видов

| `kind` | Иконка | Цвет |
|--------|------|-------|
| `'info'` | `Info` | синий |
| `'success'` | `Success` | зелёный |
| `'question'` | `Question` | primary (синий) |
| `'warn'` | `Exclamation` | жёлтый |
| `'error'` | `Error` | красный |

## Нативные DOM-события

Передаются все стандартные события `<div>`. Callout — элемент только для отображения, поэтому на практике слушатели событий ему нужны редко.

## Глобальная конфигурация

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Вид question

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
