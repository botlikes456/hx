# Badge

## Uso básico

Etiqueta o píldora pequeña para indicar estado. Renderiza `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenido de la insignia |
| `color` | `HxColor` | `'primary'` | Color del texto y del fondo |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Estilo visual |
| `size` | `'sm' \| 'std'` | `'sm'` | Variante de tamaño |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Radio de las esquinas. `'round'` = píldora totalmente redondeada |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Relleno horizontal |
| `valueUseI18N` | `boolean` | `false` | Aplica i18n al valor leído de `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo para el texto reactivo |

Además, todas las props de `HxLabel` excepto `opaque` y `borderRadius`. `variant="solid"` (el valor predeterminado) renderiza la etiqueta subyacente como opaca, de modo que el color rellena la insignia; `outline` y `dashed` no lo hacen.

## Eventos DOM nativos

Todos los eventos estándar de `<span>` se reenvían: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. En la práctica, Badge suele ser un elemento solo de visualización.

## Configuración global

Establece los valores predeterminados para todos los `HxBadge`. Los valores predeterminados se leen en tiempo de renderizado, por lo que la configuración se aplica globalmente e inmediatamente; una prop pasada a una insignia siempre prevalece.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```


## Variantes de estado

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
