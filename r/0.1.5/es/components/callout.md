# Callout

## Uso básico

Mensaje de alerta en línea con icono y texto.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'` o un elemento de icono personalizado |
| `message` | `ReactNode` | — | Contenido del mensaje |

`HxCalloutProps` extiende `HxFlexProps` (excepto `direction`, `wrap` y `children`), por lo que se aceptan `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, las props de celda flex/grid y el paso directo de atributos de datos. `configHxCallout` proporciona valores predeterminados para `border`, `borderRadius` y el relleno.

## Asignación de tipos

| `kind` | Icono | Color |
|--------|------|-------|
| `'info'` | `Info` | azul |
| `'success'` | `Success` | verde |
| `'question'` | `Question` | primary (azul) |
| `'warn'` | `Exclamation` | amarillo |
| `'error'` | `Error` | rojo |

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían. Callout es un elemento solo de visualización: en la práctica rara vez necesita escuchas de eventos.

## Configuración global

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```


## Tipo de pregunta

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
