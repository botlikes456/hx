# MSelect

## Uso básico

Select desplegable de selección múltiple basado en el [Select](/components/select) individual — mismo popup, filtro y comportamiento de teclado, con semántica de selección múltiple: el valor del modelo es un array de valores de opción seleccionados, las selecciones se alternan en el popup, y las opciones seleccionadas se renderizan como insignias extraíbles en la entrada.

`HxWithCheckMSelect` añade validación (consulta [WithCheck](/components/with-check)).

El valor del modelo puede tener cualquier forma mediante los conversores `toModel`/`fromModel`; sin ellos, el campo contiene el array de selección simple. Una selección vacía escribe `(void 0)` en el modelo.

En modo compacto, las opciones seleccionadas se renderizan en una sola línea; las opciones que se desbordan se contraen en una insignia `+N`. En el modo predeterminado (no compacto), cada opción seleccionada se renderiza como una insignia con un botón de eliminar.

Delete (o Backspace en Mac) en la **entrada de select** borra **todas** las selecciones mediante `clearValue()` — esta ruta requiere `clearable`. En una **insignia** individual elimina esa única selección — el botón de eliminar de la insignia y Delete / Backspace a nivel de insignia requieren solo que el componente no esté `$disabled`, independientemente de `clearable`. Las opciones seleccionadas se marcan con un icono de check en el popup, y en modo compacto también se ordenan arriba (la ordenación de opciones, cuando está activada, se sigue aplicando dentro de cada grupo).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

Igual que las [props de Select](/components/select#props), más:

`clearable` toma `true` por defecto para `HxMSelect` (el select individual no tiene valor predeterminado); configúralo globalmente con `configHxMSelect({ clearable: false })`.

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Convertir el array de visualización seleccionado al valor del modelo |
| `fromModel` | `(value, context) => Array<any>` | — | Convertir el valor del modelo al array de visualización seleccionado |
| `compact` | `boolean` | `false` | Renderizado en una sola línea con el desbordamiento contraído en una insignia `+N`; las opciones seleccionadas se ordenan arriba en el popup |

También se admiten (con los mismos significados que en `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (`'clear'` por defecto), `enterToOpenPopup` (`false` por defecto), `spaceToOpenPopup` (`true` por defecto), `sameWidthAtMinimum` (`true` por defecto).

No hay prop `maxChecked` en `HxMSelect`; solo `HxMCheckbox` limita el número de selecciones. El popup permanece abierto mientras se alternan opciones, y las opciones se comparan con `==` flexible.

## Props del popup (HxMSelectPopup)

Igual que las [props del popup de Select](/components/select#popup-props-hxselectpopup), con los mismos valores predeterminados de claves i18n que el select individual.

## Navegación con teclado

Igual que la [navegación con teclado de Select](/components/select#keyboard-navigation), con dos diferencias: Delete / Backspace en la entrada borra **todas** las selecciones (un Delete / Backspace a nivel de insignia elimina solo esa insignia), y Tab en el activador enfoca la entrada de filtro solo en modo compacto o cuando no hay nada seleccionado; con insignias renderizadas, las insignias participan en el orden de tabulación predeterminado.

## Sistema de eventos interno

Refleja el `EventEmitter` del select bajo nombres `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — opción clicada/alternada (la entrada actualiza el modelo)
- `EvtHxMSelect_OptionDeselect` — opción eliminada mediante el botón de eliminar de la insignia (el popup borra su marca activa)
- `EvtHxMSelect_OptionDeselectAll` — todas las selecciones borradas (el popup borra todas las marcas activas)
- `EvtHxMSelect_HoverPreviousOption` — Flecha arriba
- `EvtHxMSelect_HoverNextOption` — Flecha abajo
- `EvtHxMSelect_SelectHoverOption` — Enter sobre la resaltada
- `EvtHxMSelect_ClosePopup` — Escape o clic fuera
- `EvtHxMSelect_GetSelect` — el activador solicita el nodo DOM del select
- `EvtHxMSelect_GetFilterInput` — el activador solicita el nodo DOM de la entrada de filtro

## Configuración global

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

También disponible mediante la API de ajustes encadenada: `HxSettings.mSelect({...})`.


## Opciones asíncronas

## Con validación

La validación se ejecuta al cambiar. Borra la selección con el botón ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
