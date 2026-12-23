# Alert

## Uso básico

Diálogo de alerta modal con un icono específico del tipo, mensaje y pie. Construido sobre `HxOverlay`.

Una alerta es una **plantilla**: asígnale un `id`, renderízala una vez y luego ábrela con `useHxOverlay().show(id, $model)`. No se renderiza nada hasta que se llama a `show`.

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

`kind` selecciona el icono y el color; un `HxAlert` simple no renderiza **ningún botón** a menos que pases `leadingFooter` / `tailingFooter`.

## Alerta de pregunta

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Variantes predefinidas

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Todas las devoluciones de llamada reciben `(event, $model, context)` y la alerta se cierra sola después de ejecutarse la devolución de llamada. `yes` es obligatorio; `no` es opcional.

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatorio.** Id de la plantilla usado por `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo de alerta o elemento de icono personalizado |
| `message` | `ReactNode` | — | Mensaje del cuerpo de la alerta |
| `leadingFooter` | `ReactNode` | — | Contenido del pie a la izquierda |
| `tailingFooter` | `ReactNode` | — | Contenido del pie a la derecha |

Las variantes predefinidas añaden:

| Variante | Prop | Tipo |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (obligatorio), `no` | `(ev, $model, context) => void` |

`HxAlertProps` omite `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` y `children` de las props de overlay. `width` se acepta por el tipo, pero siempre se fuerza a `"sm"`. El clic en el fondo y Escape no cierran una alerta.

## Asignación de tipos

| `kind` | Icono | Color | Botones |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (azul) | ninguno en `HxAlert` simple; OK en `HxInfoAlert` |
| `'success'` | `Success` | `success` (verde) | OK en `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (naranja) | OK en `HxWarnAlert` |
| `'error'` | `Error` | `danger` (rojo) | OK en `HxErrorAlert` |
| `'question'` | `Question` | `info` (azul) | Sí / No en `HxQuestionAlert` |


## Confirmación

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
