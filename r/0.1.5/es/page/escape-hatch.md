# Vías de escape

La mayoría de los componentes HX tienen un nodo de página dedicado. Dos vías de escape cubren el resto: `hxc` para componentes HX que siguen las convenciones de props de HX, y `rc` para componentes React estándar o etiquetas nativas.

## `hxc`

Constructor: `hxc(component, options?, children?)`.

Renderiza un componente React HX con props compartidas de página. `component` es obligatorio (un tipo de componente o nombre de etiqueta). Las opciones se dividen automáticamente:

- Campos HX compartidos almacenados en el nodo: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` y `$tooltip`.
- Cualquier otra opción permanece en `props` y se pasa al componente sin cambios.

El componente recibe props de estilo HX: `$model`/`$field`, estado reactivo, tokens de maquetación comunes de HX, grupos DOM y el tooltip renderizado. `$children` se renderizan como contenido de página y se pasan como hijos React. Cuando se omite `$model`, los contenedores de maquetación HX padre pueden proporcionarlo mediante su propagación normal de modelo. `hxc` en sí no es una frontera de propagación, pero tampoco añade propagación por sí mismo.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Usa `hxc` solo para componentes HX que no tengan un constructor semántico. `hxc` valida los campos compartidos, la presencia del componente, la forma de `props` y los grupos DOM. Un constructor semántico como `input(...)` siempre es preferible: documenta el nodo, selecciona el contenedor correcto y expone las props específicas del componente en el nivel superior.

## `rc`

Constructor: `rc(component, props?, children?)`.

La vía de escape avanzada para un componente React estándar o etiqueta nativa sin manejo de props de HX. `props` se pasan tal cual; los hijos se renderizan como contenido de página y se pasan como hijos posicionales. `component` es obligatorio (un tipo de componente, un componente `forwardRef`/`memo` o un nombre de etiqueta).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` no resuelve props HX, `$model`/`$field`, `$attrs`, `$style`, `$events` ni `$tooltip`; solo pasa `props` y los hijos renderizados. Usa `hxc` para componentes HX, y prefiere un constructor semántico para los componentes HX que lo tengan.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
