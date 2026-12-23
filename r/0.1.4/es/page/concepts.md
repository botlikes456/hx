# Conceptos

El DSL de páginas es la forma declarativa de los componentes React de HX: cada nodo renderiza exactamente un componente HX, por lo que un árbol de página es lógicamente idéntico a escribir los mismos componentes en React/JSX. Esta página explica las convenciones compartidas por cada nodo.

## Una página es un árbol de datos simple

Los constructores devuelven objetos simples con un discriminador `$nodeType`. Los hijos de contenedor viven en `$children`, siempre al final. Ningún constructor renderiza nada; el renderizado ocurre solo en `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

El discriminador lleva el prefijo `$` para que nunca pueda chocar con una prop de componente o un atributo DOM. Las props de componente como `color`, `variant` y `$disabled` están en el nivel superior del nodo.

Los nodos contenedor son `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` y `drawer`. Otros nodos similares a contenedores (`tabs`, celdas de tabla) llevan contenido de página anidado en sus campos. Las ranuras de contenido aceptan cadenas, números, elementos React, arrays y nodos de página anidados siempre que el tipo de campo sea `PageContentOrReactNode`.

## Convenciones de llamada del constructor

Cada constructor toma primero las opciones del padre y por último los hijos; cualquiera de las dos partes se puede omitir donde el componente tenga sentido sin ella:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Las fábricas con un argumento de contenido primero siguen la misma idea para su etiqueta o mensaje:

| Llamada | Primer argumento | Notas |
| --- | --- | --- |
| `button(text, options?)` | texto de etiqueta o contenido | `text` es obligatorio. |
| `label(text?, options?)` | texto de etiqueta o contenido | Omite `text` cuando está enlazado mediante `$model`/`$field`; `label(options)` también es válido. |
| `badge(text?, options?)` | texto o contenido de la insignia | Omite `text` cuando está enlazado mediante `$model`/`$field`; `badge(options)` también es válido. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | texto o contenido de la etiqueta del control | Omite el texto cuando el control no tiene etiqueta; `checkbox(options)` también es válido. |
| `basic(tag, options?, children?)` | etiqueta semántica | `tag` es uno de los valores de `HxBasicTag` o `fragment`. |
| `icon(name, options?)` | nombre de icono predefinido | Usa uno de los 62 nombres de icono integrados. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | solo opciones | Las variantes de formato toman primero el patrón: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | solo opciones | `callout.<kind>({message, ...})` suministra el tipo predefinido. |
| `page.flex.*` / `page.grid.*` | opciones y/o hijos | Marca el nodo construido como raíz de página. |

## Props y los cuatro grupos

Las props de componente se aplanan en el nivel superior de un nodo. Cuatro grupos se mantienen separados porque son asuntos del DOM o de composición a nivel de página en lugar de props de componente:

- `$attrs` — atributos DOM de paso directo del elemento renderizado.
- `$style` — CSS en línea (`CSSProperties`).
- `$events` — manejadores de eventos DOM con la firma `(event, model, context)`.
- `$tooltip` — texto, contenido de página o `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` acepta un objeto o un array de nombres de atributo:

- La forma de objeto mapea atributos HTML a valores simples. Los atributos `data-*` además aceptan una función `(model, context) => value`, recalculada a partir del modelo en cada cambio. Para valores `data-*`, `true` renderiza como un valor de atributo vacío, `false`/`null`/`undefined` omiten el atributo, y otros valores se convierten a cadena.
- La forma de array es un atajo cuando cada atributo es un indicador de cadena vacía, por ejemplo `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Dentro de la forma de objeto, `emptyValued` lista los atributos escritos como cadena vacía, por lo que los indicadores y los atributos con valor se pueden mezclar en un objeto:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Las propiedades explícitas tienen prioridad sobre el mismo nombre en `emptyValued`. Los nombres de atributo disponibles dependen del elemento renderizado; la sección `bases` del vocabulario los lista por tipo de elemento.

