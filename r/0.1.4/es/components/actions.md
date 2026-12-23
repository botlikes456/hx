# Actions

## Uso básico

Menú de acciones desplegable: combina un botón activador con un popup que contiene elementos de acción.

`tailing` solo acepta elementos `HxButton`, planos o anidados en arrays. Un array plano es un grupo; los arrays anidados son grupos separados por un divisor. Cualquier otro elemento se registra en el log y se descarta. `leading` también acepta un `HxLabel` (renderizado como etiqueta del activador) o un grupo de botones (un array de `HxButton`, no un fragmento), en cuyo caso se añade un botón de icono «Más» (puntos suspensivos) para abrir el popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Los botones del popup se fuerzan a `variant="ghost"`; `color` solo se inyecta cuando el elemento no establece uno. Al hacer clic en un elemento se cierra automáticamente el popup.

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo opcional |
| `$visible` | `VisiblePropValue<T>` | `true` | Las mismas tres formas que `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Deshabilita el activador y lo elimina del orden de tabulación |
| `$change` | `ChangePropValue<T>` | — | Escucha(s) invocadas con `(event, model, context)` cuando cambia una ruta supervisada |
| `color` | `HxColor` | `'primary'` | Color del botón activador |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variante del botón activador |
| `leading` | `HxActionsLeading` | — | Contenido del activador (clic para alternar el popup); por defecto es un botón «Más» (puntos suspensivos) cuando se omite |
| `tailing` | `HxActionsTailing` | **obligatorio** | Contenido del menú desplegable del popup |
| `zIndex` | `number` | `2000` | z-index del popup; `configHxActions({zIndex})` anula el valor predeterminado compartido del popup |
| `gapToEdge` | `number` | `5` | Separación mínima entre el popup y el borde del viewport (px), no el activador; comparte los valores predeterminados del popup, `configHxActions({gapToEdge})` los anula |
| `popupPosition` | `'top' \| 'bottom'` | — | Fuerza el popup debajo / encima del activador en lugar de detectarlo automáticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Fuerza la alineación horizontal con el activador; es lógico, por lo que se invierte en RTL |

Además, las props del contenedor `HxFlex` (relleno / margen / borde, `alignItems`, `alignContent`, `justifyContent`, `gapY` y las props de celda flex / grid; `direction` y `wrap` están fijados a `dir-x` / sin salto en el activador).

## Subcomponentes

Los componentes internos `HxActionsLeadingContent` / `HxActionsTailingContent` **no** se exportan desde el barrel del paquete. Sus responsabilidades: leading gestiona mostrar/ocultar, la detección de clic fuera y los eventos de teclado; tailing renderiza el popup y gestiona la interacción hover mediante `data-hx-hover`.

La navegación con teclado es circular y omite los elementos deshabilitados. El popup tiene al menos el mismo ancho que el activador (`sameWidthAtMinimum`).

## Navegación con teclado

- **Escape** — Cerrar el popup
- **Enter / Space** — Con el popup abierto, seleccionar el elemento actualmente resaltado
- **Arrow Up / Down** — Con el popup cerrado, abrirlo; con él abierto, mover el resaltado al elemento anterior / siguiente

## Eventos DOM nativos

Todos los eventos del botón activador y del contenido del popup se reenvían. En la práctica, la interacción se realiza mediante los eventos propios del contenido `leading`/`tailing` (`onClick` en los elementos del menú), y la navegación con teclado se gestiona internamente.

## Configuración global

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```


## Acciones agrupadas

`leading` acepta un grupo de botones; se añade un activador «Más» (puntos suspensivos) para abrir el popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
