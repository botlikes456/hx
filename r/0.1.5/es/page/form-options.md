# Opciones y selectores

Esta página cubre los controles basados en opciones, los selectores de fecha/hora y upload. Como las entradas de formulario, se enlazan a un modelo reactivo mediante `$field` (con `$model` heredable), admiten los campos with-check y with-label indicados abajo, y aceptan los grupos DOM y `$tooltip` donde su componente lo permita.

## Orígenes de opciones compartidos

`mCheckbox`, `mRadio`, `select`, `mSelect` y `optionsLabel` comparten un modelo de opciones.

Una opción es `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` y `selectedLabel` aceptan contenido de página (cadenas, nodos de página, nodos React).

`options` es obligatorio y acepta:

- un array estático de opciones; o
- una función proveedora síncrona/asíncrona `(model, context) => options | Promise<options>`.

El proveedor recibe el modelo y el contexto HX, por lo que puede leer el modelo enlazado. Usa `optionsDependsOn` (una ruta o array de rutas) para recargar opciones dinámicas cuando cambian las rutas del modelo. `onOptionsChange` controla qué ocurre cuando cambian las opciones: `'none'`, `'clear'` (predeterminado) o una función de mapeo `(options) => option | undefined`.

Los campos de texto de carga/vacío aceptan contenido de página y toman por defecto las claves i18n de HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) y `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Constructor: `mCheckbox(options)`. `options` y `$field` son obligatorios.

Grupo de casillas de verificación de múltiples opciones. El valor del modelo enlazado es un array de valores seleccionados.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `options` | origen de opciones | obligatorio | Array estático o función proveedora. |
| `$field` | string | obligatorio | Ruta del modelo enlazada al array seleccionado. |
| `optionsDependsOn` | string \| string[] | — | Rutas que recargan las opciones dinámicas. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Comportamiento cuando cambian las opciones. |
| `toModel` / `fromModel` | función | — | Transformar entre el array de valores del control y el valor del modelo almacenado. |
| `maxChecked` | `number` | — | Número máximo de opciones que se pueden marcar. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Dirección del diseño del grupo. |
| `lanes` | `number` | — | Número de carriles en el diseño. |
| `gapX`, `gapY` | `HxGap` | — | Separaciones entre opciones. |
| `enterToSwitchValue` | `boolean` | — | Si Enter alterna una opción. |
| `spaceToSwitchValue` | `boolean` | — | Si Espacio alterna una opción. |
| `optionsOnLoadKey`, `noOptionsKey` | contenido de página | valores i18n predeterminados | Texto de carga/vacío. |
| `$check` fields | campos with-check | — | Contenedor y mensaje de validación. |
| `$label` fields | campos with-label | — | Fila de etiqueta. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Consulta [MCheckbox](/components/mcheckbox).

## `mRadio`

Constructor: `mRadio(options)`. `options` y `$field` son obligatorios.

Grupo de botones de opción de múltiples opciones. El valor del modelo enlazado es el valor de la opción seleccionada.

Acepta los mismos campos de origen de opciones que `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` predeterminado `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, campos `$check` y campos `$label`). `mRadio` no acepta `toModel`/`fromModel` ni `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Consulta [MRadio](/components/mradio).

## `select`

Constructor: `select(options)`. `options` y `$field` son obligatorios.

Select desplegable de selección única con opciones estáticas, síncronas o asíncronas, filtrado, ordenación, posicionamiento de popup, soporte de teclado y envolturas opcionales de validación/etiqueta.

Opciones comunes: `options`, `optionsDependsOn`, `onOptionsChange` (`'clear'` predeterminado), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (`true` predeterminado), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (`true` predeterminado), `filterWhenOptionExceed` (`8` predeterminado), `minPopupWidth`, `maxPopupHeight` (`258` predeterminado), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (`true` predeterminado), `enterToOpenPopup` (`false` predeterminado), `spaceToOpenPopup` (`true` predeterminado), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), campos `$check` y campos `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Consulta [Select](/components/select).

## `mSelect`

Constructor: `mSelect(options)`. `options` y `$field` son obligatorios.

Select desplegable de selección múltiple. El valor del modelo es un array (o se transforma con `toModel`/`fromModel`). Comparte las opciones de `select` y añade:

