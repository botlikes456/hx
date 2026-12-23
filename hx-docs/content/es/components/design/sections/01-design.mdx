# Diseño de componentes

Esta página trata sobre cómo se **implementa como código** `@hxbl/components` —los patrones recurrentes detrás de cada componente— y las ventajas que aportan esos patrones. No trata sobre diseño visual (consulta [Common Concepts](/components/common) para los tokens de estilo y la referencia de [Data-Attributes](/components/data-attributes)). Cuando veas las nueve ideas siguientes, los ~35 componentes se sentirán como un solo sistema en lugar de un montón de widgets.

---

## 1. Tipos de props componibles — una API en todas partes

Los componentes nunca redefinen dos veces el mismo concepto. Un pequeño conjunto de interfaces compartidas se compone en `src/types/`:

- `HxStdProps` = `$visible` + props de cambio; `HxEditProps` añade `$disabled`; `HxEditSingleFieldProps` añade `$model`/`$field`.
- Los componentes que solo *pueden* llevar un modelo usan `HxComponentMightHaveDataProps` (`$model` opcional) o `HxComponentMightHaveDataSingleFieldProps` (`$model` + `$field` opcionales) en lugar de declarar las props en línea; los contenedores de maquetación (box/flex/grid/panel/tabs), label, button, separator, actions y las props de paso de tooltip/toast componen todos estos.
- `HxCommonProps<ExDAT, T>` agrupa las props de ancho/alto, relleno/margen, borde, celda flex y celda grid **además** de una firma de índice de paso `data-hx-*` tipada. Cada componente declara qué atributos `data-hx-*` posee en una unión `Excluded…DataAttrNames` y la pasa como `ExDAT`, de modo que los atributos que escribe él mismo no forman parte de sus props públicas.
- El tamaño usa uniones de tokens estrictas (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) que se mapean 1:1 a los tokens de diseño. Las longitudes CSS sin procesar van por `style`, no por estas props.

