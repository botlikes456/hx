# Toast

## Uso básico

Notificación no bloqueante con cierre automático opcional. Construida sobre `HxOverlay` con posicionamiento de rol toast.

Un toast es una **plantilla**: asígnale un `id`, renderízalo una vez y luego ábrelo con `useHxOverlay().show(id, $model)`.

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

## Variantes predefinidas

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatorio.** Id de la plantilla usado por `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Tipo de toast o icono personalizado |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Esquina de la pantalla en la que aparece el toast |
| `message` | `ReactNode` | — | Contenido del mensaje del toast |
| `dismissDelay` | `boolean \| number` | — | `true` = valor predeterminado global (5000 ms); `number` = ese retraso, con un mínimo de 2000 ms; `false` u omitido = sin cierre automático |
| `leadingFooter` | `ReactNode` | — | Contenido del pie a la izquierda |
| `tailingFooter` | `ReactNode` | — | Contenido del pie a la derecha |
| `onDismissed` | `($model, context) => void` | — | Se dispara cuando se descarta el toast — por el botón Dismiss o por el retraso de descarte (sin objeto de evento, por lo que no hay parámetro `ev`). Se conecta a través de la comprobación de aceptación de ocultación, por lo que se dispara como máximo una vez por instancia de toast |

`HxToastProps` omite `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` y `children`. El ancho está fijado a `"md"`, y el clic en el fondo / Escape nunca cierran un toast.

## Comportamientos predefinidos

| Componente | Cierre automático | Botón predeterminado |
|-----------|-------------|----------------|
| `HxInfoToast` | Sí (5000 ms) | Dismiss |
| `HxSuccessToast` | Sí (5000 ms) | Dismiss |
| `HxWarnToast` | Sí (5000 ms) | Dismiss |
| `HxErrorToast` | No | Dismiss |

Las variantes predefinidas omiten `type`, `leadingFooter` y `tailingFooter`: su botón Dismiss no se puede sobrescribir.


## Retraso de descarte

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
