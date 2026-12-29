# Vocabulario de IA

**Agentes de IA: lee `@hxbl/page/ai/vocabulary.json` (instalado en
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) antes de escribir, revisar o corregir
código de páginas, y sigue la lista de verificación del flujo de trabajo `AGENTS.md` del paquete.** Cuando la
orientación de IA está activada, el runtime registra un mensaje de orientación que apunta de vuelta al
vocabulario en cada validación o renderizado.

El vocabulario de páginas se incluye como un activo JSON simple:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Está disponible sin ejecutar la biblioteca y sin depender de exportaciones en tiempo de ejecución. El JSON es el único artefacto de IA: nada sobre el vocabulario se exporta en tiempo de ejecución.

## Forma del manifiesto

| Campo | Contenido |
| --- | --- |
| `version` | Versión del paquete que produjo el manifiesto. |
| `description` | Resumen de un párrafo del DSL. |
| `guide` | Cómo leer el archivo: reglas del árbol, ortografía de nodos, grupos DOM y tooltip, manejo de elementos, búsqueda de tipos, aplicabilidad de props compartidas, omisión de valores predeterminados, plantillas de superposición y el array `patterns`. |
| `example` | Una expresión de página completa y válida. |
| `nodes` | Una entrada por tipo de nodo, en orden de registro. |
| `wrap_nodes` | Contenedores de nivel de página (`page.flex`, `page.grid`) y sus fábricas. |
| `types` | Nombres de tipo compartidos (`HxGap`, `HxColor`, `HxGridColumns`, ...) con sus valores permitidos. |
| `bases` | Por tipo de elemento renderizado: nombres de `attrs` de paso directo y nombres de manejadores `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Filas del catálogo de nodos (`area`, `node`, `role`). |
| `composition` | Exportaciones solo de composición y sus roles. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Cuatro ejemplos completos `design` JSON -> `dsl` (lista, detalle/edición, formulario de creación, panel de control). |
| `skill_materialization` | Orientación para materializar patrones/referencia en skills del proyecto anfitrión. |

Cada entrada en `nodes` tiene:

- `type` — el discriminador `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — rol del nodo en una frase.
- `element` — clave en `bases` que nombra los atributos y eventos del elemento renderizado; los nodos que renderizan componentes arbitrarios (como `rc`) lo omiten y documentan sus propios campos.
- `fields` — la lista de campos del nodo. Cada campo lleva exactamente uno de `required: true` u `optional: true`, más `type`, `values` opcional (valores literales permitidos), `default`, `defaultConfig` y `description`.
- `authoring` — cómo se escribe el nodo en código:
  - `factories` — nombres de constructor/fábrica (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — convención de llamada y argumentos obligatorios.
  - `notes` — reglas de variante y matices del componente.
  - `wraps` — nombre de la entrada `wrap_nodes` que aplica a este nodo, cuando existe.
  - `examples` — el mismo nodo desde una llamada mínima hasta una completamente cargada, en orden.

Los campos sin un `type` listado usan la cadena descrita por `type`; cuando `type` coincide con una clave en `types`, esa entrada lista los valores permitidos. Un `default` es el valor usado cuando el campo se omite, y `defaultConfig` nombra la entrada `configHx*` / `HxSettings` que puede anular ese valor predeterminado. Omite los campos cuyo valor efectivo es igual al predeterminado.

## Reglas de lectura

Reglas clave en el campo `guide`:

- Una página es un nodo raíz: `$hx-flex` o `$hx-grid`. Los nodos son objetos con `$nodeType` y los campos listados en `nodes`; los hijos anidan a través de `$children`, siempre escrito al final. Los contenedores son `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` y `drawer`; `tabs` y `table` llevan contenido de página anidado en sus campos en su lugar.
- Los constructores toman primero las opciones del padre y por último los hijos; cualquiera de las dos partes se puede omitir donde sea válido. Las fábricas con contenido primero conservan su orden de campos (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Los nodos JSON simples usan `$nodeType` y `$children`, nunca `type`/`children`.
- Los valores de contenido en `$children` y las ranuras de contenido aceptan cadenas no vacías, números, elementos React, nodos de página o arrays; las cadenas vacías, `null`, los booleanos y los objetos simples se rechazan. Los elementos React pasan sin cambios y no se traducen ni serializan. Los nodos de contenido de celdas de tabla reciben la fila como `$model`, mientras que los nodos de título de encabezado/ordenación/filtro de tabla no heredan el modelo de la tabla.
- Estilización y extensión de maquetación: solo props de token (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, columnas de cuadrícula 12/15/16); `paddingY` queda eclipsado en flex/grid/box (usa `paddingT`+`paddingB`); los valores exactos usan ranuras de `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) o CSS sin capa; márgenes numéricos -10..10px mediante `$attrs` `data-hx-margin-t/r/b/l`; la ubicación en cuadrícula es base 1 de 1..16 en hijos directos de HxGrid con `gridColumnSpan` explícito.
- Integración con el host: la referencia `api.json` cubre la pila HxRoot/proveedores, HxSettings/configHx*, hooks exportados, utilidades, plugins de proveedores de calendario y componentes de selección de tabla; no te bases en documentación externa ni en el código fuente.
- Entrega de extremo a extremo: sigue `spec-or-chat-to-page-delivery-workflow` (calibrar audiencia -> aclarar con valores predeterminados -> JSON de diseño -> implementar -> validar -> verificar visualmente -> entregar con suposiciones).
- Las props de componente están en el nivel superior. `$attrs`, `$style`, `$events` y `$tooltip` se mantienen separados. `$attrs` acepta un objeto (incluidas funciones `data-*` reactivas y el array `emptyValued`) o un array de cadenas de nombres de indicadores de cadena vacía; los nombres de atributo y evento disponibles provienen de `bases[element]`. Los componentes generan sus propios atributos `data-hx-*`; esos se gestionan internamente y no deben escribirse mediante `$attrs`.
- Los campos con prefijo `$` enlazan al modelo reactivo: `$model` es el objeto, `$field` la ruta; `$visible`, `$disabled` y `$readonly` aceptan formas booleana, de función o de monitor; `$change` acepta reglas que devuelven `'repaint'`; `$check` es una regla de validación con `on`, `handle` y `scopes` opcional; `$label`/`$labelTooltip`/`$labelBox` se renderizan mediante `HxWithLabel`.
- `$model` se propaga a través de los contenedores `flex`, `grid`, `box`, `panel`, `tabs` y `basic` (resolviendo primero el `$field` del propio contenedor); los nodos descendientes pueden omitir `$model`. Un `$model` explícito del hijo anula la herencia. El contenido de la superposición recibe el modelo pasado a `context.overlay.show(id, model)`.
- Las props compartidas se aplican selectivamente por nodo. Comprueba los `fields` del propio nodo; no asumas que una prop común existe en todos los nodos.
- Los nodos de superposición son plantillas registradas con un `id` único. Los atajos de manejador con nombre usan el nombre del método como id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); las llamadas directas a preajustes requieren un `id` explícito. Dispara con `context.overlay.show(id, model)`; oculta con `context.overlay.hide(instanceHandle, callback?)` o `findClosestHxOverlayInstance(context)?.hide(...)` dentro del contenido de la superposición.
- Los manejadores de eventos y las funciones de props `$` son código, no JSON. Los manejadores reciben `(event, model, context)`.
- Los estilos específicos de escenario son ganchos `data-hx-*` opcionales pasados por `$attrs` (por ejemplo `data-hx-label-input-embed` con `data-hx-label-input-prefix`/`-suffix` y `data-hx-label-svg-icon`); consulta el patrón `scenario-specific-style-hooks`.
- Runtime: importa `@hxbl/components/hx-components.css` una vez en la entrada de la aplicación. `validatePage(tree)` devuelve un colector; llama a `.result()` para obtener `{valid, errors}`. `renderRoot` envuelve en `HxRoot`, `renderPage` renderiza sin él, y los árboles inválidos devuelven un elemento `<pre>` de error. La validación y el mensaje de orientación de IA `[hx-page]` en consola están activados en desarrollo/desactivados en producción y se pueden anular con `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` restaura el valor predeterminado); consulta el tema de referencia `runtime`.
- No inventes campos que no estén listados. En código, construye nodos con una de las `authoring.factories` usando `authoring.call`; como JSON simple, emite objetos de nodo directamente con `$nodeType`.

## Patrones recomendados

`patterns` lista capacidades nativas de HX con ejemplos concretos. Las entradas son:

| Patrón | Cuándo usarlo |
| --- | --- |
| `reactive-model-and-inherited-binding` | Construir formularios o páginas editables que leen y escriben datos reactivos de la aplicación. |
| `native-check-validation-and-label-wrapper` | Un campo de formulario necesita etiqueta, marcador de obligatorio/tooltip y mensajes de validación en línea. |
| `form-value-conversion-and-commit` | Los valores almacenados del modelo tienen una forma diferente a los valores mostrados del control, o los controles necesitan un momento de confirmación personalizado. |
| `form-submit-and-check-dispatch` | Enviar un formulario, guardar una superposición o ejecutar una pasada de validación con ámbito tras enlazar campos con $check. |
| `reactive-visibility-disabled-readonly` | Campos, secciones o acciones dependen de otros valores del modelo sin volver a montar componentes. |
| `native-tooltip-and-label-tooltip` | Explicar un control o anotación al pasar el ratón. |
| `overlay-templates-and-context` | Mostrar diálogos, drawers, confirmaciones, alertas o toasts. |
| `data-table-with-criteria` | Renderizar listas con ordenación, filtrado, búsqueda fuzzy, paginación o acciones de pie. |
| `table-nested-and-group-rows` | Una tabla necesita filas de detalle expandibles bajo filas de datos, filas de resumen/grupo o columnas fijadas. |
| `table-inline-add-and-bulk-removal` | Una tabla necesita creación inline de filas o eliminación masiva integrada con casillas de selección de fila. |
| `dynamic-option-controls` | Select, selección múltiple, casilla/opción agrupada o etiqueta de opción de solo lectura necesita opciones estáticas, asíncronas o dependientes. |
| `layout-containers-and-model-propagation` | Componer tarjetas, secciones de página, cuadrículas o formularios con pestañas. |
| `native-dom-groups-and-events` | Un nodo necesita atributos HTML, CSS en línea, manejadores de eventos DOM o atributos data-* reactivos. |
| `content-slots-and-react-nodes` | Rellenar hijos, etiquetas, celdas de tabla, pestañas, opciones, tooltips o contenido de pie con texto simple, números, elementos React o nodos de página anidados. |
| `scenario-specific-style-hooks` | Una entrada necesita etiquetas de prefijo/sufijo o iconos incrustados, u otro estilo visual data-hx-* específico de escenario. |
| `upload-format-and-datetime-fields` | Recoger archivos, números/enteros/fechas y horas formateados o valores de calendario. |
| `grid-layout-containers` | Elegir cómo se colocan los hijos dentro de contenedores basados en cuadrícula (HxGrid, cuerpo de panel, cuerpo de pestaña, tabla y los contenedores no-grid). |
| `grid-column-span-defaults` | Colocar hijos dentro de una cuadrícula, un cuerpo de panel, un cuerpo de pestañas o la raíz de cuadrícula de página. |
| `layout-spacing-and-extension` | Elegir valores de margen/relleno/separación, anular espaciado exacto o ampliar el sistema de tokens/ranuras preestablecido sin romper la maquetación. |
| `grid-rows-columns-and-cell-placement` | Colocar celdas en filas/columnas específicas de la cuadrícula, abarcar filas o fijar filas/columnas de maquetación que colapsan o se desbordan. |
| `plain-text-props-not-label-nodes` | Pasar texto estático a props de componente que aceptan contenido de página, o establecer encabezados de panel/pestañas, placeholders, mensajes y claves de tabla/paginación. |
| `table-row-actions-and-row-height` | Poner acciones o botones dentro de celdas de cuerpo de tabla, usar contenido personalizado de pie o querer filas de tabla más altas. |
| `tabs-header-plain-text` | Definir encabezados de pestaña, especialmente con iconos o etiquetas personalizadas. |
| `reactive-model-reads-and-repaint` | Mutar un modelo reactivo desde manejadores de eventos, alternar indicadores que afectan a otros campos o mostrar un valor derivado de un campo del modelo. |
| `explicit-vertical-padding` | Añadir relleno o espaciado vertical a un contenedor flex/grid/box/panel/actions u otro nodo HX. |
| `actions-popup-width` | Usar un desplegable de acciones como hijo independiente de un contenedor de bloque (box, cuerpo de panel en bloque, flujo de bloque de página) en lugar de dentro de una fila flex. |
| `page-visual-composition` | Componer una página realista o una vitrina para que se vea como una pantalla de producto en lugar de un banco de pruebas de componentes. |
| `layout-tokens-and-component-metrics` | Elegir tamaños predeterminados, separaciones, rellenos, alturas de fila/encabezado, anchos de popup y alineación para páginas reales. |
| `ero-model-path-and-array-gotchas` | Enlazar y mutar modelos reactivos ERO, suscribirse a cambios y trabajar con arrays o rutas anidadas. |
| `page-initializer-and-states` | Arrancar una página que necesita autorización, parámetros de página o un modelo asíncrono antes de renderizar, y manejar estados de carga/error en el límite de la página. |
| `runtime-validation-and-render-config` | Validar un árbol generado, montar una página en una aplicación o alternar la validación de página y la orientación de IA en desarrollo o producción. |
| `host-settings-and-extension-apis` | Configurar valores predeterminados de HX globalmente, envolver la aplicación anfitriona con HxRoot o construir componentes React/host y nodos personalizados con hooks y utilidades exportados. |
| `panel-layout-and-collapse` | Construir secciones plegables o contenedores tipo tarjeta con HxPanel. |
| `tabs-layout-and-body-container` | Componer páginas con pestañas y controlar el dimensionamiento y la maquetación del encabezado/cuerpo de pestaña. |
| `table-layout-metrics-and-columns` | Ajustar dimensiones de tabla, anchos de columna, desplazamiento, encabezados, índice de fila o maquetación de pie. |
| `form-control-sizing-and-commit` | Maquetar formularios y ajustar el dimensionamiento de entrada/select/fecha y hora/casilla/opción, placeholders y momento de confirmación. |
| `overlay-and-popup-sizing` | Dimensionar diálogos, drawers, alertas, toasts, popups de acciones/select y tooltips y manejar el foco de superposiciones. |
| `keyboard-and-focus-behavior` | Diseñar formularios, menús, pestañas, paginación o superposiciones con comportamiento de teclado y foco predecible. |
| `upload-io-and-validation` | Construir controles de subida de archivos con validación, progreso, reintento y vista previa. |
| `date-time-formats-and-calendars` | Construir campos de fecha, hora o fecha y hora con formatos, calendarios locales o validación. |
| `styling-tokens-slots-and-rtl` | Anular visuales de componentes, usar tokens o construir páginas compatibles con RTL/tema. |
| `enterprise-page-shell-and-breadcrumbs` | Diseñar una página empresarial interna que necesita título de página, navegación de migas de pan, paneles de contenido y cromo de página consistente. |
| `enterprise-layout-columns-and-panels` | Maquetar un formulario empresarial, página de detalle o panel de control con campos de 3 o 4 columnas y múltiples paneles agrupados. |
| `sticky-bottom-action-bar` | Una página de formulario, detalle o edición necesita acciones primarias y secundarias fijadas en la parte inferior del viewport o contenedor de desplazamiento. |
| `spec-or-chat-to-page-delivery-workflow` | Convertir una especificación escrita, una historia de usuario o una solicitud informal de chat en una página HX terminada: el manual de nivel superior que compone el otro flujo de trabajo y los patrones del DSL. |
| `audience-and-background-calibration` | Al inicio de cualquier conversación de diseño de página o asistencia de código, antes de hacer preguntas de requisitos o proponer una maquetación. |
| `spec-to-design-json-first` | Empezar una nueva página desde una especificación de producto, historia de usuario, descripción de captura de pantalla o contrato de API. |
| `design-discovery-qa` | Los requisitos son breves o ambiguos; pregunta antes de fijar el diseño de la página, la estructura JSON y la IU. |
| `loading-empty-error-no-permission-states` | Asegurar que una página maneja los estados de carga, vacío, error y sin permiso en lugar de solo el camino feliz. |
| `responsive-narrow-layout-without-breakpoints` | Hacer una página empresarial usable en hosts estrechos o incrustados cuando el DSL no tiene props de punto de interrupción. |
| `accessibility-labels-focus-keyboard` | Diseñar formularios, barras de herramientas, superposiciones y tablas que deban ser usables por teclado y tecnología de asistencia. |
| `destructive-confirmation-and-feedback` | Una página tiene acciones de eliminar, deshabilitar, restablecer, enviar u otras acciones arriesgadas que necesitan confirmación y retroalimentación clara de éxito/error. |
| `list-page-toolbar-filters-and-bulk-actions` | Construir una página empresarial de lista/tabla con filtros, ordenación, búsqueda, paginación, acciones de fila y eliminación masiva segura. |
| `visual-verification-loop` | Después de generar o editar una página, antes de decir al usuario que está terminada. |
| `i18n-setup-and-language-switching` | Construir una página que debe mostrar varios idiomas y permitir a los usuarios cambiar de idioma en tiempo de ejecución. |
| `theme-switching-and-built-in-skins` | Admitir pieles de tema claro, oscuro, siguiendo el sistema o personalizadas en una página de aplicación. |
| `custom-skin-token-overrides` | Crear un tema de marca, una piel personalizada o reestilizar una región de página sin escribir CSS específico del componente. |
| `realistic-showcase-story` | Construir una demo unificada o escenario de Storybook que ejercite todo el catálogo. |
| `escape-hatch-hxc-and-rc` | Un componente HX aún no tiene constructor semántico de página, o una página necesita un componente React estándar o etiqueta nativa dentro del árbol. |
| `custom-page-node-registration` | Un proyecto anfitrión necesita un tipo de nodo de página personalizado con su propia validación y renderizado más allá de hxc y rc. |
| `page-testing-and-verification` | Escribir pruebas unitarias, de integración o de humo de historias para páginas construidas con @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage informa de nodos inválidos o renderPage/renderRoot devuelve el elemento `<pre>` de error en lugar de la página. |
| `static-page-files-and-separated-functions` | Estructurar los archivos fuente de una página: mantener estáticos el layout, las funciones propias de la página y las llamadas remotas, separados por página. |

El `example` de cada patrón es una cadena de código compacta que muestra la combinación recomendada.

## De dónde viene el vocabulario

El directorio `ai/` es la capa orientada a la IA de `@hxbl/page`. Vive fuera de `src` porque no es runtime del paquete; la compilación lo escribe en `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (solo `vocabulary.json` se publica bajo `dist/ai/`). La raíz del paquete también incluye `AGENTS.md` y una sección `For AI agents` en el README que apunta al vocabulario.

| Ruta | Propósito |
| --- | --- |
| `ai/types.ts` | Contrato del manifiesto: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Ayudantes para entradas de tabla de campos opcionales y obligatorios. |
| `ai/registry.ts` | Registro de especificaciones (`registerNodeSpec`, `nodeSpecs`) que refleja el registro de nodos del runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Cuatro ejemplos completos de design JSON -> DSL. |
| `ai/spec/base.ts` | Bases de elementos y valores de tipo compartidos (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Descripciones de campos compartidos (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, props de tamaño/espaciado/celda, grupos DOM, tooltip, campos with-check y with-label). |
| `ai/spec/groups.ts` | Grupos de nombres de campos comunes compartidos para que cada nodo declare exactamente el bloque compartido que su componente acepta. |
| `ai/builder/std.ts` | `composeFields` y `markRequired` ensamblan la lista de campos de un nodo. |
| `ai/components/<name>/` | Un directorio por nodo: `fields.ts` es la tabla de campos mantenida a mano; `builder.ts` documenta y registra su `NodeSpec`; `index.ts` reexporta ambos. |
| `ai/components/index.ts` | Un espacio de nombres por nodo en el orden de registro del vocabulario. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Notas de autoría para la capa de IA (no se copia en `dist/`). |
| `AGENTS.md` | Guía de entrada del agente de IA en la raíz del paquete, incluida con el paquete. |

Cada nodo acepta tres tipos de campos:

- **Props de componente** — tablas de campos mantenidas a mano y revisadas como código, mantenidas en sincronía con los tipos de props del componente. Cuando una prop de componente cambia, actualiza su `fields.ts` en el mismo cambio.
- **Props compartidas de Hx y grupos DOM** — descritos una vez en `ai/spec/common.ts`; la tabla de campos del nodo lista qué nombres compartidos hereda mediante grupos.
- **Semántica de autoría** — escrita por nodo en `ai/components/<name>/builder.ts`: descripción, referencia de elemento, lista de fábricas, firma de llamada, notas y ejemplos ordenados.

`test/ai-spec.test.ts` afirma que la lista de campos de cada nodo cubre exactamente sus campos más las entradas compartidas —nada falta, nada sobra— y que obligatorio/opcional siguen siendo mutuamente excluyentes, cada base de elemento existe y cada patrón de uso está bien formado. `test/acceptance.test.ts` afirma que cada nodo tiene fixtures de constructor/renderizado, que cada campo rechaza un valor inválido con un error nombrado por el campo y que las props visuales/reactivas compartidas renderizan sus atributos de datos.


## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