Para estilización personalizada o localización de componentes, prefiere atributos `data-*` sobre `className`. Los componentes también escriben automáticamente sus propios atributos `data-hx-*` (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, marcadores de contenedor, marcadores de estado, ...). No pases esos atributos generados por `$attrs`.

### `$events`

Los manejadores reciben `(event, model, context)`:

- `event` es el evento sintético de React.
- `model` es el modelo reactivo resuelto (explícito o heredado; `undefined` cuando no hay).
- `context` es el contexto de HX (`overlay`, `checks`, tooltip, jerarquía, tema e idioma).

Los nombres `onXxx` disponibles dependen del elemento renderizado. Los manejadores `onClick` de botón y etiqueta están protegidos por la protección de eventos repetidos (AEMT) del componente: mientras un manejador sigue ejecutándose, se ignora un segundo clic; un manejador que devuelve una promesa mantiene la protección hasta que se resuelve.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

La forma de objeto acepta exactamente `content`, `position`, `zIndex`, `showDelay` y `hideDelay`. `content` puede ser texto, un nodo de página o un nodo React. Los iconos y elementos básicos aceptan solo los grupos DOM que su componente admite; consulta sus secciones para los detalles.

## Props compartidas de Hx

Cada nodo lista solo las props compartidas que su componente acepta realmente. No están disponibles en todos los nodos.

