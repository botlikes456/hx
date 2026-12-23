# Overlay

## Uso básico

Componente de superposición base: sistema modal/drawer/toast basado en portal. El contenido se renderiza en `document.body` mediante una raíz de portal. Normalmente se consume a través de los componentes de nivel superior (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Las superposiciones requieren `HxOverlayProvider` en el árbol; `HxRoot` ya lo incluye. Cada superposición es una **plantilla**: `id` es obligatorio, el componente no renderiza nada hasta que se llama a `useHxOverlay().show(id, $model)`, y el mismo id se puede mostrar repetidamente para producir instancias simultáneas. El posicionamiento y las animaciones de deslizamiento usan propiedades lógicas, por lo que en dirección RTL los drawers y toasts se reflejan al borde opuesto.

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

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `id` | `string` | — | **Obligatorio.** Id de la plantilla usado por `show()` |
| `role` | `HxOverlayRole` | — | Tipo de superposición (ver abajo) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Ancho del contenido |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Altura máxima del contenido |
| `zIndex` | `number` | `1000` | z-index CSS. El valor predeterminado (y el valor establecido mediante `configHxOverlay`) se limita a al menos `10`; una prop `zIndex` por instancia se usa tal cual |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | Cerrar la superposición al hacer clic en el fondo |
| `hideOnEscape` | `boolean` | config (`false`) | Cerrar la superposición al pulsar Escape |
| `autoGrabFocus` | `boolean` | `true` | Al abrir, enfoca `[data-hx-first-element]` (o el primer elemento enfocable); recurre al contenedor de contenido cuando no hay nada enfocable |
| `tabTrap` | `boolean` | `true` | Mantener `Tab` / `Shift+Tab` ciclando dentro de la superposición |

## Mostrar y ocultar mediante programación

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- La devolución de llamada de show se ejecuta **una vez**, después de que la instancia se monta y su portal existe en el DOM, pero antes de que termine la animación de apertura.
- `hide(handle, callback)` se acepta una vez que la superposición está en pantalla. La devolución de llamada recibe `accepted: boolean`: `true` solo para el hide que realmente inicia la salida; un hide emitido durante el fotograma de montaje (por ejemplo, desde dentro de la devolución de llamada de show) se rechaza con una advertencia en consola y `accepted` es `false`. Valida los datos **antes** de llamar a `show()` en lugar de abrir y cerrar inmediatamente.
- Dentro del contenido de la superposición, `useHxOverlayInstance().hide(callback)` sigue la misma regla; desde cualquier contexto hx también es accesible como `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Pasa `AnyUtils.noop` (exportado del paquete) cuando no se necesite el resultado.

## Foco y teclado

Una superposición abierta posee el teclado:

- El contenedor de contenido y el fondo se pueden enfocar mediante programación (`tabindex="-1"`), por lo que hacer clic en un área vacía mantiene el foco dentro de la superposición.
- `Escape` cierra la superposición (cuando `hideOnEscape` está activado) tanto si el foco está en el contenido, en el fondo o en cualquier control interno.
- La **raíz del portal** implementa la captura de `Tab` / `Shift+Tab` (no el contenedor de contenido). Desde el fondo, entran por `[data-hx-first-element]` (o el primer elemento enfocable) hacia adelante, y por el último elemento enfocable hacia atrás.
- Al cerrar, el foco vuelve al elemento que estaba enfocado cuando se abrió la superposición, siempre que siga en el documento. `HxToast` no realiza esta restauración.
- `HxToast` omite ambas (`autoGrabFocus={false} tabTrap={false}`).

## Valores de rol

| Rol | Comportamiento |
|------|----------|
| `'alert'` | Modal centrado con fondo |
| `'dialog'` | Modal centrado con fondo |
| `'drawer-left'` | Se desliza desde la izquierda |
| `'drawer-right'` | Se desliza desde la derecha |
| `'drawer-top'` | Se desliza desde arriba |
| `'drawer-bottom'` | Se desliza desde abajo |
| `'toast-tl'` | Fijo, esquina superior izquierda |
| `'toast-tr'` | Fijo, esquina superior derecha |
| `'toast-bl'` | Fijo, esquina inferior izquierda |
| `'toast-br'` | Fijo, esquina inferior derecha |

## Componentes contenedores

| Componente | Rol escrito | Prop extra |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | asignado desde `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (por defecto `'right'`, o `drawerPosition` de la configuración) |

Las props de `HxDialog` / `HxDrawer` omiten `role`.

## Subcomponentes

| Componente | Rol |
|-----------|------|
| `HxOverlayBackdrop` | Fondo con la transición animada; posee el bloqueo del desplazamiento del cuerpo (omitido para roles toast) |
| `HxOverlayContent` | Contenedor de contenido; realiza el autoenfoque y la restauración del foco |
| `HxOverlayPortal` | Renderiza una instancia de superposición en `document.body` |
| `HxOverlayPortalRoot` | Destino del portal por instancia; también posee la captura de tabulación |
| `HxOverlayInternalContextProvider` | Contexto a nivel de instancia: `hide`, `hideComplete`, `onHide` / `offHide` |

El estado del ciclo de vida observable se escribe en `data-hx-overlay-state` en el fondo: `hidden → prepare → active → hide`. No hay exportación de `HxOverlayInternalProvider` ni una máquina de estados `entering → entered → exiting → exited`.

## Eventos DOM nativos

Los componentes de fondo y contenido solo aceptan props de atributos de datos, no manejadores de eventos estándar. El comportamiento de la superposición se controla mediante props; `HxToast` además acepta `onDismissed`.

## Configuración global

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


## Contenido personalizado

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
