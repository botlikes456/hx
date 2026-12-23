# ¿Y si los datos fueran el estado, las páginas un DSL y todo el stack estuviera orientado a la IA?

*Sin copias de useState. Sin sincronización con useEffect. Sin cableado de useRef. Solo modelos reactivos, enlace automático, un DSL de páginas y un vocabulario que los agentes de IA pueden leer.*

*También publicado en [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Ya existen muchas bibliotecas de componentes de React. Algunas tienen un diseño precioso, otras tienen cientos de componentes, otras incluyen todas las primitivas de accesibilidad que puedas pedir. Añadir otra necesita una razón mejor que «las existentes no encajaban en nuestro gusto».

HX es nuestra respuesta a esa pregunta: **los datos son el estado y una página es un DSL.** Existe por una sola razón: **la mayoría de las bibliotecas de componentes de React dejan lo difícil a la aplicación.**

Te dan un botón, una entrada, una tabla y un diálogo. Después la aplicación tiene que decidir dónde viven los datos, cómo un campo de formulario llega a ellos, cómo un mensaje de validación llega al campo, cómo un botón deshabilitado sabe que el formulario es inválido, cómo una tabla y un formulario permanecen sincronizados y cómo evitar que todo se convierta en un montón de hooks `useState`, `onChange` y `useEffect`. Ese código de pegamento es donde la mayoría de las aplicaciones React empresariales pasan el tiempo, y donde viven la mayoría de sus errores.

HX toma posición sobre esa cuestión en lugar de dejarla abierta. No es solo un conjunto de widgets; es una pequeña pila de cuatro ideas conectadas:

1. **Modelo reactivo** — una capa de datos agnóstica de framework con eventos de cambio direccionados por ruta.
2. **Enlace automático** — los componentes leen y escriben el modelo mediante `$model` y `$field`.
3. **React sin estado** — el estado de negocio vive en el modelo, no en los componentes.
4. **DSLilize** — toda una página se puede describir como un árbol de datos legible.

Las cuatro ideas son la razón por la que existe la biblioteca. Todo lo demás se deriva de ellas, incluida la capa orientada a la IA: como una página es un árbol de datos con un vocabulario publicado y probado, un humano o un agente puede generarla y validarla contra el mismo contrato. También cambian cómo los equipos empresariales reparten el trabajo: un diseñador o analista de negocio puede describir una página en el mismo árbol que un programador más tarde profundiza en su sitio, sin reescribirla.

## El problema del código de pegamento

Aquí está el formulario React típico: el patrón que todo desarrollador de React ha escrito cien veces:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Empieza pequeño. Después añades una biblioteca de formularios para la validación, un store compartido para sincronizar dos paneles, un estado derivado o un `useEffect` para deshabilitar un botón cuando un campo está vacío, una copia de los datos de fila para la tabla y una acción de restablecimiento que debe recordar cada campo. Cada copia del estado es otro lugar donde el valor puede derivar.

Nada de esto es una crítica a React. El modelo de componente controlado de React es simple y predecible. Pero significa que cada biblioteca de componentes construida sobre él tiene que devolver a la aplicación el mismo problema de cableado.

HX lo resuelve en la capa de datos.

## 01 — Modelo reactivo

`@hxbl/data` es un modelo reactivo basado en proxy con **eventos de cambio direccionados por ruta**. Creas un objeto simple, lo envuelves con `reactive()` y lo mutas como JavaScript ordinario:

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

El evento lleva la ruta (`customer.name` o `items.[0].quantity`), el valor antiguo y el valor nuevo. Los comodines también funcionan: `customer.*` vigila todo el subárbol, `*` vigila todo. Los arrays también son reactivos, así que `push`, `splice`, `sort` y compañía emiten cambios.

En este nivel no hay estado de React involucrado. El modelo es un store mutable que se puede leer de forma síncrona desde cualquier lugar —un manejador de eventos, una función de validación, un servicio, una prueba— sin pedir a React el valor actual.

## 02 — Enlace automático

Los componentes se enlazan directamente a ese modelo:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

No hay par `value` / `onChange` que escribir. Escribir en la entrada escribe a través del proxy, y cada componente suscrito a esa ruta se actualiza, ya sea que esté junto a la entrada, en otra pestaña, en una celda de tabla o en una barra de herramientas que dependa de ella. No se necesita contexto compartido, bus de eventos ni re-renderizado del padre; la sincronización entre componentes se desprende del sistema de eventos del modelo.

`$model` también **se hereda por el árbol**. Establécelo una vez en un contenedor y los descendientes solo necesitan `$field`:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Los estados reactivos forman parte de la misma historia de enlace. `$visible`, `$disabled` y `$readonly` aceptan un booleano, una función o un monitor `{on, handle}` que se reevalúa cuando cambia la ruta vigilada. Un botón puede depender de que `customer.name` no esté vacío; un campo puede volverse de solo lectura cuando `order.locked` cambia. La validación se declara con `$check` y se ejecuta a través del mismo modelo reactivo.

El resultado es un modelo, un estilo de enlace y ninguna capa de cableado entre ellos.

## 03 — React sin estado

Esta es la idea que la gente suele malinterpretar, así que vale la pena ser preciso: **los datos son el estado**.

«React sin estado» no significa que una aplicación React no tenga estado en absoluto. Significa que **el estado de negocio no vive dentro del estado de los componentes**. El modelo lo posee. Los componentes son pequeños renderizadores que se suscriben a las rutas que muestran y escriben en las rutas que editan. Un `useState` de React se reserva para asuntos solo de IU como un popup abierto o una fila con hover.

Eso tiene consecuencias prácticas:

- Un formulario no mantiene una copia del registro que se está editando.
- Una tabla no mantiene una copia de las filas que renderiza.
- Una barra de herramientas no necesita props pasadas por cuatro capas solo para saber si el formulario es válido.
- El restablecimiento es una mutación del modelo, no un recorrido por el estado local de cada componente.

La biblioteca sigue usando React con normalidad: son componentes React 18/19 ordinarios, renderizados por React, con hooks y contextos donde la implementación los necesita. La diferencia es dónde se sitúa la fuente de verdad. El modelo de renderizado de React no cambia; los componentes se suscriben explícitamente a rutas y se actualizan solo cuando cambian las rutas que les importan.

Esto también hace que el modelo sea fácil de probar. Puedes mutarlo, llamar a un validador y afirmar sobre el resultado sin montar un árbol de componentes.

## 04 — DSLilize

Si los datos son el estado, la siguiente pregunta es natural: ¿por qué la propia página debe ser JSX cableado a mano?

HX incluye un segundo paquete, `@hxbl/page`, que describe una página como un **árbol legible de datos simples**. Una página se parece a la página:

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Los mismos nombres que ya conoces de la biblioteca de componentes —`$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change`— funcionan a nivel de árbol. Los constructores devuelven objetos simples y nunca renderizan nada por sí mismos. El runtime valida el árbol y lo renderiza a través de los mismos componentes reales de `@hxbl/components`.

«DSLilize» es el verbo que usamos para esto: convertir una página en una descripción legible y serializable. Sigue siendo TypeScript, sigue siendo comprobado por el compilador, sigue siendo React bajo el capó, pero la capa de composición son datos.

¿Por qué importa?

- **La página se lee como el resultado.** La maquetación, los campos, las tablas y las acciones son visibles en un único árbol indentado en lugar de estar dispersos por archivos de componentes.
- **Toda la página comparte un modelo.** El enlace, la validación, los estados reactivos y las acciones se heredan de la raíz.
- **Es inspeccionable como datos.** Como el árbol son objetos simples, las herramientas pueden recorrerlo, validarlo o generarlo.
- **Está diseñado para ser leído por herramientas.** Como el árbol son datos simples, se puede inspeccionar, validar, serializar o generar, incluido por un agente de IA. La siguiente sección explica cómo funciona.

No diríamos que toda aplicación deba escribir páginas como árboles. `@hxbl/components` sigue siendo una biblioteca de componentes de React normal, y el DSL tiene una vía de escape (`hxc` / `rc`) para cualquier componente de React o etiqueta nativa. Pero para páginas empresariales cargadas de formularios y tablas, describir la página como datos elimina otra capa de pegamento.

## Del diseñador o BA a producción, sin reescribir

Una de las transferencias más caras en un equipo de software empresarial ocurre entre las personas que entienden la página de negocio y las personas que la implementan.

Un analista de negocio o diseñador sabe qué debe contener la pantalla de pedidos: qué campos van juntos, cuáles son de solo lectura tras el envío, cómo se sitúa la tabla bajo el formulario, qué acción abre un diálogo de confirmación, qué mensaje de validación aparece cuando el nombre del cliente es demasiado corto. Lo expresan en un ticket, un marco de Figma, una hoja de cálculo o una reunión. Después un desarrollador lo traduce a React: árbol de componentes, estado, manejadores, validación, superposiciones. Los requisitos cambian, el marco de Figma cambia, el ticket se actualiza, y la implementación React se traduce de nuevo. Cada paso de traducción pierde detalle, y las personas que se preocupan por las reglas de negocio no pueden leer el código donde viven esas reglas.

HX cambia el medio de esa transferencia.

Como una página es un árbol simple de nodos documentados, un diseñador o BA puede describirla directamente —a mano, editando un artefacto JSON de diseño o con un asistente de IA que lee el vocabulario publicado. Trabajan con los mismos conceptos que usa la implementación: `flex.vertical`, `grid.c12`, `input` con `$label`, `table` con definiciones de columna, un `button` cuyo `$events` abre un diálogo. El resultado no es un mockup que haya que reescribir después. Es una descripción de página legible que ya expresa estructura, etiquetas, maquetación e intención de interacción.

Entonces el programador toma el mismo árbol y lo profundiza en su sitio:

- enlazar un `$model` raíz y añadir rutas `$field`;
- añadir validación `$check`, reglas `$visible` / `$disabled` / `$readonly` y monitores `$change`;
- adjuntar manejadores de eventos reales mediante `$events` y la API de `context` (`overlay`, `checks`, `language`, `theme`);
- reemplazar opciones de marcador con orígenes dinámicos, conectar la paginación, cablear superposiciones y toasts;
- añadir vías de escape `hxc` / `rc` donde se necesite un componente React personalizado.

Nada se descarta entre las dos etapas. El diff entre «la descripción del BA» y «la página de producción» es la propia lógica de negocio —enlaces, validación, manejadores, datos—, no una reescritura de un artefacto visual a un modelo de programación diferente. Un diseñador todavía puede leer el árbol cuando el programador ha terminado. Un BA puede revisar si la regla que pidió está realmente donde quería que estuviera. Cuando cambian los requisitos, el cambio ocurre en un lugar legible, y `validatePage(tree)` informa de errores estructurales con rutas de nodo exactas antes de que nadie abra un navegador.

Esta división del trabajo no trata de reemplazar diseñadores o desarrolladores. Los diseñadores siguen siendo dueños del diseño visual, los matices de interacción y los sistemas de diseño; los desarrolladores siguen siendo dueños de la arquitectura, el flujo de datos, el rendimiento y la calidad de producción. Lo que desaparece es la capa de traducción con pérdida entre «lo que la página significa» y «lo que la página es». El árbol de la página es ambas cosas. Esa es la parte que muchos equipos empresariales echaban de menos: una descripción compartida y ejecutable de la pantalla que sobrevive a la transferencia del lenguaje de negocio al código de producción.


## Orientado a la IA por diseño

Muchas bibliotecas están añadiendo ahora «soporte de IA» como un envoltorio fino: un prompt, una página de documentación, quizá un servidor MCP. HX trata a los agentes de IA como un consumidor de primera clase de la misma arquitectura, porque las cuatro ideas de arriba ya producen algo con lo que los agentes son inusualmente buenos: **un vocabulario finito y un árbol de datos que se puede validar antes de renderizar.**

La capa orientada a la IA se incluye dentro de `@hxbl/page` como un único activo JSON, exportado en `@hxbl/page/ai/vocabulary.json`. No es prosa de documentación generada a posteriori; es el contrato contra el que se comprueban las pruebas. Contiene:

- **`nodes`** — cada nodo de página y sus fábricas, campos, tipos, valores predeterminados, reglas de validación y reglas de contenido exactos.
- **`guide`** — cómo leer el árbol: forma de los nodos, grupos DOM, propagación de `$model`, plantillas de superposición y referencias.
- **`patterns`** — recetas con forma de tarea («cuando necesites X, combina nodos así»), incluido el flujo de trabajo de extremo a extremo desde una solicitud de usuario hasta una página verificada: calibrar la audiencia, hacer preguntas aclaratorias con valores predeterminados, escribir primero un JSON de diseño estructurado, derivar el modelo ERO y el árbol de páginas, cubrir estados de carga/vacío/error y accesibilidad, y luego verificar visualmente el resultado renderizado en un navegador.
- **`reference`** — material de consulta exacto: tokens, métricas de espaciado, reglas de cuadrícula, semántica de campos, reglas del modelo de datos, i18n, tematización, comportamiento del runtime y API nativas del host.
- **`page_examples`** — ejemplos completos que emparejan un JSON de diseño estructurado con el DSL de página validado para páginas de lista, detalle/edición, formulario de creación y panel de control.
- **`skill_materialization`** — orientación para convertir patrones y entradas de referencia en skills del proyecto anfitrión.

Junto a ello, el paquete incluye una lista de verificación `AGENTS.md` que indica al agente que lea primero el vocabulario, enumera los errores más fáciles de cometer (`gridColumnSpan` solo en hijos directos de la cuadrícula, objetos monitor para `$visible`/`$disabled` guiados por el modelo, reglas de `valueFormat` de fecha/hora, `hxc` frente a `rc`, etc.) y documenta cómo verificar una página.

¿Por qué funciona esto mejor que darle a un agente una gran biblioteca de componentes y esperar?

1. **La gramática es cerrada y explícita.** Un agente no tiene que adivinar si una prop es `paddingY` o `paddingT`, si un valor es un token o un número en píxeles, o qué atributos `data-hx-*` gestiona la biblioteca. El vocabulario enumera los campos aceptados y los valores válidos para cada nodo.
2. **Las páginas son serializables.** Como una página es un árbol de objetos simples, un agente puede producir un JSON de diseño estructurado, luego convertirlo en un árbol de página, validarlo y explicar sus decisiones. La forma en pantalla sigue siendo la forma en los datos.
3. **Los errores son estructurados, no excepciones.** `validatePage(tree)` devuelve un colector cuyo `.result()` produce `{valid, errors}`; `renderPage` / `renderRoot` renderizan una lista numerada `Path=..., Message=...` cuando un árbol es inválido en lugar de dejar al agente con una pantalla en blanco o una traza de pila. La validación está activada por defecto fuera de producción y se puede alternar explícitamente.
4. **El runtime redirige a los agentes a la fuente de verdad.** Cada validación o renderizado registra un mensaje de orientación solo para desarrollo que apunta al vocabulario y a la guía del agente (configurable mediante `configHxPageAiGuidance`), de modo que un agente puede descubrir el contrato desde una página que falla en lugar de buscar en internet.
5. **El vocabulario se prueba, no es aspiracional.** `test/ai-spec.test.ts` afirma que las tablas de campos, los campos compartidos y los grupos DOM permanecen sincronizados con los nodos del runtime, y que cada patrón está bien formado. El estándar de aceptación es explícito: un agente debe poder usar cada nodo correctamente, descubrir capacidades nativas, maquetar páginas sin prueba y error, y seguir el flujo de entrega solo con `vocabulary.json`.

El enlace funciona en la misma dirección. `$model` y `$field` son cadenas que llevan rutas dentro de un objeto simple (`order.customer`, `items.[0].quantity`), así que un agente puede leer y escribir el mismo modelo con operaciones JSON ordinarias, y cada componente enlazado a una ruta se actualiza solo. El vocabulario compartido entre `@hxbl/components`, `@hxbl/data` y `@hxbl/page` significa que un agente aprende las reglas una vez y las aplica por igual a entradas, tablas, selectores, contenedores de maquetación y superposiciones.

Esto no significa que las páginas de HX estén «generadas por IA» o que un agente reemplace al desarrollador. Significa que la biblioteca expone un contrato legible por máquina, validación determinista y un pequeño conjunto de primitivas componibles en lugar de ocultar comportamiento detrás de convenciones implícitas de componentes. Eso también es útil para humanos que leen un código desconocido: el mismo vocabulario que permite a un agente construir una página correctamente es lo que hace que el árbol de la página sea legible para un nuevo compañero de equipo.


## Estilizar sin pelear

El estado de React no es el único lugar donde las bibliotecas de componentes crean fricción. La estilización es el otro.

HX no usa CSS-in-JS. Los componentes renderizan DOM simple y exponen su superficie de estilización mediante atributos `data-hx-*`:

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

El estado como hover, focus, active, disabled y checked también es un atributo, por lo que CSS reacciona al estado de forma nativa: la misma regla cubre el foco con ratón y el foco con teclado.

Dos decisiones más hacen que las anulaciones sean aburridas:

- **Propiedades personalizadas de ranura.** Cada valor visual es una propiedad personalizada `--hx-*`. Volver a estilizar normalmente significa redefinir un token o una ranura (`--hx-button-font-family`, `--hx-bg-color-this-default`) en lugar de pelear con una cadena de especificidad.
- **Una capa de cascada.** Cada hoja de estilos de HX vive en `@layer hx`. El CSS de aplicación sin capa siempre gana independientemente de la especificidad: sin `!important`, sin trucos de `:where()`, sin carrera de armamentos generada por el código.

La biblioteca también restablece solo lo que posee: `box-sizing` y `position: relative` están con ámbito en `[data-hx-root]` / `[data-hx-portal-root]`, y el restablecimiento de `html` / `body` es opcional. Incrustar HX en una aplicación existente no puede cambiar silenciosamente el modelo de caja de la página anfitriona.

Estas decisiones son parte de la API. Si prefieres props `sx` y objetos de estilo en tiempo de ejecución, HX se sentirá opinado y de bajo nivel. Si prefieres CSS predecible que puedes leer en las herramientas de desarrollo, se sentirá como un alivio.

## Qué incluye

La pila incluye actualmente tres paquetes:

- **`@hxbl/data`** — el modelo reactivo con eventos de cambio direccionados por ruta y sin dependencias en tiempo de ejecución.
- **`@hxbl/components`** — componentes React: entradas y entradas formateadas, casillas de verificación y botones de opción, selects, un selector de fecha y hora multicalendario, botones y barras de acción, primitivas de maquetación, paneles, pestañas, tablas y paginación, superposiciones (diálogo, drawer, alerta, toast, popup), upload, tooltips, hooks y utilidades. Alrededor de 35 componentes, todos usando el mismo vocabulario de props, los mismos atributos `data-hx-*` y la misma capa de cascada.
- **`@hxbl/page`** — el DSL de páginas, la validación del runtime, los constructores de superposiciones y maquetación, más el vocabulario de IA.

Algunas características merecen mención especial:

- **Selector de fecha y hora multicalendario.** Más allá del calendario gregoriano, el selector admite proveedores de calendario como era japonesa, budista, chino, hebreo, etíope, islámico y persa, con encabezados, nombres de meses y manejo de eras por calendario. Cada proveedor se habilita explícitamente, y la navegación con teclado y con puntero comparte un único estado de resaltado, de modo que el ratón nunca tiene una ruta de interacción de la que carezca el teclado.
- **Tablas que se enlazan al modelo.** Los arrays de filas, las definiciones de columna y las celdas se enlazan mediante el mismo mecanismo `$field` que las entradas. Editar un campo en un formulario y mostrarlo en otro panel o tabla no necesita código de sincronización.
- **Tokens de diseño tipados.** Las props usan uniones de tokens (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) que se mapean 1:1 a propiedades personalizadas de CSS. Los valores de píxeles ad hoc van por `style`, no por la API de tokens.
- **Canales de eventos con ámbito de proveedor.** Popups, selects, selectores, upload y actions se comunican internamente mediante emisores de eventos con ámbito en lugar de elevar el estado a un proveedor raíz.

## Los compromisos

HX no es un reemplazo directo de una biblioteca de componentes controlados, y no intenta serlo. Adoptarlo significa adoptar sus opiniones:

- **El modelo es opinado.** HX incluye su propia capa de datos y su estilo de enlace. Si tu aplicación ya tiene un contenedor de estado que te encanta, HX no se enchufa a él como lo haría una biblioteca de formularios.
- **El modelo vive fuera del ciclo de renderizado de React.** Mutar el modelo no vuelve a renderizar el árbol por sí mismo; los componentes se suscriben a rutas explícitamente. Esto es lo que hace las actualizaciones dirigidas y la lógica comprobable, pero es un modelo mental diferente al de `useState`.
- **El CSS es parte de la API.** Volver a estilizar significa escribir CSS contra atributos documentados y propiedades personalizadas. No hay prop de estilización JavaScript a la que recurrir.
- **El ecosistema es joven.** HX está en la versión 0.1.x. La superficie de componentes es sustancial, pero la comunidad y las integraciones de terceros todavía se están formando.
- **Es una pila completa, no un paquete de widgets.** Las cuatro ideas son más útiles juntas que por separado. Si solo necesitas un botón, un ecosistema más grande puede ser la mejor opción.

La licencia también vale la pena leerla antes de adoptarlo: el uso no comercial está licenciado bajo términos MIT, mientras que el uso comercial requiere registro gratuito y certificación por proyecto. El registro comercial es gratuito; consulta el `LICENSE` del repositorio para los términos exactos.

## ¿Para quién es?

HX está construido para equipos que escriben aplicaciones internas intensivas en datos en React: gestión de pedidos, formularios de back-office, tablas configurables, flujos de varios pasos y páginas que combinan un modelo, validación, acciones y superposiciones. También es un experimento sobre cómo se ve una biblioteca de componentes cuando la capa de datos, el contrato de enlace y la descripción de página se diseñan juntos en lugar de añadirse a posteriori en tres bibliotecas separadas.

También es para equipos donde diseñadores, analistas de negocio y desarrolladores tienen que trabajar en la misma página empresarial: el árbol de la página es legible por los tres, y el desarrollador puede profundizar lo que el BA o el diseñador describió en lugar de empezar de nuevo desde una captura de pantalla.

Si alguna vez has copiado un registro en el estado de React solo para que un formulario pudiera editarlo, escrito un `useEffect` para deshabilitar un botón según un campo, o peleado con `!important` para reestilizar un componente de terceros, HX merece un vistazo.

## Enlaces

- **Página de inicio:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentación:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (componentes):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL de páginas):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```

