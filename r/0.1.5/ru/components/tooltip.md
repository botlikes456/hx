# Tooltip

## Базовое использование

Вспомогательный элемент — не отдельный компонент — который любой компонент, принимающий общие пропсы, может подключить через общий проп `tooltip`. Поддерживает 12 позиций размещения, переворот с учётом области просмотра и зеркалирование для RTL. Отрисовывается в портале через `HxTooltipProvider`, который уже включён в `HxRoot`.

## Использование

Любой компонент, принимающий общие пропсы, может подключить проп `tooltip`; `usePropsToDomExpose` автоматически связывает `onMouseEnter` / `onMouseLeave`. Связывания всплывающей подсказки по фокусу нет.

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` принимает строку, любой `ReactNode` или объект опций. Поля объекта: `content` (обязательно), `position`, `zIndex`, `showDelay`, `hideDelay`. Задержки переопределяются для каждого экземпляра; `showDelay` ограничивается минимумом 100 мс. Показанная подсказка автоматически скрывается через `hideDelay` (по умолчанию 5 с), а также при любой прокрутке или изменении размера предка.

## Позиции

`HxTooltipPosition` — 12 позиций:

| Семейство | Позиции |
|--------|-----------|
| Сверху | `top` `top-left` `top-right` |
| Снизу | `bottom` `bottom-left` `bottom-right` |
| Слева | `left` `left-top` `left-bottom` |
| Справа | `right` `right-top` `right-bottom` |

Если для запрошенной позиции нет места, подсказка один раз переворачивается в противоположную (`top`↔`bottom`, `left`↔`right`); если не подходит ни одна, она остаётся в запрошенной позиции. Варианты top/bottom проверяют только вертикальное место, а варианты left/right — только горизонтальное.

## API контекста

Компоненты, которым нужен полный контроль, могут использовать контекст подсказок (предоставляемый `HxTooltipProvider` или вложенный в `HxRoot`).

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

Контекст также предоставляет общие `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`, а также `onShow` / `offShow` и `onHide` / `offHide` для наблюдения за жизненным циклом подсказки.

## Конфигурация

`configHxTooltip` изменяет глобальные значения по умолчанию:

| Настройка | По умолчанию | Примечания |
|---------|---------|-------|
| `zIndex` | `1500` | минимум 15 |
| `showDelay` | `300` | мс, минимум 100 |
| `hideDelay` | `5000` | мс, минимум 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | токены внутренних отступов дизайн-системы |
| `arrowSize` | `8` | px, минимум 0 |
| `minTriggerSize` | `40` | px, минимум 0; управляет стрелками, выровненными по плечу |
| `animationGapSize` | `16` | px, минимум 0; зазор в анимации готовности/позиционирования |
| `gapToEdge` | `0` | px, минимум 0; минимальное расстояние до края области просмотра |

## Размещение

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