**Ventaja: aprende una vez, úsalo en todas partes.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` significan lo mismo en cada componente. Los equipos dejan de releer tablas de props y empiezan a predecir las API. Las anulaciones y adiciones aterrizan en la firma de índice tipada `data-hx-*`, por lo que los componentes siguen abiertos a extensión sin ampliar su propia superficie de props.

## 2. Estilización mediante atributos de datos — sin CSS-in-JS

Los componentes renderizan DOM simple y escriben atributos `data-hx-*` como su superficie de estilo/estado:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- El **marcador de tipo** del componente (`data-hx-button`, `data-hx-label`, …) siempre está en el elemento raíz: un selector estable en el que el CSS basa cada regla.
- El estado (hover, active, focus, disabled, checked, …) también es un atributo, por lo que **el CSS reacciona al estado de forma nativa**: sin malabarismos de clases JavaScript ni comparación de estilos en línea.
- El mapeo de props a atributos está centralizado en un `HxDataPropToAttrValueComputer` por componente (consulta [Utilities](/components/utilities)); `DOMUtils.exposePropsToDOM()` ejecuta el ordenador, **recorta las props que consumió** (`trimOffKeys`) para que nunca se filtren al DOM, y luego esparce el resto. Los valores de atributo pueden ser funciones de `($model, context)`, y se normalizan (`true` → `''`, `false`/`null` → atributo ausente).

**Ventaja: estilización sin JS.** No hay tiempo de ejecución de CSS-in-JS en el bundle, ni comparación de etiquetas de estilo en cada cambio de estado, ni adivinación de especificidad en el código de la aplicación: los consumidores apuntan directamente a `[data-hx-button][data-hx-color="danger"]`. Como el estado vive en el atributo, la misma regla CSS cubre tanto el foco de ratón como el de teclado.

## 3. Variables de ranura + capa de cascada — anula sin pelear

Cada elemento en los árboles hx deriva su estilización de **propiedades personalizadas de ranura** (`--hx-*-this` / `--hx-*-this-default`):

- Las reglas compartidas en `src/styles/common/` consumen las ranuras; los módulos por componente en `src/styles/components/<name>/` proporcionan los valores predeterminados de las ranuras.
- Para anular un aspecto de un componente, estableces **una ranura** (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) en lugar de reestilizar los internos.

Todas las hojas de estilos hx se importan en la capa de cascada `hx` (`@layer hx`). Por lo tanto, el CSS de aplicación sin capa **siempre gana a las reglas de hx independientemente de la especificidad**: sin `!important`, sin gimnasia de `:where()` (consulta [Common](/components/common#cascade-layer)).

**Ventaja: los consumidores ganan por defecto.** Una regla de una línea sin capa cambia el aspecto de todo un componente. También evita que la biblioteca pelee con el anfitrión: tu marcado, tu tema, tu última palabra.

## 4. Tokens de diseño como única escala

Todo el espaciado, dimensionamiento, color y tipografía provienen de módulos de tokens por categoría en `src/styles/variables/` (consulta [Common](/components/common#styling-convention)). Como las uniones de props se mapean directamente a tokens, `paddingX="md"` y `--hx-padding-x-…` son el mismo lenguaje.

**Ventaja: un ritmo consistente y un cambio de tema.** Volver a estilizar es un intercambio de tokens, no una cruzada componente por componente, y los componentes nunca pueden derivar hacia valores de píxeles ad hoc.

## 5. Enlace reactivo — `$model` / `$field`

Los componentes aptos para formularios se enlazan en lectura/escritura mediante el sistema reactivo `ERO`, y `$model` **se propaga automáticamente a los hijos** (`DOMUtils.interposeToChildren()`), así que lo estableces una vez en el contenedor de nivel superior. `$visible` / `$disabled` / `$readonly` aceptan un booleano, una función evaluada al montar / al volver a renderizar el padre, o un monitor `{on, handle}` que se vuelve a ejecutar cuando cambia la ruta vigilada; los manejadores de eventos reenviados reciben `(event, model, context)`.

Si el `$field` de un contenedor se resuelve a `null`/`undefined`, `resolveChildModel` escribe `{}` en esa ranura durante el renderizado para que los hijos reciban un modelo escribible. La escritura es silenciosa (`mute-all`) porque ocurre durante el renderizado.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

El primer renderizado convierte `form.profile` en `{}`; escribir escribe `form.profile.name`. No se emite ningún evento de cambio por la materialización. Borrar la ranura (`ERO.setValue(form, 'profile', null)`) la vuelve a materializar en el siguiente renderizado.

Solo se materializan objetos: una clave numérica es una cadena en tiempo de ejecución, por lo que `[]` no se puede inferir. `resolveChildModel` es, por tanto, solo para objetos: los componentes Hx actuales solo propagan `$model` de objetos, mientras que los componentes hoja como `HxMCheckbox` enlazan **valores** de array directamente. Los contenedores y componentes de terceros no deben usarlo para una ranura de array; crearía `{}`. `HxObject` también rechaza los arrays como `$model` a nivel de tipos.

**Ventaja: sin prop drilling, sin tuberías de estado derivado.** Un formulario grande declara su `$model` una vez; los subcampos hacen su propio `$field`. La visibilidad/deshabilitado que depende de datos se expresa como un monitor `{on, handle}`, no como sincronización de estado ad hoc con `useEffect`.

## 6. Configuración global leída en tiempo de renderizado

Cada grupo de componentes expone una función `configHx*()`. Los valores predeterminados viven a nivel de módulo y se **leen en tiempo de renderizado** (no se capturan en cierres), por lo que la configuración se aplica globalmente e inmediatamente; una prop explícita siempre gana.

**Ventaja: valores predeterminados a nivel de biblioteca, anulaciones a nivel de aplicación, cero dolor de migración.** Puedes enviar los mismos valores predeterminados de componentes a cada consumidor, y un consumidor aún puede ajustar una sola instancia sin tocar la configuración.

## 7. Bus de eventos con ámbito de proveedor

Los popups, select, datetime-picker, actions y upload se comunican a través de su árbol interno mediante instancias de `EventEmitter` con ámbito de proveedor (los nombres de canal `EvtHx*`), en lugar de elevar el estado a una raíz compartida o forzar devoluciones de llamada de props por cada capa.

**Ventaja: internos desacoplados, re-renderizado selectivo.** Un popup abierto puede empujar eventos de foco/hover/selección a su hijo sin volver a renderizar todo el árbol de la página; el padre permanece tranquilo porque nada global cambió.

## 8. Restablecimientos seguros para incrustar

La biblioteca solo restablece lo que posee: `box-sizing` y `position: relative` se aplican solo dentro de los subárboles `[data-hx-root]` / `[data-hx-portal-root]`, y el restablecimiento de `html`/`body` es opcional mediante `data-hx-reset-styles` (consulta [Common](/components/common#global-reset)).

**Ventaja: integración directa sin romper la página anfitriona.** Incrustar componentes hx en una aplicación existente no puede destrozar el modelo de caja del anfitrión, y la capa de cascada evita que los estilos hx superen a los de la propia aplicación.

## 9. Teclado y puntero comparten un estado

Los popups enfocables dirigen la cuadrícula con un único resaltado: el foco real vive en el contenedor, las celdas son marcas visuales, y el hover del ratón alimenta el mismo resaltado (hover-follow). Consulta [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Ventaja: paridad de accesibilidad casi gratis.** La ruta de teclado y la ruta del ratón no pueden divergir, porque son el mismo estado.

---

## Compromisos

- **El CSS es parte de la API.** La tematización y la anulación requieren escribir CSS contra selectores de atributo; no hay una prop `sx` amigable con JS a la que recurrir.
- **Atributos en el DOM.** La superficie `data-hx-*` es visible en las herramientas de desarrollo y añade unos pocos bytes por elemento: el coste de mantener la estilización en CSS puro.
- **Disciplina para mantener los selectores con ámbito.** Solo funciona porque los componentes aceptan escribir su marcador de tipo en la raíz y registrar sus atributos propios en la lista de exclusión; un componente que rompe ese contrato filtra silenciosamente rarezas de estilización.

En conjunto, estas son las propiedades que se acumulan a lo largo de la vida de una biblioteca: **consistencia por construcción, tematización por tokens, anulación por CSS simple, enlace por un único modelo e internos que solo vuelven a renderizar lo que cambió.**

