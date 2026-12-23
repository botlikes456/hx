# @hxbl/page

`@hxbl/page` es un DSL de páginas pequeño y legible para el sistema de diseño HX. Una página se escribe como un árbol simple, de modo que el código en pantalla tiene la misma forma que la página en pantalla. Los constructores devuelven objetos simples y nunca renderizan nada por sí mismos; `renderRoot` valida el árbol y lo renderiza a través de los mismos componentes React de HX documentados en [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Instalación

```bash
pnpm add @hxbl/page
```

`@hxbl/components` y `@hxbl/data` se incorporan automáticamente como dependencias de runtime. Importa la hoja de estilos de componentes una vez en la entrada de tu aplicación, por ejemplo `import '@hxbl/components/hx-components.css';`. El DSL de páginas renderiza componentes HX pero no incluye su CSS.

## Inicio rápido

El ejemplo construye una raíz flex column con una fila de acciones y la renderiza con `renderRoot`. `renderRoot` valida el árbol, lo renderiza y envuelve el resultado en `HxRoot`, de modo que el elemento devuelto se puede montar directamente. Usa `renderPage` cuando la aplicación ya proporcione un `HxRoot`.

## Elegir la maquetación de la página

La raíz de la página debe elegir primero su modo de maquetación:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Cada constructor toma primero las opciones del padre y por último los hijos. Cualquiera de las dos partes se puede omitir, así que `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` y `page.flex.vertical({gapY: 'md'}, [...])` son todos válidos.

`page.flex` y `page.grid` construyen los mismos nodos `$hx-flex` y `$hx-grid` que los constructores anidados `flex` y `grid`; la única diferencia es el marcador `data-hx-page` que añaden al nodo raíz. La raíz de página es simplemente el nodo flex o grid más externo: no hay un tipo de nodo de página separado.

## Opciones, props y grupos

El objeto de opciones aplana las props de componente en el nivel superior (`gapX`, `alignItems`, `$visible`, `$model`, ...). Los atributos DOM, el CSS, los manejadores de eventos y el tooltip son grupos separados:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — atributos DOM de paso directo, incluidos valores `data-*` reactivos.
- `$style` — CSS en línea.
- `$events` — manejadores `onXxx` con la firma `(event, model, context)`.
- `$tooltip` — texto, un nodo de página o `{content, position, showDelay, hideDelay}`.

Cada nodo acepta los grupos que su elemento renderizado admite; consulta [Concepts](/page/concepts) para las reglas completas y las props compartidas con prefijo `$`.

## Catálogo de nodos

| Nodo | Significado |
| --- | --- |
| `page.flex.vertical(children)` o `(options, children)` | Página flex dispuesta de arriba a abajo. |
| `page.flex.horizontal(children)` o `(options, children)` | Página flex dispuesta de izquierda a derecha. |
| `page.grid(children)` o `(options, children)` | Página de cuadrícula; `page.grid.c12/c15/c16` fija el número de columnas. |
| `flex` / `flex.horizontal` / `flex.vertical` | Contenedor flex anidado. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Contenedor de cuadrícula anidado. |
| `box` | Contenedor de agrupación con estilos y propagación del modelo. |
| `panel` | Panel plegable con encabezado y cuerpo de cuadrícula. |
| `separator` | Divisor horizontal/vertical. |
| `basic(tag, options?, children?)` | Elemento básico semántico (`div`, `section`, `h1`-`h6`, listas, ...) o `fragment`. |
| `icon(name, options?)` | Predefinición de icono SVG integrado. |
| `label(text?, options?)` / `badge(text?, options?)` | Etiqueta de texto e insignia (enlazables al modelo, con i18n/format). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Banner de icono + mensaje; `callout.info/success/question/warn/error` suministran tipos predefinidos. |
| `optionsLabel({options, $field, ...})` | Texto de visualización de la(s) opción(es) seleccionada(s). |
| `button(text, options?)` | Botón; `text` es una cadena, un nodo React o un nodo de página. |
| `actions({tailing, ...})` | Menú de acciones desplegable con soporte nativo de popup/teclado. |
| `buttonBar` / `buttonBar.compact` | Barra de botones con grupos iniciales/finales. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Entrada de texto/contraseña enlazada a `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Entrada formateada de número, entero o fecha/hora; los patrones de fecha/hora poseen `valueFormat`, `defaultValue` y `charPlaceholderOnEmpty`. |
| `textarea(options)` | Entrada de texto multilínea. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Controles de casilla de verificación/botón de opción individuales. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Controles múltiples basados en opciones y desplegables con opciones estáticas/síncronas/asíncronas. |
| `datetime({...})` / `date({...})` / `time({...})` | Selectores de fecha/hora, fecha y hora con popup de calendario/hora; los valores predeterminados de visualización son `@d/ymd :hns`, `@d/ymd` y `@d:hns`. |
| `upload({upload, download, ...})` | Subida por botón, arrastrar y soltar o galería. |
| `tabs({content, ...})` | Pestañas con encabezados/cuerpos de contenido de página. |
| `table({headers, columns, ...})` | Tabla de datos con ordenación, filtrado, búsqueda fuzzy, paginación y acciones de pie. |
| `pagination(options)` | Control de paginación con enlace al modelo y devoluciones de llamada. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Plantillas de superposición con un id único; los atajos de manejador con nombre fijan el id al nombre del método, y los preajustes usan manejadores anidados o un `id` explícito en llamadas directas. |
| `hxc(component, options?, children?)` | Vía de escape para un componente React HX con props compartidas de página. |
| `rc(type, props?, children?)` | Vía de escape avanzada para componentes/etiquetas React estándar. |

## Mapa de documentación

| Área | Página | Contenido |
| --- | --- | --- |
| Guía | [Overview](/page/overview) | Instalación, inicio rápido, raíces de maquetación, catálogo de nodos. |
| Guía | [Concepts](/page/concepts) | Árboles de datos simples, props compartidas, enlace de modelo, validación y renderizado. |
| Maquetación | [Layout](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, tokens de maquetación. |
| Visualización | [Display](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Formulario | [Form Inputs](/page/form-inputs) | `input`, entradas de formato, `textarea`, `checkbox`, `radio`. |
| Formulario | [Form Options and Pickers](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Estructura | [Actions and Structure](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Superposición | [Overlays](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, manejadores con nombre, `context.overlay`. |
| Desarrollo | [Escape Hatches](/page/escape-hatch) | `hxc` y `rc`. |
| Desarrollo | [Runtime and Validation](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, resultados de error. |
| Desarrollo | [AI Vocabulary](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, esquema, guía y patrones. |

## Datos simples y autoría con IA

Como el árbol son datos simples, se puede inspeccionar, probar, almacenar y generar por IA:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

El vocabulario legible por máquina es un activo JSON estático incluido en `@hxbl/page/ai/vocabulary.json`; está disponible sin ejecutar la biblioteca y sin depender de exportaciones en tiempo de ejecución. Consulta [AI Vocabulary](/page/ai-vocabulary).

## Licencia

El uso no comercial está licenciado bajo términos MIT. El uso comercial requiere registro gratuito y certificación. Cada proyecto comercial debe registrarse por separado. Consulta [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).



#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
