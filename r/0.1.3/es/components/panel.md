# Panel

## Uso básico

Panel plegable con título en el encabezado y área de contenido en el cuerpo.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `title` | `ReactNode` | — | Contenido del título del encabezado |
| `border` | `boolean` | `true` | Mostrar borde del panel |
| `borderRadius` | `HxBorderRadius` | `'md'` | Radio de borde |
| `collapsible` | `boolean` | `false` | Activar la alternancia contraer/expandir |
| `defaultCollapsed` | `boolean` | `false` | Iniciar contraído |
| `restoreScroll` | `boolean` | `true` | Restablece el desplazamiento del cuerpo al inicio cuando el panel se contrae, para que al volver a expandir se empiece en la posición de desplazamiento inicial |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Columnas de la cuadrícula CSS para el contenido del cuerpo |
| `$domHeader` | HTML attributes | — | Atributos adicionales en el elemento de encabezado |
| `$domBody` | HTML attributes | — | Atributos adicionales en el elemento del cuerpo |

Props de diseño del encabezado: `headerJustifyContent` (`'space-between'` por defecto), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Props de diseño del cuerpo: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (todos `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Todo el contenido del cuerpo se coloca en una cuadrícula CSS de `bodyColumns` columnas.

`$visible` y `$change` se heredan de `HxStdProps`.

## Subcomponentes

Estos componentes internos **no** se exportan desde el barrel del paquete.

- **`HxPanelHeader`** — Fila de encabezado: título más un botón dedicado de contraer ghost (`data-hx-panel-collapse-button`). El encabezado/título en sí no es clicable y no se escribe `aria-expanded`.
- **`HxPanelBody`** — Área de contenido del cuerpo. Permanece montada cuando está contraída; el CSS `data-hx-panel-collapsed` de la raíz la oculta.
- **`HxPanelProvider`** — Contexto basado en eventos: `checkCollapsed`, `collapse`, `expand`, cada uno con escuchas `on…` / `off…`.

## Teclado (modo plegable)

- **Enter / Space** en el **botón** de contraer — Alterna contraer/expandir. El título no es un botón y no responde a las teclas.

## Eventos DOM nativos

El botón de contraer reenvía los eventos de botón; el cuerpo reenvía los eventos de `<div>`. Por lo demás, contraer/expandir se activa mediante el botón dedicado.

## Configuración global

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```


## Panel plegable

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
