# ButtonBar

## Uso básico

Barra horizontal que agrupa botones en secciones inicial (izquierda) y final (derecha). Extiende `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Botones a la izquierda |
| `tailing` | `ReactNode` | — | Botones a la derecha |
| `gapX` | size token | `'xs'` | Separación horizontal entre botones |
| `gapY` | size token | `'xs'` | Separación vertical entre botones |
| `paddingX` | size token | `'lg'` | Relleno horizontal |
| `paddingT` | size token | `'md'` | Relleno superior |
| `paddingB` | size token | `'md'` | Relleno inferior |

Hereda todas las props de `HxFlex` excepto `justifyContent` y `children`.

## Lógica de justificación

| Estado | `justify-content` |
|-------|-------------------|
| Están presentes `leading` y `tailing` | `space-between` |
| Solo `leading` | `start` |
| Solo `tailing` | `end` |

El valor se escribe como `data-hx-justify-content` (`start` / `end`, no `flex-start` / `flex-end`).

## HxCompactButtonBar

Igual que `HxButtonBar`, pero con `paddingX`, `paddingT` y `paddingB` establecidos en `'none'`; `gapX` / `gapY` siguen siendo `'xs'`.

## Eventos DOM nativos

Igual que `HxFlex`: todos los eventos de `<div>` se reenvían, rara vez necesarios para un contenedor de maquetación.

## Configuración global

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```


## Botones agrupados

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
