# Label

## Базовое использование

Стилизованная текстовая подпись с состояниями наведения/активности и необязательной привязкой к модели. Отрисовывает `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Содержимое подписи. Начинайте с `~` для ключей i18n; напишите `\~`, чтобы отобразить литеральный ведущий `~`. Игнорируется, когда указаны одновременно `$model` и `$field` |
| `color` | `HxColor` | — | Цвет текста |
| `opaque` | `boolean` | — | Показывать непрозрачный фон за текстом |
| `clickable` | `boolean` | — | Стиль `cursor: pointer` |
| `hoverable` | `boolean` | — | Включить визуальный эффект наведения |
| `hovered` | `boolean` | — | Принудительно задать состояние наведения (управляемое) |
| `active` | `boolean` | — | Принудительно задать активное/нажатое состояние (управляемое) |
| `borderRadius` | `HxBorderRadius` | — | Радиус рамки |
| `valueUseI18N` | `boolean` | `false` | Применять i18n к значению, прочитанному из `$model` / `$field`. Статический `text` разрешается по префиксу `~` |
| `format` | `HxFormats` | — | Преобразователь формата, применяемый к любому тексту подписи, включая статический `text`. Предопределённый код (`ng` / `nf0`-`nf6` (английская группировка), `df` / `tf` / `dtf`) или функция `(value) => ReactNode`; любой другой код, включая локализованные варианты предопределённых, должен быть сначала зарегистрирован через `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Горизонтальные внутренние отступы (`HxPadding` или `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Вертикальные внутренние отступы |
| `indent` | `boolean` | — | Оставлять строковый отступ у содержимого с обеих сторон, то же, что `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | Не проп; поля ввода устанавливают `data-hx-label-single-line-ellipsis` на текстовых подписях, чтобы они отрисовывались в одну строку с многоточием при переполнении (дочерние элементы сохраняют стандартную flex-разметку) |
| `data-hx-label-input-embed` *(data attr)* | — | — | Пользовательский маркер для подписи, встроенной в префикс/суффикс поля ввода; связывает высоту, отступы и цвета состояния с окружающим полем ввода (компоненты также устанавливают его внутри для собственных встроенных подписей) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | Пользовательский маркер для встроенных текстовых подписей на ведущей/завершающей стороне поля ввода; требует `data-hx-label-input-embed`, добавляет стандартный горизонтальный отступ (сужается до 4px на стороне, обращённой к иконке, рядом с подписью-иконкой) и убирает дублирующийся левый отступ между последующими текстовыми подписями на той же стороне. Не используйте на подписях-иконках |
| `data-hx-label-svg-icon` *(data attr)* | — | — | Пользовательский маркер для встроенной подписи только с иконкой; задаёт подписи квадратный размер и центрирует иконку. Требует `data-hx-label-input-embed` и не должен сочетаться с маркерами префикса/суффикса |
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | При привязке отображает значение поля модели вместо `text` |

## Нативные DOM-события

Передаются все события `<span>`. Полезны при включённых `clickable` или `hoverable`: `onClick`, `onMouseEnter`, `onMouseLeave`. В остальных случаях Label обычно только отображает содержимое и не нуждается в слушателях событий.

## Глобальная конфигурация

Задаёт значения по умолчанию для каждого `HxLabel`. Значения по умолчанию читаются во время отрисовки, поэтому конфигурация применяется глобально и сразу; проп, переданный подписи, всегда имеет приоритет.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Интерактивные состояния

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
