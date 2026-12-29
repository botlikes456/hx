# OptionsLabel

## Uso básico

Componente de visualización que resuelve un valor enlazado (único o array) en etiquetas de opción. Usa el mismo flujo de opciones que `HxSelect` (array estático u opciones en función síncrona/asíncrona). Renderiza `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Una opción coincidente renderiza `option.selectedLabel ?? option.label`. La coincidencia de valores es flexible (`==`), por lo que un valor de modelo numérico coincide con un valor de opción numérico. El valor coincidente también se refleja en el atributo `data-hx-options-label-value`.

## Estados (`data-hx-options-label-state`)

| Estado | Condición | Contenido |
|-------|-----------|---------|
| `loading` | opciones aún no resueltas | `optionsOnLoadKey` |
| `no-options` | las opciones se resolvieron en un array vacío | `noOptionsKey` |
| `no-value` | el valor enlazado es null/undefined | vacío |
| `option-found` | valor único coincidente, o todos los valores del array coincidentes | etiqueta(s) coincidente(s), array unido con `,` |
| `some-option-not-found` | array con coincidencias parciales | solo las etiquetas coincidentes, valores faltantes omitidos |
| `option-not-found` | valor único sin coincidencia, o array sin ninguna coincidencia | `optionNotFoundKey` (único) / vacío (array) |

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modelo reactivo (obligatorio) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Ruta del valor que se mostrará |
| `options` | `HxSelectOptions<T>` | — | Origen de opciones: array estático, función síncrona o asíncrona |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Rutas del modelo que desencadenan una recarga de las opciones |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Ajuste del valor cuando las opciones se recargan mediante `optionsDependsOn`; con `'clear'`, una recarga establece el valor en `null` siempre que no sea null (no solo cuando desaparece de las nuevas opciones) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Texto del estado de carga |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Texto del estado de opciones vacías |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Texto del estado no encontrado |

## Configuración global

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```


## Valores de array

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
