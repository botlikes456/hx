# Overlay

## Базовое использование

Базовый компонент overlay — система модальных окон/панелей/уведомлений на основе порталов. Содержимое отрисовывается в `document.body` через корень портала. Обычно используется через компоненты более высокого уровня (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Для overlay в дереве требуется `HxOverlayProvider`; `HxRoot` уже включает его. Каждый overlay — это **шаблон**: `id` обязателен, компонент ничего не отрисовывает, пока не вызван `useHxOverlay().show(id, $model)`, и тот же id можно показывать повторно для создания одновременных экземпляров. Позиционирование и анимации выезда используют логические свойства, поэтому в направлении RTL панели и уведомления зеркально отражаются к противоположному краю.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `id` | `string` | — | **Обязательно.** Идентификатор шаблона, используемый `show()` |
| `role` | `HxOverlayRole` | — | Тип overlay (см. ниже) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Ширина содержимого |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Максимальная высота содержимого |
| `zIndex` | `number` | `1000` | CSS z-index. Значение по умолчанию (и значение, заданное через `configHxOverlay`) ограничивается снизу до `10`; проп `zIndex` экземпляра используется как есть |
| `hideOnClickBackdrop` | `boolean` | конфигурация (`false`) | Закрывать overlay при клике на фон |
| `hideOnEscape` | `boolean` | конфигурация (`false`) | Закрывать overlay по клавише Escape |
| `autoGrabFocus` | `boolean` | `true` | При открытии фокусировать `[data-hx-first-element]` (или первый фокусируемый элемент); если фокусируемых элементов нет — контейнер содержимого |
| `tabTrap` | `boolean` | `true` | Удерживать циклическое перемещение `Tab` / `Shift+Tab` внутри overlay |

## Программный показ и скрытие

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Колбэк показа выполняется **один раз**, после монтирования экземпляра и появления его портала в DOM, но до завершения анимации открытия.
- `hide(handle, callback)` принимается, когда overlay уже на экране. Колбэк получает `accepted: boolean` — `true` только для скрытия, которое действительно запускает выход; скрытие в кадре монтирования (например, изнутри колбэка показа) отклоняется с предупреждением в консоли, а `accepted` равно `false`. Проверяйте данные **до** вызова `show()`, а не открывайте и сразу не закрывайте.
- Внутри содержимого overlay `useHxOverlayInstance().hide(callback)` следует тому же правилу; из любого контекста hx он также доступен как `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Передавайте `AnyUtils.noop` (экспортируется из пакета), когда результат не нужен.

## Фокус и клавиатура

Открытый overlay владеет клавиатурой:

- Контейнер содержимого и фон программно фокусируемы (`tabindex="-1"`), поэтому клик по пустой области сохраняет фокус внутри overlay.
- `Escape` закрывает overlay (когда включён `hideOnEscape`), где бы ни находился фокус — на содержимом, фоне или любом элементе внутри.
- **Корень портала** реализует удержание `Tab` / `Shift+Tab` (а не контейнер содержимого). С фона они входят вперёд в `[data-hx-first-element]` (или первый фокусируемый элемент), а назад — на последний фокусируемый элемент.
- При закрытии фокус возвращается на элемент, который был в фокусе при открытии overlay, если он всё ещё в документе. `HxToast` не выполняет такого восстановления.
- `HxToast` отключает оба поведения (`autoGrabFocus={false} tabTrap={false}`).

## Значения role

| Роль | Поведение |
|------|----------|
| `'alert'` | Модальное окно по центру с фоном |
| `'dialog'` | Модальное окно по центру с фоном |
| `'drawer-left'` | Выезжает слева |
| `'drawer-right'` | Выезжает справа |
| `'drawer-top'` | Выезжает сверху |
| `'drawer-bottom'` | Выезжает снизу |
| `'toast-tl'` | Фиксировано, левый верхний угол |
| `'toast-tr'` | Фиксировано, правый верхний угол |
| `'toast-bl'` | Фиксировано, левый нижний угол |
| `'toast-br'` | Фиксировано, правый нижний угол |

## Компоненты-обёртки

| Компонент | Задаёт role | Дополнительный проп |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | сопоставляется из `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (по умолчанию `'right'` или `drawerPosition` из конфигурации) |

Пропсы `HxDialog` / `HxDrawer` не включают `role`.

## Подкомпоненты

| Компонент | Роль |
|-----------|------|
| `HxOverlayBackdrop` | Фон с анимированным переходом; управляет блокировкой прокрутки body (пропускается для ролей toast) |
| `HxOverlayContent` | Контейнер содержимого; выполняет автофокус и восстановление фокуса |
| `HxOverlayPortal` | Отрисовывает один экземпляр overlay в `document.body` |
| `HxOverlayPortalRoot` | Пункт назначения портала для экземпляра; также управляет удержанием Tab |
| `HxOverlayInternalContextProvider` | Контекст экземпляра: `hide`, `hideComplete`, `onHide` / `offHide` |

Наблюдаемое состояние жизненного цикла записывается в `data-hx-overlay-state` на фоне: `hidden → prepare → active → hide`. Экспорта `HxOverlayInternalProvider` и конечного автомата `entering → entered → exiting → exited` нет.

## Нативные DOM-события

Компоненты фона и содержимого принимают только пропсы атрибутов данных, а не стандартные обработчики событий. Поведение overlay управляется пропсами; `HxToast` дополнительно принимает `onDismissed`.

## Глобальная конфигурация

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Пользовательское содержимое

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
