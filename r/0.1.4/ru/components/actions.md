# Actions

## Базовое использование

Выпадающее меню действий — объединяет кнопку-триггер со всплывающим окном, содержащим элементы действий.

`tailing` принимает только элементы `HxButton`, как плоским списком, так и вложенными в массивы. Плоский массив — это одна группа; вложенные массивы — группы, разделённые разделителем. Любой другой элемент логируется и отбрасывается. `leading` дополнительно принимает `HxLabel` (отрисовывается как подпись триггера) или группу кнопок (массив `HxButton`, не фрагмент), и в этом случае добавляется кнопка-иконка "More" (многоточие) для открытия всплывающего окна.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Кнопкам во всплывающем окне принудительно задаётся `variant="ghost"`; `color` подставляется, только если элемент не задаёт свой. Клик по элементу автоматически закрывает всплывающее окно.

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Необязательная реактивная модель |
| `$visible` | `VisiblePropValue<T>` | `true` | Те же три формы, что и у `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Отключает триггер и убирает его из порядка обхода по Tab |
| `$change` | `ChangePropValue<T>` | — | Слушатель(и), вызываемые с `(event, model, context)` при изменении отслеживаемого пути |
| `color` | `HxColor` | `'primary'` | Цвет кнопки-триггера |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Вариант кнопки-триггера |
| `leading` | `HxActionsLeading` | — | Содержимое триггера (клик переключает всплывающее окно); при отсутствии используется кнопка "More" (многоточие) |
| `tailing` | `HxActionsTailing` | **обязательно** | Содержимое выпадающего окна |
| `zIndex` | `number` | `2000` | z-index всплывающего окна; `configHxActions({zIndex})` переопределяет общее значение по умолчанию для всплывающих окон |
| `gapToEdge` | `number` | `5` | Минимальный зазор между всплывающим окном и краем области просмотра (px), а не триггером; использует общие значения по умолчанию, `configHxActions({gapToEdge})` переопределяет |
| `popupPosition` | `'top' \| 'bottom'` | — | Принудительно разместить всплывающее окно под / над триггером вместо автоопределения |
| `popupAlignTo` | `'left' \| 'right'` | — | Принудительно выровнять по горизонтали относительно триггера; логическое значение, поэтому зеркалируется в RTL |

А также пропсы контейнера `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` и пропсы ячейки flex / grid; `direction` и `wrap` зафиксированы на `dir-x` / без переноса у триггера).

## Подкомпоненты

Внутренние `HxActionsLeadingContent` / `HxActionsTailingContent` **не** экспортируются из основного модуля пакета. Их задачи: leading обрабатывает показ/скрытие, обнаружение кликов снаружи и события клавиатуры; tailing отрисовывает всплывающее окно и управляет наведением через `data-hx-hover`.

Навигация с клавиатуры циклическая и пропускает отключённые элементы. Всплывающее окно как минимум такой же ширины, как триггер (`sameWidthAtMinimum`).

## Навигация с клавиатуры

- **Escape** — закрыть всплывающее окно
- **Enter / Пробел** — при открытом всплывающем окне выбрать элемент, на который наведён курсор
- **Стрелка вверх / вниз** — при закрытом окне открыть его; при открытом переместить наведение на предыдущий / следующий элемент

## Нативные DOM-события

Передаются все события кнопки-триггера и содержимого всплывающего окна. На практике взаимодействие происходит через собственные события содержимого `leading`/`tailing` (`onClick` на пунктах меню), а навигация с клавиатуры обрабатывается внутри.

## Глобальная конфигурация

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Сгруппированные действия

`leading` принимает группу кнопок; добавляется триггер More (многоточие) для открытия всплывающего окна.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
