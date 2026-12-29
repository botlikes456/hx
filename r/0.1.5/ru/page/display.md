# Отображение

Узлы отображения выводят содержимое только для чтения: текст, теги состояния, баннеры-призывы и отображаемый текст опций. Они поддерживают общую привязку `$model`/`$field`, реактивное состояние и DOM-группы там, где это допускает базовый компонент.

## `label`

Конструктор: `label(text?, options?)` или `label(options)`. Текст можно опустить, когда подпись привязана к модели через `$model`/`$field`.

`label` отрисовывает `HxLabel`: статический текст, значение модели или вложенный узел страницы/React-узел.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `text` | содержимое страницы | — | Текст, узел страницы или React-узел; строки, начинающиеся с `~`, — ключи i18n. |
| `color` | `HxColor` | — | Токен цвета текста (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Отрисовывать непрозрачный фон с использованием `color`. |
| `clickable` | `boolean` | — | Включить стилизацию кликабельности. |
| `hoverable` | `boolean` | — | Включить стилизацию наведения. |
| `hovered` | `boolean` | — | Принудительно установить состояние наведения независимо от указателя. |
| `active` | `boolean` | — | Пометить подпись как активную. |
| `indent` | `boolean` | — | Добавить встроенные отступы содержимому с обеих сторон. |
| `valueUseI18N` | `boolean` | `false` | Применять перевод i18n к значению, привязанному через `$model`/`$field`. |
| `format` | `HxFormats` | — | Форматировать привязанное значение (`df`, `nf0`, `nf2`, ...); переопределяет перевод i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | поля with-label | — | Отрисовывать подпись через `HxWithLabel`, когда задан `$label` или `$labelTooltip`. |

Подписи с привязкой к модели принимают `$model`/`$field`; поддерживаются `$disabled`, `$visible` и `$change`. Сценарные хуки стилизации, такие как `data-hx-label-single-line-ellipsis`, — это включаемые атрибуты `data-hx-*`, передаваемые через `$attrs`. Подробности о базовом компоненте см. в [Компонент Label](/components/label).

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Конструктор: `badge(text?, options?)` или `badge(options)`. Текст можно опустить при привязке через `$model`/`$field`.

Бейдж на основе `HxLabel` для тегов состояния, счётчиков и пометок.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `text` | содержимое страницы | — | Текст бейджа, узел страницы или React-узел. Если заданы `$model` и `$field`, текст бейджа берётся из значения модели. |
| `color` | `HxColor` | `'primary'` | Цветовая тема бейджа. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Визуальный стиль. |
| `size` | `'sm' \| 'std'` | `'sm'` | Размер бейджа. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Радиус скругления, включая радиус «таблетки». |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Горизонтальные внутренние отступы, включая `text-indent` для выравнивания с отступами подписей. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Флаги интерактивной стилизации. |
| `indent` | `boolean` | — | Добавить встроенные отступы содержимому с обеих сторон. |
| `valueUseI18N` | `boolean` | `false` | Переводить значение модели, привязанное через `$model`/`$field`. |
| `format` | `HxFormats` | — | Форматировать привязанное значение; переопределяет перевод i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | поля with-label | — | Обернуть через `HxWithLabel`. |

Бейджи поддерживают `$disabled`, `$visible` и `$change`. См. [Компонент Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Конструкторы: `callout({kind, message, ...options})` и готовые фабрики `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Баннер со значком и сообщением. Базовой форме требуется `kind`, который может быть предустановленным значением `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) или пользовательским узлом страницы/React-узлом со значком. Готовые фабрики задают вид и требуют только `message`.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| содержимое страницы | — | Обязателен для базовой фабрики. Предустановленный вид или пользовательский узел значка. |
| `message` | содержимое страницы | — | Обязательно. Содержимое, отображаемое рядом со значком. |
| `justifyContent`, `alignItems`, `alignContent` | значения выравнивания flex | — | Выравнивание flex-контейнера призыва. |
| `gapX`, `gapY` | `HxGap` | — | Промежутки внутри призыва. |

Он также принимает стандартные общие пропсы `HxFlex` (размер, внутренние и внешние отступы, рамка, размещение ячейки), `$model`, DOM-группы и `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

См. [Компонент Callout](/components/callout).

## `optionsLabel`

Конструктор: `optionsLabel({options, $field, ...options})`. `options` и `$field` обязательны; `$model` может быть унаследован.

Отображает текст выбранной в модели опции (или список выбранных опций). Принимает общий источник опций, описанный в [Опции форм и выбор](/page/form-options):

- `options` — статический массив `{value, label, selectedLabel?, $visible?, $disabled?}` или синхронная/асинхронная функция `(model, context) => options`.
- `optionsDependsOn` — путь или пути, изменение которых перезагружает динамические опции.
- `onOptionsChange` — `'none'` или `'clear'`, или функция сопоставления.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — содержимое страницы для состояний загрузки, пустого списка и отсутствия опции (по умолчанию ключи i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` и `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — обёртка with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

См. [Компонент Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
