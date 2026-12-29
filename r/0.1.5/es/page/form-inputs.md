# Entradas de formulario

Los nodos de control de formulario se enlazan directamente a un modelo reactivo: `$field` es obligatorio y nombra la ruta a leer/escribir, mientras que `$model` se puede omitir cuando se hereda de un contenedor ancestro (`flex`, `grid`, `box`, `panel`, `tabs` o `basic`). Todos admiten `$visible`, `$disabled`, `$change`, los campos with-label y los campos with-check descritos en [Concepts](/page/concepts), salvo que se indique lo contrario.

## `input`

Constructores: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` deja `type` a `HxInput`; `input.text` escribe `text`; `input.pwd` escribe `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` e `input.datetime(pattern, options)` son fábricas de entrada de formato descritas abajo; también están disponibles en el mismo objeto de espacio de nombres `input`.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Modelo reactivo; se puede heredar. |
| `$field` | string | obligatorio | Ruta de campo a enlazar. |
| `placeholder` | contenido de página | — | Placeholder mostrado cuando está vacío; las cadenas mantienen la semántica i18n `~key`. |
| `prefix`, `suffix` | arrays de contenido de página | — | Contenido mostrado antes/después de la entrada dentro del contenedor HxInputBox. |
| `selectAll` | `boolean` | `true` | Seleccionar todo el texto al enfocar. |
| `emitChangeOnBlur` | `boolean` | `false` | Actualizar el modelo solo al perder el foco o con Enter; de lo contrario, aplicar `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Retraso de debounce en milisegundos antes de confirmar; los valores negativos se limitan a `0`. |
| `toModel` | `(value, context) => any` | — | Convertir el valor de visualización al valor del modelo almacenado. |
| `fromModel` | `(value, context) => string` | — | Convertir el valor del modelo al valor de visualización. |
| `$box` | objeto de grupos DOM | — | `$attrs` / `$style` / `$events` del div contenedor HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campos with-check | — | Contenedor with-check y mensaje de validación. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Fila de etiqueta sobre la entrada. |

El renderizado elige automáticamente el componente HX correcto: `HxInput` simple, `HxWithCheckInput` o la composición `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` correspondiente.

### Etiquetas incrustadas de prefijo y sufijo

Para adornos incrustados, envuelve el contenido en `label(...)` y pasa los ganchos de estilo opcionales mediante `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — cada `HxLabel` incrustado dentro de un prefijo/sufijo.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — solo etiquetas de texto de ese lado (nunca etiquetas de icono). Las etiquetas de texto adyacentes en el mismo lado eliminan el relleno duplicado automáticamente.
- `data-hx-label-svg-icon` — etiquetas incrustadas solo de icono; combínalo solo con `data-hx-label-input-embed`.
- Si algún atributo necesita un valor, usa la forma de objeto con `emptyValued` para los indicadores.

Los mismos atributos funcionan en los nodos `input` y de entrada de formato porque todos se renderizan mediante `HxInputBox`. Consulta el [componente Input](/components/input) y [Format Input](/components/format-input).

## Entradas de formato

Constructores:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

El patrón es el primer argumento; `$field` es obligatorio en `options`. Aceptan las mismas opciones comunes de entrada que `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, campos `$check`, campos `$label`) y añaden:

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `pattern` | cadena de patrón o patrón analizado | obligatorio | Patrón `@n...`, `@i...` o `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Formato del valor del modelo del patrón de fecha/hora; solo válido para patrones de fecha/hora. |
| `defaultValue` | valor predeterminado temporal | — | Partes predeterminadas del patrón de fecha/hora; solo válidas para patrones de fecha/hora. |
| `charPlaceholderOnEmpty` | `boolean` | — | Mostrar placeholders de guion bajo mientras una entrada de patrón de fecha/hora está vacía; solo válido para patrones de fecha/hora. |

La validación también comprueba opciones específicas del patrón: `valueFormat`, `defaultValue` y `charPlaceholderOnEmpty` se rechazan en patrones de número y entero. El nodo renderiza `HxFormatInput`, o las composiciones with-check / with-label según sea necesario.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Para la sintaxis de patrones, consulta la documentación de [Format Input](/components/format-input).

## `textarea`

Constructor: `textarea(options)`. `$field` es obligatorio; `$model` se puede heredar.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Filas visibles iniciales. |
| `autoRows` | `boolean \| number` | — | Comportamiento de crecimiento automático; un número establece un límite de filas. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Comportamiento de redimensionamiento CSS. |
| `charLimit` | `number` | — | Número máximo de caracteres. |
| `placeholder` | contenido de página | — | Texto de placeholder. |
| `selectAll` | `boolean` | `true` | Seleccionar todo el texto al enfocar. |
| `emitChangeOnBlur` | `boolean` | `false` | Confirmar solo al perder el foco/Enter. |
| `emitChangeDelay` | `number` | `150` | Retraso de debounce en milisegundos. |
| `$box` | objeto de grupos DOM | — | Grupos DOM del div contenedor; con validación, `$checkBox` se fusiona en él. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campos with-check | — | Contenedor y mensaje de validación. |
| `$label`, `$labelTooltip`, `$labelBox` | campos with-label | — | Fila de etiqueta. |

Renderiza `HxTextarea`, `HxWithCheckTextarea` o la composición with-label. Consulta [Textarea](/components/textarea).

## `checkbox`

Constructor: `checkbox(text?, options?)` o `checkbox(options)`. `$field` es obligatorio; `$model` se puede heredar.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `text` | contenido de página | — | Texto de etiqueta, nodo de página o nodo React; primer argumento opcional del constructor. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Par de valores marcado/desmarcado. Un tercer elemento es un predicado que decide si un valor del modelo está marcado. |
| `enterToSwitchValue` | `boolean` | `false` | Si Enter alterna el valor. |
| `spaceToSwitchValue` | `boolean` | `true` | Si Espacio alterna el valor. |
| `$check` fields | campos with-check | — | Contenedor y mensaje de validación. |
| `$label` fields | campos with-label | — | Fila de etiqueta. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Renderiza `HxCheckbox` o `HxWithCheckCheckbox` con envoltura with-label opcional. Consulta [Checkbox](/components/checkbox).

## `radio`

Constructor: `radio(text?, options?)` o `radio(options)`. `$field` es obligatorio; `$model` se puede heredar.

| Opción | Tipo | Valor predeterminado | Descripción |
| --- | --- | --- | --- |
| `text` | contenido de página | — | Texto de etiqueta, nodo de página o nodo React; primer argumento opcional del constructor. |
| `values` | `HxRadioValuePair` | `[true, false]` | Par de valores marcado/desmarcado, opcionalmente con un predicado. |
| `allowUnchecked` | `boolean` | `false` | Permitir borrar un botón de opción ya seleccionado. |
| `enterToSwitchValue` | `boolean` | `false` | Si Enter selecciona el botón de opción. |
| `spaceToSwitchValue` | `boolean` | `true` | Si Espacio selecciona el botón de opción. |
| `$check` fields | campos with-check | — | Contenedor y mensaje de validación. |
| `$label` fields | campos with-label | — | Fila de etiqueta. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Renderiza `HxRadio` o `HxWithCheckRadio` con envoltura with-label opcional. Consulta [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
