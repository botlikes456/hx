# Alert

## Базовое использование

Модальный диалог предупреждения с иконкой, сообщением и нижней панелью, зависящими от типа. Построен на `HxOverlay`.

Alert — это **шаблон**: задайте ему `id`, отрисуйте один раз, затем откройте через `useHxOverlay().show(id, $model)`. Ничего не отрисовывается, пока не вызван `show`.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` выбирает иконку и цвет; обычный `HxAlert` отрисовывает **без кнопок**, если не передать `leadingFooter` / `tailingFooter`.

## Alert с вопросом

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Готовые варианты

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Все колбэки получают `(event, $model, context)`, и после выполнения колбэка alert закрывается сам. `yes` обязателен; `no` необязателен.

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `id` | `string` | — | **Обязательно.** Идентификатор шаблона, используемый `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Тип alert или пользовательский элемент иконки |
| `message` | `ReactNode` | — | Текст сообщения alert |
| `leadingFooter` | `ReactNode` | — | Содержимое нижней панели слева |
| `tailingFooter` | `ReactNode` | — | Содержимое нижней панели справа |

Готовые варианты добавляют:

| Вариант | Проп | Тип |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (обязательно), `no` | `(ev, $model, context) => void` |

`HxAlertProps` исключает `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` и `children` из пропсов overlay. `width` принимается типом, но всегда принудительно равен `"sm"`. Клик по подложке и Escape не закрывают alert.

## Соответствия типов

| `kind` | Иконка | Цвет | Кнопки |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (синий) | нет на обычном `HxAlert`; OK на `HxInfoAlert` |
| `'success'` | `Success` | `success` (зелёный) | OK на `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (оранжевый) | OK на `HxWarnAlert` |
| `'error'` | `Error` | `danger` (красный) | OK на `HxErrorAlert` |
| `'question'` | `Question` | `info` (синий) | Да / Нет на `HxQuestionAlert` |

## Подтверждение

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
