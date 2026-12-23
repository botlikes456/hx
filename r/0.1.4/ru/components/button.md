# Button

## Базовое использование

Отрисовывает `<button type="button">`. Основной триггер действий в формах и диалогах.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Содержимое подписи кнопки |
| `color` | `HxColor` | `'primary'` | Цветовая схема |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Визуальный стиль |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Когда текст берётся из `$field`, принудительно отключается, если не задан `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | Применять перевод i18n к значению поля модели, когда задан `$field`. Не действует, когда используется `text` |
| `$model` | `HxObject<T>` | — | Реактивная модель для привязки значения/отключения |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Когда задан, текст кнопки читается из этого поля модели, а `text` игнорируется; `uppercase` принудительно отключается, если не задан `valueUseI18N` |
| `$visible` | `VisiblePropValue<T>` | `true` | Те же три формы, что и у `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Логическое значение, функция, вычисляемая при монтировании / повторной отрисовке родителя, или монитор `{on, handle}` для состояния, управляемого моделью |
| `$change` | `ChangePropValue<T>` | — | Слушатель(и), вызываемые с `(event, model, context)` при изменении отслеживаемого пути |

## Нативные DOM-события

`onClick` — основное событие для Button. Все остальные стандартные события `<button>` передаются, но нужны редко:

`onClick` защищён механизмом повторных событий (AEMT): пока обработчик
ещё выполняется, повторный `click` по той же кнопке игнорируется. Синхронный
обработчик снимает защиту при возврате; обработчик, возвращающий промис,
удерживает её до его завершения. Правила защиты см. в
[Utilities](/components/utilities#repeated-event-guard).

**Обычно используется**: `onClick`.

**Доступны, но обычно не нужны** (компонент обрабатывает их внутри): значение/отключение через `$model`/`$disabled`.

**Доступны при необходимости**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Исключённые нативные атрибуты**: `disabled` (используйте `$disabled`), `type` (жёстко задан как `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Все остальные стандартные атрибуты `<button>` (включая `autoFocus`, `form`, `name`) передаются.

## Глобальная конфигурация

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Реактивное состояние

## Все стили

Каждое сочетание `color` × `variant`. Кнопки по умолчанию в верхнем регистре (проп `uppercase`); `link` игнорирует заливку и ведёт себя как встроенный текст.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
