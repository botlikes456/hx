# MRadio

## Uso básico

Grupo de botones de opción de selección única. Renderiza una lista de botones de opción a partir de un origen de opciones.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo |
| `options` | `HxSelectOptions<T>` | — | Origen de opciones ([consulta Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recargar las opciones cuando cambian las rutas indicadas |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Qué hacer con el valor actual cuando cambian las opciones |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Dirección del diseño |
| `lanes` | `number` | — | Número de columnas de la cuadrícula, 1–10 (para el diseño `dir-x`, se ignora cuando la dirección es vertical) |
| `gapX` | size token | — | Separación horizontal entre opciones |
| `gapY` | size token | — | Separación vertical entre opciones |
| `enterToSwitchValue` | `boolean` | `false` | La tecla Enter alterna |
| `spaceToSwitchValue` | `boolean` | `true` | La barra espaciadora alterna |
| `$disabled` | `DisabledPropValue<T>` | — | Deshabilita todo el grupo |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texto del estado de carga |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texto de opciones vacías |

`option.$disabled` deshabilita una opción individual. La igualdad de selección es estricta (`===`). No hay `toModel` / `fromModel`, ni `allowUnchecked` a nivel de grupo: hacer clic en la opción seleccionada nunca la desmarca.

## Navegación con teclado

No hay navegación con flechas a nivel de grupo. Cada opción es su propia parada de tabulación; Enter/Espacio selecciona la opción enfocada.

## Renderizado

Cada opción renderiza un `<span role="radio">` ARIA, no una entrada nativa. Rara vez se necesitan escuchas de eventos individuales: la selección se gestiona mediante el enlace `$model`/`$field`.

## Configuración global

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` se resuelven por opción a partir de los valores predeterminados de radio; configúralos mediante `configHxRadio`, no mediante `configHxMRadio`. Existe una variante `HxWithCheckMRadio` preenvuelta (consulta [WithCheck](/components/with-check)).

## Véase también

- [HxMCheckbox](/components/mcheckbox) — variante de selección múltiple
- [HxRadio](/components/radio) — botón de opción individual


## Diseño vertical

## Con validación

La validación se ejecuta al cambiar. Elige Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
