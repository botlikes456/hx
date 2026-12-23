# Ejecución y validación

Los constructores solo construyen datos simples. El runtime valida el árbol y lo renderiza en elementos React de HX. Los puntos de entrada públicos se exportan desde la raíz del paquete junto con los tipos de nodo y la clase `HxPageRuntime`.

## Renderizado

### `renderRoot(node, initializer?)`

Valida el árbol, lo renderiza y envuelve el resultado en `HxRoot`, de modo que el elemento devuelto se puede montar directamente sin configuración adicional de proveedores. El nodo raíz debe ser un nodo `$hx-flex` o `$hx-grid` (usa `page.flex` o `page.grid` para marcarlo como raíz de página).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Valida el árbol y lo renderiza sin envolverlo en `HxRoot`. Úsalo cuando la aplicación ya proporcione un `HxRoot` (por ejemplo dentro de un shell de aplicación o las demos de la documentación). Tanto `renderRoot` como `renderPage` aceptan un [`PageInitOptions`](#page-initialization) opcional. Cuando el árbol es inválido devuelven un elemento `<pre>` en lugar de lanzar un error; el texto del elemento lista cada problema de validación como líneas numeradas `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

El renderizado recorre el árbol recursivamente: los nodos de página despachan al renderizador registrado para su `$nodeType`, los arrays y las ranuras de contenido se renderizan recursivamente, y los nodos React pasan sin cambios.

### Inicialización de página

`renderRoot(node, initializer?)` y `renderPage(node, initializer?)` aceptan un objeto `PageInitOptions` para la configuración asíncrona a nivel de página:

| Opción | Tipo | Comportamiento |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Opcional. Resuelve la autorización actual, pasada a la obtención del modelo. |
| `params` | `() => PageParameters` | Opcional. Lee de forma síncrona los parámetros de página, pasados a la obtención del modelo. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Opcional. Obtiene el modelo de la página; el resultado se adjunta como `$model` de la raíz antes de renderizar. |
| `ReadyPage` | `FC<ReadyPageProps>` | Opcional. Renderiza `{page}` mientras la inicialización está pendiente. |
| `ErrorPage` | `FC<ErrorPageProps>` | Opcional. Renderiza `{page, error, reload}` cuando `authorize`, `params` o `model` lanza un error; llamar a `reload()` restablece y reintenta la inicialización. |
| `Page` | `FC<PageProps>` | Contenedor avanzado opcional que reemplaza el `PageWithHxRoot` predeterminado (para `renderRoot`) o `PageWithoutHxRoot` (para `renderPage`); recibe `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

La inicialización se ejecuta cuando la página se monta y se restablece/vuelve a ejecutar siempre que cambia la prop `page`. `authorize`, `params` y `model` se ejecutan en ese orden; un fallo establece el estado de error y renderiza `ErrorPage` en lugar de la página. La validación se ejecuta antes de la inicialización, por lo que una página cuyos descendientes enlazan `$field` debe llevar un `$model` raíz de marcador de posición (como arriba) o desactivar la validación.

## Validación

### `validatePage(tree)`

Valida cualquier árbol producido por constructores o escrito como datos simples y recoge cada problema en lugar de lanzar un error. El colector devuelto tiene `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Un nodo sin `$nodeType` informa de la ruta del propio nodo:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

La forma del resultado es:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Las rutas identifican el nodo y el campo que fallan: la ruta raíz es el `$nodeType` raíz; los hijos se direccionan como `parent[index] > $hx-child`; los campos anidados usan `parent.field` o `parent > $tooltip > $hx-child`.

Comprobaciones de validación:

- Forma del nodo y presencia y registro de `$nodeType`; los tipos de nodo desconocidos informan de `Unknown node type "..."`.
- Campos obligatorios, tipos de campo, valores de enumeración, valores literales y valores de contenido (cadenas no vacías, nodos de página, nodos React, arrays).
- Estado reactivo, reglas de cambio, reglas de validación, claves/posiciones/retrasos de tooltip, grupos DOM (`$attrs`/`$style`/`$events`) y campos with-label/with-check.
- Enlace de modelo: `$model` es obligatorio a menos que un contenedor ancestro lo proporcione mediante propagación de modelo; `$field` es obligatorio en los nodos de formulario de campo único.
- Ids de plantillas de superposición: los ids deben ser únicos en todo el árbol de página (a menos que el mismo objeto de nodo se referencie dos veces, lo que sigue rechazándose como duplicado), ignorando los datos del modelo y los elementos React durante el recorrido.

### Interruptores de configuración

La validación y el mensaje de orientación de IA `[hx-page]` en consola están activados por defecto fuera de producción y desactivados en producción (`NODE_ENV=production` o `import.meta.env.PROD` / `MODE=production`). En producción, `validatePage(tree).result()` devuelve `{valid: true, errors: []}` sin recorrer el árbol, y `renderPage` / `renderRoot` renderizan directamente.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

El mensaje de orientación se registra en cada validación o renderizado independientemente de si la validación tiene éxito o falla, con independencia del interruptor de validación.

## Exportaciones y tipos

La raíz del paquete (`@hxbl/page`) exporta:

- Constructores: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Constantes: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Tipos: tipos de nodo y opciones como `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, y los tipos de nodo/opciones específicos de cada componente.

`HxPageRuntime` es la clase detrás de los ayudantes de runtime exportados. Contiene el registro de nodos (`register(type, render, validate)`), los métodos `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, ayudantes de fábrica de nodos (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) y ayudantes compartidos (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Las páginas estándar no necesitan llamarlo directamente; es público para integraciones avanzadas y trabajo con nodos personalizados.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