| Prop | Formas | Significado |
| --- | --- | --- |
| `$model` | `HxObject` | Modelo reactivo que el nodo lee y escribe. Los contenedores lo propagan (o el submodelo resuelto desde su propio `$field`) a los hijos directos. |
| `$field` | cadena de ruta | Ruta del campo relativa al `$model` del nodo; admite `a.b`, `a.b.[0]`, `./`, `../` y `/abs`. La ruta resuelta se expone automáticamente como `data-hx-model-path`. |
| `$visible` | booleano \| `(model) => boolean` \| monitor | Si el elemento es visible (predeterminado `true`). Los elementos ocultos obtienen `data-hx-visible="no"`. |
| `$disabled` | booleano \| `(model) => boolean` \| monitor | Si el elemento está deshabilitado (predeterminado `false`). |
| `$readonly` | booleano \| `(model) => boolean` \| monitor | Estado de solo lectura en selectores de entrada, entrada de formato, textarea y fecha/hora. |
| `$change` | `{on, handle}` \| array de reglas | Escucha de cambio del modelo; devuelve `'repaint'` (o un array que lo contenga) para solicitar un reintento de renderizado. |
| Tamaños | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Tokens de tamaño (`xs`, `sm`, `md`, `lg`, `xl`). |
| Relleno | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Tokens de relleno (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margen | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Tokens de margen (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Borde | `border`, `borderRadius` | Indicador de borde y token de radio. |
| Ubicación de celda | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Ubicación de celda dentro de un padre flex o grid. Se mapean internamente a las props de estilo `fGrow` / `gCol` del componente. |

Notas de aplicabilidad:

- Los componentes `HxStdProps` añaden `$visible` + `$change`; `HxEditProps` añade `$disabled`; los campos de solo lectura añaden `$readonly`; los componentes de formulario de campo único añaden `$model`/`$field` con `$field` obligatorio.
- `HxCommonProps` añade las props de tamaño, espaciado, borde y ubicación de celda; los nodos también pueden aceptar los grupos DOM y `$tooltip` según se listan en su conjunto de campos.
- `$disabled` está ausente en `flex`, `grid`, `panel`, `tabs`, `table` y `pagination`. Los nodos de superposición no toman tokens de tamaño/espaciado; en su lugar exponen campos específicos de superposición.
- Los elementos `basic` aceptan solo `$model` y los grupos DOM; `icon` acepta solo márgenes, `$style` y `$attrs` de `data-hx-*`.
- La propagación de `$model` pasa por `flex`, `grid`, `box`, `panel`, `tabs` y `basic`. Un `$model` explícito del hijo anula el heredado. Las plantillas de superposición reciben el modelo pasado a `context.overlay.show(id, model)`.

### Formas del estado reactivo

Las formas booleana, de función y de monitor funcionan igual para `$visible`, `$disabled` y `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

La forma de función se evalúa al montar y cuando cambia la identidad de la función, pero no se reevalúa ante cambios del modelo. Usa la forma de monitor para el estado controlado por el modelo. En un monitor, `on` es una ruta o array de rutas relativas a `$model`; `handle` devuelve el nuevo booleano; `default` suministra el valor inicial sin llamar a `handle`. Un retorno `undefined` se trata como `true` para `$visible` y `false` para `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` acepta una regla o un array de reglas. Requiere `$model` para resolver y suscribirse a las rutas. Devuelve `null`, `undefined`, nada o cualquier otro valor para no repintar.

## Enlace de modelo e herencia

Crea un modelo con `ERO.reactive` de [`@hxbl/data`](/data/overview), enlaza el contenedor raíz con `$model`, y deja que los descendientes usen `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Un contenedor con `$field` resuelve esa ruta como submodelo antes de pasarla a los hijos; los contenedores anidados continúan la propagación. Los nodos descendientes pueden, por tanto, omitir `$model` y usar `$field` relativo al modelo heredado. La sintaxis de ruta admite rutas con puntos, índices de array (`items.[0].name`), relativas con puntos (`./name`), relativas al padre (`../name`) y absolutas (`/customer.name`).

Cuando hay un modelo enlazado, el elemento renderizado obtiene `data-hx-model-path` con la ruta resuelta, por ejemplo `data-hx-model-path="customer.name"`. Se omite cuando no hay ningún modelo reactivo enlazado.

## Contenedores with-label y with-check

Los nodos de formulario que admiten etiquetado y validación aceptan los campos de contenedor directamente en lugar de requerir nodos de maquetación extra.

### Campos with-label

`$label`, `$labelTooltip` y `$labelBox` existen en label y badge y en los campos de formulario admitidos. Con `$label` o `$labelTooltip`, el nodo se renderiza mediante `HxWithLabel`, añadiendo una fila de etiqueta sobre el componente. Sin ninguno de los dos, se renderiza el componente simple y `$labelBox` se ignora.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` es contenido de página. `icon` selecciona `'required'` (predeterminado), `'info'`, `'question'` o cualquier contenido de página/nodo React personalizado.

### Campos with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` y `$checkMsg` existen en los nodos de formulario con un contenedor with-check; upload admite `$check` y `$checkMsg` pero no `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` es una única regla:

- `on` — ruta(s) a monitorizar; toma por defecto el `$field` del nodo. Lista cada campo que lee `handle`.
- `handle(event, model, context)` — devuelve `undefined` para pasar, una cadena para un mensaje de error, o `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — limita qué despachos manuales `context.checks.check(...)` ejecutan la regla; los cambios de valor lo ignoran.
- `alwaysKeepMessageDOM` — renderizar siempre el elemento de mensaje para evitar desplazamientos de maquetación.

Ejecuta varios chequeos de un campo dentro de un `handle` y devuelve el primer fallo.

## Internacionalización

Las cadenas pasadas a los componentes son claves i18n cuando llevan el prefijo `~`, por ejemplo `label('~Common.Save')`. El prefijo `~` se resuelve a través del paquete de idioma HX instalado; escapa una tilde literal con `\~`. Los valores enlazados al modelo pueden optar por la traducción con `valueUseI18N` en label, badge y button.

## Validación y renderizado

`validatePage(tree)` recoge cada problema que encuentra en lugar de lanzar un error. `renderRoot` y `renderPage` validan primero y devuelven un elemento `<pre>` de error listando cada problema cuando el árbol es inválido. Consulta [Runtime and Validation](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
