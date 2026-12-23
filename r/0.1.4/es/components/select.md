# Select

## Uso básico

Select desplegable con filtrado, ordenación y borrado opcionales. Usa `HxPopup` internamente para el posicionamiento.

`HxWithCheckSelect` añade validación (consulta [WithCheck](/components/with-check)).

Las etiquetas largas seleccionadas se truncan con puntos suspensivos (una sola línea).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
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
| `clearable` | `boolean` | — | Mostrar un botón de borrar/X para restablecer el valor; también habilita Delete (y Backspace en Mac) |
| `filter` | `boolean \| undefined` | — | Mostrar la entrada de filtro. Cuando se omite, aparece una vez que el número de opciones alcanza `filterWhenOptionExceed`; `false` lo desactiva |
| `sort` | `boolean` | — | Ordenar las opciones alfabéticamente por etiqueta |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Renderiza la etiqueta del control cerrado a partir de la opción seleccionada (el propio campo `selectedLabel` de una opción sigue teniendo prioridad) |
| `placeholder` | `boolean` | `true` | Si se muestra el texto de placeholder cuando no hay nada seleccionado |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Texto de placeholder o clave i18n |
| `downIcon` | `ReactNode` | — | Icono desplegable personalizado |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Desplazarse / resaltar la selección actual al abrir |
| `filterWhenOptionExceed` | `number` | `8` | Activar automáticamente el filtro cuando el número de opciones es **>=** este valor (la configuración lo limita a al menos 8) |
| `minPopupWidth` | `number` | — | Ancho mínimo del popup (px) |
| `maxPopupHeight` | `number` | `258` | Altura máxima del popup (px); la configuración lo limita a al menos 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup al menos tan ancho como el activador |
| `enterToOpenPopup` | `boolean` | `false` | Enter abre el popup cuando está cerrado |
| `spaceToOpenPopup` | `boolean` | `true` | Espacio abre el popup cuando está cerrado |
| `popupPosition` | `'top' \| 'bottom'` | — | Forzar el popup debajo / encima del activador en lugar de detectarlo automáticamente |
| `popupAlignTo` | `'left' \| 'right'` | — | Forzar la alineación horizontal con el activador; es lógico, por lo que se invierte en RTL |
| `zIndex` | `number` | — | z-index del popup |
| `gapToEdge` | `number` | — | Separación mínima entre el popup y el borde del **viewport** (px) |

## Props del popup (HxSelectPopup)

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Etiqueta mientras se cargan las opciones asíncronas |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Etiqueta cuando ninguna opción coincide |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder de la entrada de filtro |

El filtrado es una coincidencia de subcadena de etiqueta sin distinción de mayúsculas y minúsculas, realizada en el cliente sobre las opciones cargadas; escribir en el filtro no vuelve a consultar el origen de opciones. El texto del filtro sobrevive a un cambio de opciones: cuando llegan nuevas opciones, el texto permanece y se vuelve a aplicar a ellas. Cuando una carga posterior de opciones cae por debajo de `filterWhenOptionExceed`, la entrada de filtro se oculta y su texto se borra, restaurando las opciones ocultas.

## Navegación con teclado

- **Arrow Up / Down** — Con el popup cerrado, abrirlo; con él abierto, mover el resaltado (la manipulación de atributos DOM evita re-renderizados en listas grandes). Se omiten las opciones deshabilitadas
- **Enter** — Seleccionar la opción resaltada; con el popup cerrado, solo lo abre cuando `enterToOpenPopup` está activado
- **Space** — Con el popup cerrado, lo abre cuando `spaceToOpenPopup` está activado; con él abierto, selecciona
- **Escape** — Cerrar el popup
- **Delete** / **Backspace (Mac)** — Borrar el valor cuando `clearable`
- **Tab** — No hay captura de foco: en el activador, Tab mueve el foco a la entrada de filtro; en el filtro, Shift+Tab vuelve al activador y Tab pasa al siguiente nodo tabulable

## Sistema de eventos interno

El select usa `EventEmitter` para la comunicación activador-popup:
- `EvtHxSelect_OptionSelect` — opción clicada/seleccionada
- `EvtHxSelect_HoverPreviousOption` — Flecha arriba
- `EvtHxSelect_HoverNextOption` — Flecha abajo
- `EvtHxSelect_SelectHoverOption` — Enter sobre la opción resaltada
- `EvtHxSelect_ClosePopup` — Escape o clic fuera
- `EvtHxSelect_GetSelect` — el activador solicita el nodo DOM del select
- `EvtHxSelect_GetFilterInput` — el activador solicita el nodo DOM de la entrada de filtro

## Eventos DOM nativos

La entrada activadora y el popup reenvían todos los eventos DOM estándar, pero en la práctica rara vez los necesitas: la selección se gestiona mediante el enlace `$model`/`$field`, y la navegación con teclado se maneja internamente. Usa `onFocus`/`onBlur` si necesitas rastrear el estado de foco.

## Configuración global

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```


## Opciones asíncronas

## Con validación

La validación se ejecuta al cambiar. Elige un país y luego bórralo con el botón ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
