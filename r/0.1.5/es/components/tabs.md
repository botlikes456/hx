# Tabs

## Uso básico

Contenido con pestañas, navegación en el encabezado y cambio de cuerpo. Cada pestaña se define como un objeto en el array `content`.

El indicador de pestaña activa y el desplazamiento del encabezado usan desplazamientos lógicos. En dirección RTL, las pestañas se disponen de derecha a izquierda, el indicador se posiciona desde el borde de inicio en línea (derecha), y el desplegable de pestañas «más» por desbordamiento se adhiere al borde de fin en línea (izquierda).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo, pasado a todos los cuerpos de pestaña |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta anidada del campo del modelo |
| `content` | `HxTab[]` | **obligatorio** | Array de definiciones de pestaña |
| `border` | `boolean` | `false` | Mostrar un borde alrededor de la franja de encabezado y el área de contenido; cuando está activado, se oculta el indicador activo deslizante |
| `borderRadius` | `HxTabsBorderRadius` | — | Radio de borde |
| `contentPaddingX` | `HxTabsPaddingX` | — | Relleno horizontal del cuerpo. El valor de respaldo de 12px solo se aplica cuando ni `padding-x` ni `padding-y` están establecidos |
| `contentPaddingT` | `HxTabsPaddingT` | — | Relleno superior del cuerpo |
| `contentPaddingB` | `HxTabsPaddingB` | — | Relleno inferior del cuerpo |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Visualización CSS para el contenido del cuerpo de la pestaña |
| `restoreScroll` | `boolean` | `true` | Restaurar la posición de desplazamiento al volver a una pestaña vista anteriormente |

## Definición de HxTab

Cada elemento en `content`:

| Prop | Tipo | Obligatorio | Descripción |
|------|------|----------|-------------|
| `mark` | `string` | no | Identificador único usado para la navegación programática y como valor de `data-hx-tab-mark` |
| `header` | `ReactNode` | no | Contenido renderizado en el encabezado de la pestaña |
| `body` | `ReactNode` | no | Contenido renderizado cuando esta pestaña está activa |
| `defaultActive` | `boolean` | no | Pestaña activa inicialmente; de lo contrario, la primera pestaña está activa |
| `$visible` | `VisiblePropValue<T>` | no | Booleano, función evaluada al montar / al volver a renderizar el padre, o monitor `{on, handle}`. Las pestañas ocultas se siguen renderizando con `data-hx-visible="no"`; sus cuerpos permanecen montados (los cuerpos inactivos tienen `display: none`), por lo que se conserva el estado de la pestaña. Las pestañas ocultas nunca entran en el desplegable «más» de desbordamiento y no se pueden activar, ni siquiera mediante `active()`. Cuando la pestaña activa pasa a oculta, la activación avanza automáticamente a la pestaña disponible más cercana |
| `$disabled` | `DisabledPropValue<T>` | no | Booleano, función evaluada al montar / al volver a renderizar el padre, o monitor `{on, handle}` — no se puede seleccionar; una pestaña activa que pasa a deshabilitada avanza automáticamente de la misma forma |

## Subcomponentes

Los componentes internos `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **no** se exportan desde el barrel del paquete.

- **`HxTabsHeader`** — Fila de encabezados de pestaña, incluido el indicador activo deslizante y el selector de «más» por desbordamiento
- **`HxTabsBody`** — Contenedor de todos los cuerpos de pestaña
- **`HxTabHeader`** — Encabezado de pestaña individual (clic o teclado para cambiar)
- **`HxTabBody`** — Cuerpo de pestaña individual; los cuerpos inactivos permanecen montados y se ocultan con `display: none`

## Navegación con teclado

- **Enter / Space** — Activar el encabezado de pestaña enfocado
- **Tab** — Mover el foco a la fila de encabezado / contenido de la pestaña activa usando el orden normal del navegador

No hay navegación con flecha izquierda / derecha a nivel de grupo. Cada encabezado es su propia parada de tabulación.

## Hooks

- `useHxTabs()` — contexto contenedor basado en eventos: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, cada uno con escuchas `on…` / `off…`
- `useHxTabHeader()` — contexto de encabezado de pestaña basado en eventos: `checkActive`, `active`, solo registro de escuchas
- `useHxTabBody()` — contexto de cuerpo de pestaña basado en eventos: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — permite que un componente dentro de una pestaña active una pestaña por sí mismo

Estos hooks se exportan desde el barrel del paquete. Desde fuera de un subárbol de pestañas, accede a ellos mediante la jerarquía: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (consulta [Hooks](/components/hooks#usehxhierarchy)).

## Eventos DOM nativos

Todos los eventos se reenvían. En la práctica, el cambio de pestaña se maneja internamente mediante clics en el encabezado y navegación con teclado. `onClick` en los encabezados de pestaña está disponible pero normalmente es innecesario: reacciona mediante los enlaces `$model` o el contexto compartido.

## Configuración global

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```


## Pestaña deshabilitada

## Sin bordes

`border` está desactivado por defecto: se muestra el indicador activo deslizante y no se dibuja ningún marco alrededor del encabezado ni del cuerpo.

## Pestañas adicionales por desbordamiento

Cuando el encabezado se queda sin espacio, las pestañas restantes se contraen en un desplegable «más» fijado en el extremo en línea (el borde izquierdo en RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
