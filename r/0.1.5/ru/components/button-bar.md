# ButtonBar

## Базовое использование

Горизонтальная панель, группирующая кнопки в секции leading (слева) и tailing (справа). Расширяет `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Кнопки слева |
| `tailing` | `ReactNode` | — | Кнопки справа |
| `gapX` | токен размера | `'xs'` | Горизонтальный промежуток между кнопками |
| `gapY` | токен размера | `'xs'` | Вертикальный промежуток между кнопками |
| `paddingX` | токен размера | `'lg'` | Горизонтальные внутренние отступы |
| `paddingT` | токен размера | `'md'` | Верхний внутренний отступ |
| `paddingB` | токен размера | `'md'` | Нижний внутренний отступ |

Наследует все пропсы `HxFlex`, кроме `justifyContent` и `children`.

## Логика выравнивания

| Состояние | `justify-content` |
|-------|-------------------|
| Присутствуют и `leading`, и `tailing` | `space-between` |
| Только `leading` | `start` |
| Только `tailing` | `end` |

Значение записывается как `data-hx-justify-content` (`start` / `end`, а не `flex-start` / `flex-end`).

## HxCompactButtonBar

То же, что `HxButtonBar`, но с `paddingX`, `paddingT` и `paddingB`, равными `'none'`; `gapX` / `gapY` остаются `'xs'`.

## Нативные DOM-события

Как и `HxFlex`: все события `<div>` передаются, но для контейнера разметки они нужны редко.

## Глобальная конфигурация

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Сгруппированные кнопки

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
