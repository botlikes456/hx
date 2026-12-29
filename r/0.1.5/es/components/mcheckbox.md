# MCheckbox

## Uso básico

Grupo de casillas de verificación de selección múltiple. Renderiza una lista de casillas a partir de un origen de opciones.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del campo del modelo (contiene un array de valores seleccionados) |
| `options` | `HxSelectOptions<T>` | — | Origen de opciones: array estático o una función que devuelve un array / promesa ([consulta Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recargar las opciones cuando cambian las rutas indicadas |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Qué hacer con el valor actual cuando cambian las opciones |
| `toModel` | `(value, context) => any` | — | Convertir el array de visualización marcado al valor del modelo |
| `fromModel` | `(value, context) => Array<any>` | — | Convertir el valor del modelo al array de visualización marcado |
| `maxChecked` | `number` | — | Máximo de selecciones simultáneas. Al alcanzar el límite, las opciones no marcadas se deshabilitan; las marcadas permanecen habilitadas |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Dirección del diseño |
| `lanes` | `number` | — | Número de columnas de la cuadrícula, 1–10 (para el diseño `dir-x`, se ignora cuando la dirección es vertical) |
| `gapX` | size token | — | Separación horizontal entre opciones |
| `gapY` | size token | — | Separación vertical entre opciones |
| `enterToSwitchValue` | `boolean` | `false` | La tecla Enter alterna el valor |
| `spaceToSwitchValue` | `boolean` | `true` | La barra espaciadora alterna el valor |
| `$disabled` | `DisabledPropValue<T>` | — | Deshabilita todo el grupo |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texto del estado de carga |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texto de opciones vacías |

`option.$disabled` deshabilita una opción individual. Una selección vacía se escribe como `(void 0)`, y la igualdad de selección usa `==` flexible.

## Navegación con teclado

No hay navegación con flechas a nivel de grupo. Cada opción es su propia parada de tabulación; Enter/Espacio alterna la opción enfocada.

## Renderizado

Cada opción renderiza un `<span role="checkbox">` ARIA, no una entrada nativa. Rara vez se necesitan escuchas de eventos individuales: la selección se gestiona mediante el enlace `$model`/`$field`.

## Configuración global

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` se resuelven por opción a partir de los valores predeterminados de checkbox; configúralos mediante `configHxCheckbox`, no mediante `configHxMCheckbox`. Existe una variante `HxWithCheckMCheckbox` preenvuelta (consulta [WithCheck](/components/with-check)).

## Véase también

- [HxMRadio](/components/mradio) — variante de botones de opción de selección única
- [HxSelectOptions](/components/common#select-options) — referencia del tipo de opciones


## Carriles horizontales

## Con validación

La validación se ejecuta al cambiar. Desmarca todas las opciones.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
