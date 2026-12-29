# Popup

## Базовое использование

Всплывающее overlay, привязанное к элементу-триггеру. Публичная точка входа — `HxPopupProvider`: он принимает триггер через проп `trigger`, а содержимое всплывающего окна — как `children`. Сам `HxPopup` не экспортируется из основного модуля пакета, поэтому не отрисовывайте его напрямую.

Автоматически определяет границы области просмотра: предпочитает размещение снизу, при нехватке места — сверху. Передайте `position` / `alignTo`, чтобы задать размещение принудительно. В RTL строчное выравнивание зеркально отражается.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Пропсы (HxPopupProvider)

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Обязательно.** Элемент-триггер |
| `children` | `ReactNode` | — | **Обязательно.** Содержимое всплывающего окна |
| `sameWidthAtMinimum` | `boolean` | — | **Обязательно.** Минимальная ширина всплывающего окна следует за шириной триггера; при `false` опция отрисовки `minWidth` игнорируется |
| `zIndex` | `number` | `2000` | CSS z-index, ограничивается снизу до `20` |
| `gapToEdge` | `number` | `5` | Минимальный промежуток между всплывающим окном и краем **области просмотра** (px), ограничивается снизу до `2` |
| `steady` | `ReactNode` | — | Постоянные дочерние элементы, которые сохраняются даже при закрытом всплывающем окне (например, загрузчики данных) |

Атрибуты данных (кроме `data-hx-popup` / `data-hx-popup-state`) передаются корню всплывающего окна.

## Опции отрисовки (HxPopupRenderOptions)

Передаются в `show()` / `relayout()`. Расширяют `HxRectRange`.

| Опция | Тип | По умолчанию | Описание |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | авто | Принудительно разместить всплывающее окно над / под триггером |
| `alignTo` | `'left' \| 'right'` | авто | Принудительное горизонтальное выравнивание относительно триггера. Логическое: `left` означает inline-start, поэтому отражается в RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Ограничения размера. `minWidth` применяется, только когда `sameWidthAtMinimum` провайдера равен `true` |

## Отложенная отрисовка портала

Портал всплывающего окна отрисовывается в DOM только при показе окна. Когда окно скрыто, DOM-узлов портала не существует. Используйте `steady` для компонентов, которые должны оставаться смонтированными независимо от видимости (например, `HxSelectOptionsHolder`).

## Конечный автомат жизненного цикла

```
hidden → prepare → prepared → active → hide → hidden
```

Шаг `hide → hidden` управляется переходом закрытия. Резервное ожидание по времени всегда завершает шаг, поэтому окно, у которого переход никогда не срабатывает, не застревает в `hide`.

## Хук

`useHxPopup()` — доступен внутри содержимого всплывающего окна:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` закрывает всплывающее окно; `relayout(triggerEl, options)` пересчитывает его позицию; `show(triggerEl, options)` требует элемент-триггер. `isVisible(callback)` отвечает синхронно по состоянию жизненного цикла портала.

## Поведение триггера живёт в `usePopupVisibleRef`

Всплывающее окно **не** устанавливает само по себе обнаружение клика/фокуса снаружи или переразмещение при прокрутке/изменении размера предков. Пользовательский триггер должен использовать для этого `usePopupVisibleRef`; иначе всплывающее окно останется открытым.

Вложенные всплывающие окна считаются внутренними: `HxPopupProvider`, отрисованный в содержимом этого окна, регистрирует своё всплывающее окно у ближайшего предка, поэтому клик по опции `HxSelect` (или любого другого элемента со всплывающим окном) внутри содержимого не закрывает внешнее окно. Соседние всплывающие окна остаются независимыми и всё равно закрывают друг друга.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

См. [Hooks](/components/hooks#usepopupvisibleref).

## Нативные DOM-события

`HxPopup` принимает только пропсы атрибутов данных (плюс перечисленные выше пропсы размеров), а не стандартные обработчики DOM-событий. Прикрепляйте обработчики к триггеру или к элементам внутри содержимого всплывающего окна.

## Глобальная конфигурация

| Настройка | Тип | По умолчанию | Описание |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | Базовый z-index слоёв всплывающих окон, минимум `20` |
| `gapToEdge` | `number` | `5` | Минимальный промежуток между всплывающим окном и краем области просмотра (px), минимум `2` |
| `showAnimationTime` | `number` | `200` | Резервное ожидание в мс при показе. Используется, только когда не объявлены transition или animation |
| `closeAnimationTime` | `number` | `50` | Резервное ожидание в мс при закрытии |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Пользовательский триггер

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
