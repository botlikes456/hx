# Toast

## Базовое использование

Неблокирующее уведомление с необязательным автоматическим скрытием. Построено на `HxOverlay` с позиционированием в роли toast.

Toast — это **шаблон**: задайте ему `id`, отрисуйте один раз, затем откройте через `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Готовые варианты

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `id` | `string` | — | **Обязательно.** Идентификатор шаблона, используемый `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Тип toast или пользовательская иконка |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Угол экрана, в котором появляется toast |
| `message` | `ReactNode` | — | Содержимое сообщения toast |
| `dismissDelay` | `boolean \| number` | — | `true` = глобальное значение по умолчанию (5000 мс); `number` = эта задержка, не менее 2000 мс; `false` или не задано = без автоматического скрытия |
| `leadingFooter` | `ReactNode` | — | Содержимое нижней панели слева |
| `tailingFooter` | `ReactNode` | — | Содержимое нижней панели справа |
| `onDismissed` | `($model, context) => void` | — | Вызывается при скрытии toast — кнопкой Dismiss или по задержке скрытия (без объекта события, поэтому нет параметра `ev`). Подключён через проверку допустимости скрытия, поэтому вызывается не более одного раза за экземпляр toast |

`HxToastProps` исключает `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` и `children`. Ширина фиксирована как `"md"`, а клик по подложке и Escape никогда не закрывают toast.

## Поведение готовых вариантов

| Компонент | Автоматическое скрытие | Кнопка по умолчанию |
|-----------|-------------|----------------|
| `HxInfoToast` | Да (5000 мс) | Скрыть |
| `HxSuccessToast` | Да (5000 мс) | Скрыть |
| `HxWarnToast` | Да (5000 мс) | Скрыть |
| `HxErrorToast` | Нет | Скрыть |

Готовые варианты не принимают `type`, `leadingFooter` и `tailingFooter`: их кнопку Dismiss нельзя переопределить.

## Задержка скрытия

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
