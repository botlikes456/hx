# Visualización

Los nodos de visualización renderizan contenido de solo lectura: texto, etiquetas de estado, banners de callout y texto de visualización de opciones. Admiten el enlace compartido `$model`/`$field`, el estado reactivo y los grupos DOM donde el componente subyacente lo permita.

## `label`

Constructor: `label(text?, options?)` o `label(options)`. El texto se puede omitir cuando la etiqueta está enlazada al modelo mediante `$model`/`$field`.

`label` renderiza `HxLabel`: texto estático, un valor del modelo o un nodo de página/nodo React anidado.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `text` | contenido de página | — | Texto, nodo de página o nodo React; las cadenas que empiezan por `~` son claves i18n. |
| `color` | `HxColor` | — | Token de color del texto (`primary`, `success`, `warn`, `danger`, `info`, `waive`). |
| `opaque` | `boolean` | — | Renderizar un fondo opaco usando `color`. |
| `clickable` | `boolean` | — | Activar el estilo clicable. |
| `hoverable` | `boolean` | — | Activar el estilo hover. |
| `hovered` | `boolean` | — | Forzar el estado hover independientemente del puntero. |
| `active` | `boolean` | — | Marcar la etiqueta como activa. |
| `indent` | `boolean` | — | Indentar el contenido inline en ambos lados. |
| `valueUseI18N` | `boolean` | `false` | Ejecutar la traducción i18n sobre el valor enlazado mediante `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatear el valor enlazado (`df`, `nf0`, `nf2`, ...); anula la traducción i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Renderizar la etiqueta mediante `HxWithLabel` cuando se establece `$label` o `$labelTooltip`. |

Las etiquetas enlazadas al modelo aceptan `$model`/`$field`; se admiten `$disabled`, `$visible` y `$change`. Los ganchos de estilo de escenario como `data-hx-label-single-line-ellipsis` son atributos `data-hx-*` opcionales pasados por `$attrs`. Consulta el [componente Label](/components/label) para los detalles del componente subyacente.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructor: `badge(text?, options?)` o `badge(options)`. El texto se puede omitir cuando está enlazado mediante `$model`/`$field`.

Una insignia construida sobre `HxLabel` para etiquetas de estado, recuentos y anotaciones.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `text` | contenido de página | — | Texto de la insignia, nodo de página o nodo React. Cuando se establecen `$model` y `$field`, el texto de la insignia proviene en su lugar del valor del modelo. |
| `color` | `HxColor` | `'primary'` | Tema de color de la insignia. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Estilo visual. |
| `size` | `'sm' \| 'std'` | `'sm'` | Tamaño de la insignia. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | Radio de esquina, incluido el radio de píldora. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Relleno horizontal, incluido `text-indent` para alinear con sangrías de etiqueta. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | Indicadores de estilo interactivo. |
| `indent` | `boolean` | — | Indentar el contenido inline en ambos lados. |
| `valueUseI18N` | `boolean` | `false` | Traducir el valor del modelo enlazado mediante `$model`/`$field`. |
| `format` | `HxFormats` | — | Formatear el valor enlazado; anula la traducción i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Envolver mediante `HxWithLabel`. |

Las insignias admiten `$disabled`, `$visible` y `$change`. Consulta el [componente Badge](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructores: `callout({kind, message, ...options})` y las fábricas predefinidas `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`.

Un banner con un icono y un mensaje. La forma base requiere `kind`, que puede ser un valor predefinido `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) o un nodo de página/nodo React de icono personalizado. Las fábricas predefinidas rellenan el tipo y solo requieren `message`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| contenido de página | — | Obligatorio en la fábrica base. Tipo predefinido o un nodo de icono personalizado. |
| `message` | contenido de página | — | Obligatorio. Contenido mostrado junto al icono. |
| `justifyContent`, `alignItems`, `alignContent` | valores de alineación de flex | — | Alineación flex del contenedor del callout. |
| `gapX`, `gapY` | `HxGap` | — | Separaciones dentro del callout. |

También acepta las props comunes estándar de `HxFlex` (tamaño, relleno, margen, borde, ubicación de celda), `$model`, grupos DOM y `$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

Consulta el [componente Callout](/components/callout).

## `optionsLabel`

Constructor: `optionsLabel({options, $field, ...options})`. `options` y `$field` son obligatorios; `$model` se puede heredar.

Renderiza el texto de visualización de la opción seleccionada en el modelo (o una lista de opciones seleccionadas). Acepta el origen de opciones compartido descrito en [Form Options and Pickers](/page/form-options):

- `options` — un array estático de `{value, label, selectedLabel?, $visible?, $disabled?}`, o una función síncrona/asíncrona `(model, context) => options`.
- `optionsDependsOn` — ruta(s) cuyo cambio recarga las opciones dinámicas.
- `onOptionsChange` — `'none'` o `'clear'` o una función de mapeo.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — contenido de página para los estados de carga, vacío y no encontrado (los valores predeterminados son las claves i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` y `~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — contenedor with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

Consulta el [componente Options Label](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
