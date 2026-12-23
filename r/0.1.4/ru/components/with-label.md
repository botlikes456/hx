# WithLabel

## Базовое использование

HOC подписи, который размещает строку подписи над любым реактивным компонентом. Подпись отрисовывается через `HxLabel`, поэтому строки, начинающиеся с `~`, переводятся как ключи i18n. Необязательная подсказка прикрепляется к иконке рядом с подписью.

---

## HxWithLabel (HOC)

Оборачивает любой реактивный компонент строкой подписи: первая строка содержит `$label` и иконку подсказки, вторая строка — обёрнутый компонент. Обёртка — вертикальный flex-контейнер; обёрнутый компонент занимает всю ширину. HOC разрешает `$visible`, `$disabled` и `$readonly` и передаёт разрешённые логические значения обёрнутому компоненту, а также сам использует пропсы разметки (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), записывая их на обёртку `<div data-hx-with-label-box="">`.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Содержимое подписи, отрисовываемое через `HxLabel`. Префикс `~` для ключей i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Подсказка, показываемая на иконке подписи; опустите, чтобы скрыть иконку |
| `$domLabelBox` | HTML attributes | — | Дополнительные атрибуты для обёртки `<div>` |

### `$labelTooltip`

Расширяет общие опции подсказки (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) полем `icon`. Подсказка прикрепляется только к иконке.

| `icon` | Отрисованная иконка | Цвет |
|--------|---------------|-------|
| `'required'` (по умолчанию) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| любой `ReactNode` | отрисовывается как есть | — |

Иконки `info` и `question` получают дополнительный отступ в начале строки, чтобы их круглая форма не прилегала слишком близко к тексту подписи.

### Атрибуты данных

| Атрибут | Использование |
|-----------|-------|
| `data-hx-with-label-box` | Обёртка `<div>`; получает пропсы разметки и HTML-пропсы обёртки |
| `data-hx-with-label-row` | `<div>` первой строки с подписью и иконкой |
| `data-hx-with-label-text` | Span `HxLabel` подписи |
| `data-hx-with-label-icon` | Span `HxLabel` иконки |
| `data-hx-with-label-icon-kind` | Вид готовой иконки: `required` / `info` / `question`; отсутствует для пользовательской иконки |

---

## Создание компонента с подписью

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Держите один обёрнутый компонент на модуль (или на `const`), а не вызывайте `HxWithLabel` внутри функции отрисовки, чтобы React сохранял стабильную идентичность компонента.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