- `compact` — visualización compacta de los valores seleccionados.
- `toModel` / `fromModel` — transformar entre el array de valores y el valor del modelo almacenado.
- `selectedLabel` — renderizador personalizado de la etiqueta seleccionada.
- `clearable` toma `true` por defecto (mientras que `select` toma `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Consulta [MSelect](/components/mselect).

## Selectores de fecha y hora

Constructores: `datetime(options)`, `date(options)`, `time(options)`. `$field` es obligatorio; `$model` se puede heredar.

Los tres renderizan `HxDateTimePicker` (o la composición with-check / with-label) con una entrada formateada y un popup de calendario/hora. Sus formatos de visualización son predeterminados según el tipo:

| Nodo | `displayFormat` predeterminado |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Si `displayFormat`/`availableParts` no cubren una fecha completa o una secuencia horaria válida, el selector se degrada a `HxFormatInput`. El formato del valor del modelo sigue los valores predeterminados de raíz de fecha/hora/fecha y hora configurados a menos que se establezca `valueFormat`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `displayFormat` | cadena o función de formato | valor predeterminado del tipo | Patrón de visualización de Hx (`@d...`), cadena de formato dayjs o una función que devuelve un ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Partes de fecha/hora disponibles cuando `displayFormat` es una cadena o función de formato. |
| `defaultValue` | partes predeterminadas | — | Se usa cuando falta el valor del modelo y para completar valores parciales. |
| `valueFormat` | `HxDateTimeRelatedFormat` | valor predeterminado configurado | Formato del valor del modelo. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primer día de la semana. |
| `weekendDays` | lista de días de fin de semana | `'default'` | Días resaltados como fin de semana. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Configuración regional del calendario; `'gregory'` fuerza el calendario gregoriano. |
| `enterToOpenPopup` | `boolean` | `false` | Si Enter abre el popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Si Espacio abre el popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Colocación del popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Alineación del popup. |
| `clearable` | `boolean` | `false` | Si el valor se puede borrar. |
| `placeholder` | `boolean` | `true` | Mostrar texto de placeholder cuando está vacío. |
| `placeholderKey` | contenido de página | `~HxCommon.DtpPlaceholder` | Contenido del placeholder. |
| `calendarIcon` | contenido de página | — | Icono de calendario personalizado. |
| `zIndex`, `gapToEdge` | `number` | — | Capas del popup y separación al borde. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | contenido de página | valores i18n predeterminados | Contenidos de los botones de acción del popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Si los cambios de valor se sincronizan con el modelo inmediatamente o al confirmar. |
| `$check` fields | campos with-check | — | Contenedor y mensaje de validación. |
| `$label` fields | campos with-label | — | Fila de etiqueta. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Consulta [DateTimePicker](/components/date-time-picker).

## `upload`

Constructor: `upload(options)`. `upload`, `download` y `$field` son obligatorios.

El modelo almacena un array de valores `HxUploadFile`. `read`/`write` transforman el almacenamiento del modelo; `upload`/`download`/`preview`/`thumbnail` implementan las operaciones de E/S.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `upload` | función | obligatorio | Subir archivos y devolver entradas de archivo en carga. |
| `download` | función | obligatorio | Descargar un archivo almacenado. |
| `$field` | string | obligatorio | Ruta del modelo enlazada al array de archivos. |
| `color` | `HxUploadColor` | `'primary'` | Esquema de color. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Presentación botón, arrastrar y soltar o galería. |
| `maxFileCount` | `number` | — | Número máximo de archivos. |
| `maxFileSize` | `number` | — | Tamaño máximo de archivo. |
| `accept` | `string \| string[]` | — | Tipos MIME/extensiones aceptados. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Indicación de captura nativa. |
| `read` / `write` | función | — | Transformar el almacenamiento del modelo. |
| `preview` / `thumbnail` | función | — | Proveedores de vista previa / miniatura de archivos. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | contenido de página | valores i18n predeterminados | Texto del botón/área de subida. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | campos with-check | — | Validación; upload admite `$check` y `$checkMsg` pero **no** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Fila de etiqueta. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Consulta [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
