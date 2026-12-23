# Popup

## Uso básico

Superposición popup anclada posicionada en relación con un elemento activador. El punto de entrada público es `HxPopupProvider`: recibe el activador mediante la prop `trigger` y el cuerpo del popup como `children`. `HxPopup` en sí no se exporta desde el barrel del paquete, así que no lo renderices directamente.

Detecta automáticamente los límites del viewport: prefiere debajo y recurre a arriba. Pasa `position` / `alignTo` para forzar la colocación. En RTL, la alineación inline se refleja.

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

## Props (HxPopupProvider)

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Obligatorio.** Elemento activador |
| `children` | `ReactNode` | — | **Obligatorio.** Contenido del popup |
| `sameWidthAtMinimum` | `boolean` | — | **Obligatorio.** El ancho mínimo del popup sigue el ancho del activador; cuando es `false`, se ignora la opción de renderizado `minWidth` |
| `zIndex` | `number` | `2000` | z-index CSS, limitado a al menos `20` |
| `gapToEdge` | `number` | `5` | Separación mínima entre el popup y el borde del **viewport** (px), limitada a al menos `2` |
| `steady` | `ReactNode` | — | Hijos en estado estable que persisten incluso cuando el popup está cerrado (p. ej., cargadores de datos) |

Los atributos de datos (distintos de `data-hx-popup` / `data-hx-popup-state`) pasan directamente a la raíz del popup.

## Opciones de renderizado (HxPopupRenderOptions)

Se pasan a `show()` / `relayout()`. Extiende `HxRectRange`.

| Opción | Tipo | Valor predeterminado | Descripción |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | Forzar el popup encima / debajo del activador |
| `alignTo` | `'left' \| 'right'` | auto | Forzar la alineación horizontal contra el activador. Lógico: `left` significa inicio en línea, por lo que se refleja en RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Restricciones de tamaño. `minWidth` solo se aplica cuando `sameWidthAtMinimum` del proveedor es `true` |

## Renderizado diferido del portal

El portal del popup solo se renderiza en el DOM cuando el popup se muestra. Cuando está oculto, no existen nodos DOM del portal. Usa `steady` para los componentes que deben permanecer montados independientemente de la visibilidad (p. ej., `HxSelectOptionsHolder`).

## Máquina de estados del ciclo de vida

```
hidden → prepare → prepared → active → hide → hidden
```

El paso `hide → hidden` lo impulsa la transición de cierre. Un respaldo basado en tiempo siempre completa el paso, por lo que un popup cuya transición nunca se dispara nunca se queda atascado en `hide`.

## Hook

`useHxPopup()` — accesible dentro del contenido del popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` cierra el popup; `relayout(triggerEl, options)` recalcula su posición; `show(triggerEl, options)` requiere el elemento activador. `isVisible(callback)` responde de forma síncrona desde el estado del ciclo de vida del portal.

## El comportamiento del activador vive en `usePopupVisibleRef`

El popup **no** instala por sí mismo la detección de clic fuera/enfoque ni el relayout por desplazamiento/redimensionamiento de ancestros. Un activador personalizado debe usar `usePopupVisibleRef` para eso; de lo contrario, el popup permanece abierto.

Los popups anidados cuentan como interiores: un `HxPopupProvider` renderizado en el contenido de este popup registra su elemento de popup con el ancestro más cercano, por lo que hacer clic en una opción de un `HxSelect` (o cualquier otro control con popup) dentro del contenido no cierra el popup exterior. Los popups hermanos permanecen independientes y se siguen cerrando entre sí.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Consulta [Hooks](/components/hooks#usepopupvisibleref).

## Eventos DOM nativos

`HxPopup` solo acepta props de atributos de datos (además de las props de tamaño indicadas arriba), no manejadores de eventos DOM estándar. Adjunta manejadores al activador o a elementos dentro del contenido del popup.

## Configuración global

| Ajuste | Tipo | Valor predeterminado | Descripción |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index base de las capas del popup, mínimo `20` |
| `gapToEdge` | `number` | `5` | Separación mínima entre el popup y el borde del viewport (px), mínimo `2` |
| `showAnimationTime` | `number` | `200` | Espera de respaldo en ms al mostrar. Se usa solo cuando no se declara ninguna transición o animación |
| `closeAnimationTime` | `number` | `50` | Espera de respaldo en ms al cerrar |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```


## Activador personalizado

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
