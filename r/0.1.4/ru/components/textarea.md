# Textarea

## Базовое использование

Многострочное поле ввода текста. Отрисовывает `<textarea>`.

`HxWithCheckTextarea` добавляет валидацию (см. [WithCheck](/components/with-check)).

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `selectAll` | `boolean` | `true` | Выделять весь текст при фокусе |
| `autoRows` | `boolean \| number` | — | Автоматически увеличивать высоту по содержимому. `true` увеличивает без ограничения; число ограничивает высоту указанным числом строк и действует, только если оно больше `rows` (иначе авторасширение отключено). В режиме `true` всё равно применяется CSS `max-height` |
| `rows` | `number` | `5` | Начальное число видимых строк. Не ограничивается для каждого экземпляра; глобальное значение по умолчанию ограничивается минимумом `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | Поведение изменения размера пользователем; `dir-x` — горизонтально, `dir-y` — вертикально |
| `placeholder` | `ReactNode` | — | Оверлей-подсказка, отрисовываемый внутри поля, а не нативный атрибут `placeholder`. Также показывается в отключённом состоянии и состоянии только для чтения, пока значение пусто |
| `charLimit` | `number` | — | Показывает счётчик `<count> / <limit>` рядом с textarea. Только отображение, ввод не обрезается. Скрыт в отключённом состоянии или состоянии только для чтения |
| `$domBox` | HTML attributes | — | Дополнительные атрибуты для обёртки `<div>` |
| `emitChangeOnBlur` | `boolean` | `false` | Модель записывается без события при каждом изменении; событие изменения испускается при потере фокуса или нажатии Enter |
| `emitChangeDelay` | `number` | `150` | Когда `emitChangeOnBlur` = `false`, задержка перед испусканием события изменения. Отрицательные значения приводятся к 0 |

`name` по умолчанию равен пути модели, если не указан.

## Нативные DOM-события

**Обычно используется**: `onFocus`, `onBlur`, `onKeyDown` (например, Ctrl+Enter для отправки).

**Доступны, но обычно не нужны**: `onChange`, `onInput` — изменения значений обрабатываются реактивной привязкой `$model`/`$field`.

**Доступны при необходимости**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (события IME обрабатываются внутри), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`.

**Исключённые нативные атрибуты**: `disabled` (используйте `$disabled`), `value`, `placeholder` (используйте проп `placeholder` компонента), `readOnly` (используйте `$readonly`), `rows` (используйте проп `rows` компонента), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`.

Все остальные стандартные атрибуты `<textarea>` (включая `autoFocus`, `spellCheck`) передаются.

## Глобальная конфигурация

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## Автоувеличение

## С валидацией

Валидация выполняется при изменении. Удалите текст, чтобы осталось меньше 10 символов.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
