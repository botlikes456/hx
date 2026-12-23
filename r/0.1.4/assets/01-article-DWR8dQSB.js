import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# ¿Y si los datos fueran el estado, las páginas un DSL y todo el stack estuviera orientado a la IA?

*Sin copias de useState. Sin sincronización con useEffect. Sin cableado de useRef. Solo modelos reactivos, enlace automático, un DSL de páginas y un vocabulario que los agentes de IA pueden leer.*

*También publicado en [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Ya existen muchas bibliotecas de componentes de React. Algunas tienen un diseño precioso, otras tienen cientos de componentes, otras incluyen todas las primitivas de accesibilidad que puedas pedir. Añadir otra necesita una razón mejor que «las existentes no encajaban en nuestro gusto».

HX es nuestra respuesta a esa pregunta: **los datos son el estado y una página es un DSL.** Existe por una sola razón: **la mayoría de las bibliotecas de componentes de React dejan lo difícil a la aplicación.**

Te dan un botón, una entrada, una tabla y un diálogo. Después la aplicación tiene que decidir dónde viven los datos, cómo un campo de formulario llega a ellos, cómo un mensaje de validación llega al campo, cómo un botón deshabilitado sabe que el formulario es inválido, cómo una tabla y un formulario permanecen sincronizados y cómo evitar que todo se convierta en un montón de hooks \`useState\`, \`onChange\` y \`useEffect\`. Ese código de pegamento es donde la mayoría de las aplicaciones React empresariales pasan el tiempo, y donde viven la mayoría de sus errores.

HX toma posición sobre esa cuestión en lugar de dejarla abierta. No es solo un conjunto de widgets; es una pequeña pila de cuatro ideas conectadas:

1. **Modelo reactivo** — una capa de datos agnóstica de framework con eventos de cambio direccionados por ruta.
2. **Enlace automático** — los componentes leen y escriben el modelo mediante \`$model\` y \`$field\`.
3. **React sin estado** — el estado de negocio vive en el modelo, no en los componentes.
4. **DSLilize** — toda una página se puede describir como un árbol de datos legible.

Las cuatro ideas son la razón por la que existe la biblioteca. Todo lo demás se deriva de ellas, incluida la capa orientada a la IA: como una página es un árbol de datos con un vocabulario publicado y probado, un humano o un agente puede generarla y validarla contra el mismo contrato. También cambian cómo los equipos empresariales reparten el trabajo: un diseñador o analista de negocio puede describir una página en el mismo árbol que un programador más tarde profundiza en su sitio, sin reescribirla.

## El problema del código de pegamento

Aquí está el formulario React típico: el patrón que todo desarrollador de React ha escrito cien veces:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

Empieza pequeño. Después añades una biblioteca de formularios para la validación, un store compartido para sincronizar dos paneles, un estado derivado o un \`useEffect\` para deshabilitar un botón cuando un campo está vacío, una copia de los datos de fila para la tabla y una acción de restablecimiento que debe recordar cada campo. Cada copia del estado es otro lugar donde el valor puede derivar.

Nada de esto es una crítica a React. El modelo de componente controlado de React es simple y predecible. Pero significa que cada biblioteca de componentes construida sobre él tiene que devolver a la aplicación el mismo problema de cableado.

HX lo resuelve en la capa de datos.

## 01 — Modelo reactivo

\`@hxbl/data\` es un modelo reactivo basado en proxy con **eventos de cambio direccionados por ruta**. Creas un objeto simple, lo envuelves con \`reactive()\` y lo mutas como JavaScript ordinario:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

El evento lleva la ruta (\`customer.name\` o \`items.[0].quantity\`), el valor antiguo y el valor nuevo. Los comodines también funcionan: \`customer.*\` vigila todo el subárbol, \`*\` vigila todo. Los arrays también son reactivos, así que \`push\`, \`splice\`, \`sort\` y compañía emiten cambios.

En este nivel no hay estado de React involucrado. El modelo es un store mutable que se puede leer de forma síncrona desde cualquier lugar —un manejador de eventos, una función de validación, un servicio, una prueba— sin pedir a React el valor actual.

## 02 — Enlace automático

Los componentes se enlazan directamente a ese modelo:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

No hay par \`value\` / \`onChange\` que escribir. Escribir en la entrada escribe a través del proxy, y cada componente suscrito a esa ruta se actualiza, ya sea que esté junto a la entrada, en otra pestaña, en una celda de tabla o en una barra de herramientas que dependa de ella. No se necesita contexto compartido, bus de eventos ni re-renderizado del padre; la sincronización entre componentes se desprende del sistema de eventos del modelo.

\`$model\` también **se hereda por el árbol**. Establécelo una vez en un contenedor y los descendientes solo necesitan \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

Los estados reactivos forman parte de la misma historia de enlace. \`$visible\`, \`$disabled\` y \`$readonly\` aceptan un booleano, una función o un monitor \`{on, handle}\` que se reevalúa cuando cambia la ruta vigilada. Un botón puede depender de que \`customer.name\` no esté vacío; un campo puede volverse de solo lectura cuando \`order.locked\` cambia. La validación se declara con \`$check\` y se ejecuta a través del mismo modelo reactivo.

El resultado es un modelo, un estilo de enlace y ninguna capa de cableado entre ellos.

## 03 — React sin estado

Esta es la idea que la gente suele malinterpretar, así que vale la pena ser preciso: **los datos son el estado**.

«React sin estado» no significa que una aplicación React no tenga estado en absoluto. Significa que **el estado de negocio no vive dentro del estado de los componentes**. El modelo lo posee. Los componentes son pequeños renderizadores que se suscriben a las rutas que muestran y escriben en las rutas que editan. Un \`useState\` de React se reserva para asuntos solo de IU como un popup abierto o una fila con hover.

Eso tiene consecuencias prácticas:

- Un formulario no mantiene una copia del registro que se está editando.
- Una tabla no mantiene una copia de las filas que renderiza.
- Una barra de herramientas no necesita props pasadas por cuatro capas solo para saber si el formulario es válido.
- El restablecimiento es una mutación del modelo, no un recorrido por el estado local de cada componente.

La biblioteca sigue usando React con normalidad: son componentes React 18/19 ordinarios, renderizados por React, con hooks y contextos donde la implementación los necesita. La diferencia es dónde se sitúa la fuente de verdad. El modelo de renderizado de React no cambia; los componentes se suscriben explícitamente a rutas y se actualizan solo cuando cambian las rutas que les importan.

Esto también hace que el modelo sea fácil de probar. Puedes mutarlo, llamar a un validador y afirmar sobre el resultado sin montar un árbol de componentes.

## 04 — DSLilize

Si los datos son el estado, la siguiente pregunta es natural: ¿por qué la propia página debe ser JSX cableado a mano?

HX incluye un segundo paquete, \`@hxbl/page\`, que describe una página como un **árbol legible de datos simples**. Una página se parece a la página:

\`\`\`ts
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
\`\`\`

Los mismos nombres que ya conoces de la biblioteca de componentes —\`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\`— funcionan a nivel de árbol. Los constructores devuelven objetos simples y nunca renderizan nada por sí mismos. El runtime valida el árbol y lo renderiza a través de los mismos componentes reales de \`@hxbl/components\`.

«DSLilize» es el verbo que usamos para esto: convertir una página en una descripción legible y serializable. Sigue siendo TypeScript, sigue siendo comprobado por el compilador, sigue siendo React bajo el capó, pero la capa de composición son datos.

¿Por qué importa?

- **La página se lee como el resultado.** La maquetación, los campos, las tablas y las acciones son visibles en un único árbol indentado en lugar de estar dispersos por archivos de componentes.
- **Toda la página comparte un modelo.** El enlace, la validación, los estados reactivos y las acciones se heredan de la raíz.
- **Es inspeccionable como datos.** Como el árbol son objetos simples, las herramientas pueden recorrerlo, validarlo o generarlo.
- **Está diseñado para ser leído por herramientas.** Como el árbol son datos simples, se puede inspeccionar, validar, serializar o generar, incluido por un agente de IA. La siguiente sección explica cómo funciona.

No diríamos que toda aplicación deba escribir páginas como árboles. \`@hxbl/components\` sigue siendo una biblioteca de componentes de React normal, y el DSL tiene una vía de escape (\`hxc\` / \`rc\`) para cualquier componente de React o etiqueta nativa. Pero para páginas empresariales cargadas de formularios y tablas, describir la página como datos elimina otra capa de pegamento.

## Del diseñador o BA a producción, sin reescribir

Una de las transferencias más caras en un equipo de software empresarial ocurre entre las personas que entienden la página de negocio y las personas que la implementan.

Un analista de negocio o diseñador sabe qué debe contener la pantalla de pedidos: qué campos van juntos, cuáles son de solo lectura tras el envío, cómo se sitúa la tabla bajo el formulario, qué acción abre un diálogo de confirmación, qué mensaje de validación aparece cuando el nombre del cliente es demasiado corto. Lo expresan en un ticket, un marco de Figma, una hoja de cálculo o una reunión. Después un desarrollador lo traduce a React: árbol de componentes, estado, manejadores, validación, superposiciones. Los requisitos cambian, el marco de Figma cambia, el ticket se actualiza, y la implementación React se traduce de nuevo. Cada paso de traducción pierde detalle, y las personas que se preocupan por las reglas de negocio no pueden leer el código donde viven esas reglas.

HX cambia el medio de esa transferencia.

Como una página es un árbol simple de nodos documentados, un diseñador o BA puede describirla directamente —a mano, editando un artefacto JSON de diseño o con un asistente de IA que lee el vocabulario publicado. Trabajan con los mismos conceptos que usa la implementación: \`flex.vertical\`, \`grid.c12\`, \`input\` con \`$label\`, \`table\` con definiciones de columna, un \`button\` cuyo \`$events\` abre un diálogo. El resultado no es un mockup que haya que reescribir después. Es una descripción de página legible que ya expresa estructura, etiquetas, maquetación e intención de interacción.

Entonces el programador toma el mismo árbol y lo profundiza en su sitio:

- enlazar un \`$model\` raíz y añadir rutas \`$field\`;
- añadir validación \`$check\`, reglas \`$visible\` / \`$disabled\` / \`$readonly\` y monitores \`$change\`;
- adjuntar manejadores de eventos reales mediante \`$events\` y la API de \`context\` (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- reemplazar opciones de marcador con orígenes dinámicos, conectar la paginación, cablear superposiciones y toasts;
- añadir vías de escape \`hxc\` / \`rc\` donde se necesite un componente React personalizado.

Nada se descarta entre las dos etapas. El diff entre «la descripción del BA» y «la página de producción» es la propia lógica de negocio —enlaces, validación, manejadores, datos—, no una reescritura de un artefacto visual a un modelo de programación diferente. Un diseñador todavía puede leer el árbol cuando el programador ha terminado. Un BA puede revisar si la regla que pidió está realmente donde quería que estuviera. Cuando cambian los requisitos, el cambio ocurre en un lugar legible, y \`validatePage(tree)\` informa de errores estructurales con rutas de nodo exactas antes de que nadie abra un navegador.

Esta división del trabajo no trata de reemplazar diseñadores o desarrolladores. Los diseñadores siguen siendo dueños del diseño visual, los matices de interacción y los sistemas de diseño; los desarrolladores siguen siendo dueños de la arquitectura, el flujo de datos, el rendimiento y la calidad de producción. Lo que desaparece es la capa de traducción con pérdida entre «lo que la página significa» y «lo que la página es». El árbol de la página es ambas cosas. Esa es la parte que muchos equipos empresariales echaban de menos: una descripción compartida y ejecutable de la pantalla que sobrevive a la transferencia del lenguaje de negocio al código de producción.


## Orientado a la IA por diseño

Muchas bibliotecas están añadiendo ahora «soporte de IA» como un envoltorio fino: un prompt, una página de documentación, quizá un servidor MCP. HX trata a los agentes de IA como un consumidor de primera clase de la misma arquitectura, porque las cuatro ideas de arriba ya producen algo con lo que los agentes son inusualmente buenos: **un vocabulario finito y un árbol de datos que se puede validar antes de renderizar.**

La capa orientada a la IA se incluye dentro de \`@hxbl/page\` como un único activo JSON, exportado en \`@hxbl/page/ai/vocabulary.json\`. No es prosa de documentación generada a posteriori; es el contrato contra el que se comprueban las pruebas. Contiene:

- **\`nodes\`** — cada nodo de página y sus fábricas, campos, tipos, valores predeterminados, reglas de validación y reglas de contenido exactos.
- **\`guide\`** — cómo leer el árbol: forma de los nodos, grupos DOM, propagación de \`$model\`, plantillas de superposición y referencias.
- **\`patterns\`** — recetas con forma de tarea («cuando necesites X, combina nodos así»), incluido el flujo de trabajo de extremo a extremo desde una solicitud de usuario hasta una página verificada: calibrar la audiencia, hacer preguntas aclaratorias con valores predeterminados, escribir primero un JSON de diseño estructurado, derivar el modelo ERO y el árbol de páginas, cubrir estados de carga/vacío/error y accesibilidad, y luego verificar visualmente el resultado renderizado en un navegador.
- **\`reference\`** — material de consulta exacto: tokens, métricas de espaciado, reglas de cuadrícula, semántica de campos, reglas del modelo de datos, i18n, tematización, comportamiento del runtime y API nativas del host.
- **\`page_examples\`** — ejemplos completos que emparejan un JSON de diseño estructurado con el DSL de página validado para páginas de lista, detalle/edición, formulario de creación y panel de control.
- **\`skill_materialization\`** — orientación para convertir patrones y entradas de referencia en skills del proyecto anfitrión.

Junto a ello, el paquete incluye una lista de verificación \`AGENTS.md\` que indica al agente que lea primero el vocabulario, enumera los errores más fáciles de cometer (\`gridColumnSpan\` solo en hijos directos de la cuadrícula, objetos monitor para \`$visible\`/\`$disabled\` guiados por el modelo, reglas de \`valueFormat\` de fecha/hora, \`hxc\` frente a \`rc\`, etc.) y documenta cómo verificar una página.

¿Por qué funciona esto mejor que darle a un agente una gran biblioteca de componentes y esperar?

1. **La gramática es cerrada y explícita.** Un agente no tiene que adivinar si una prop es \`paddingY\` o \`paddingT\`, si un valor es un token o un número en píxeles, o qué atributos \`data-hx-*\` gestiona la biblioteca. El vocabulario enumera los campos aceptados y los valores válidos para cada nodo.
2. **Las páginas son serializables.** Como una página es un árbol de objetos simples, un agente puede producir un JSON de diseño estructurado, luego convertirlo en un árbol de página, validarlo y explicar sus decisiones. La forma en pantalla sigue siendo la forma en los datos.
3. **Los errores son estructurados, no excepciones.** \`validatePage(tree)\` devuelve un colector cuyo \`.result()\` produce \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` renderizan una lista numerada \`Path=..., Message=...\` cuando un árbol es inválido en lugar de dejar al agente con una pantalla en blanco o una traza de pila. La validación está activada por defecto fuera de producción y se puede alternar explícitamente.
4. **El runtime redirige a los agentes a la fuente de verdad.** Cada validación o renderizado registra un mensaje de orientación solo para desarrollo que apunta al vocabulario y a la guía del agente (configurable mediante \`configHxPageAiGuidance\`), de modo que un agente puede descubrir el contrato desde una página que falla en lugar de buscar en internet.
5. **El vocabulario se prueba, no es aspiracional.** \`test/ai-spec.test.ts\` afirma que las tablas de campos, los campos compartidos y los grupos DOM permanecen sincronizados con los nodos del runtime, y que cada patrón está bien formado. El estándar de aceptación es explícito: un agente debe poder usar cada nodo correctamente, descubrir capacidades nativas, maquetar páginas sin prueba y error, y seguir el flujo de entrega solo con \`vocabulary.json\`.

El enlace funciona en la misma dirección. \`$model\` y \`$field\` son cadenas que llevan rutas dentro de un objeto simple (\`order.customer\`, \`items.[0].quantity\`), así que un agente puede leer y escribir el mismo modelo con operaciones JSON ordinarias, y cada componente enlazado a una ruta se actualiza solo. El vocabulario compartido entre \`@hxbl/components\`, \`@hxbl/data\` y \`@hxbl/page\` significa que un agente aprende las reglas una vez y las aplica por igual a entradas, tablas, selectores, contenedores de maquetación y superposiciones.

Esto no significa que las páginas de HX estén «generadas por IA» o que un agente reemplace al desarrollador. Significa que la biblioteca expone un contrato legible por máquina, validación determinista y un pequeño conjunto de primitivas componibles en lugar de ocultar comportamiento detrás de convenciones implícitas de componentes. Eso también es útil para humanos que leen un código desconocido: el mismo vocabulario que permite a un agente construir una página correctamente es lo que hace que el árbol de la página sea legible para un nuevo compañero de equipo.


## Estilizar sin pelear

El estado de React no es el único lugar donde las bibliotecas de componentes crean fricción. La estilización es el otro.

HX no usa CSS-in-JS. Los componentes renderizan DOM simple y exponen su superficie de estilización mediante atributos \`data-hx-*\`:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

El estado como hover, focus, active, disabled y checked también es un atributo, por lo que CSS reacciona al estado de forma nativa: la misma regla cubre el foco con ratón y el foco con teclado.

Dos decisiones más hacen que las anulaciones sean aburridas:

- **Propiedades personalizadas de ranura.** Cada valor visual es una propiedad personalizada \`--hx-*\`. Volver a estilizar normalmente significa redefinir un token o una ranura (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) en lugar de pelear con una cadena de especificidad.
- **Una capa de cascada.** Cada hoja de estilos de HX vive en \`@layer hx\`. El CSS de aplicación sin capa siempre gana independientemente de la especificidad: sin \`!important\`, sin trucos de \`:where()\`, sin carrera de armamentos generada por el código.

La biblioteca también restablece solo lo que posee: \`box-sizing\` y \`position: relative\` están con ámbito en \`[data-hx-root]\` / \`[data-hx-portal-root]\`, y el restablecimiento de \`html\` / \`body\` es opcional. Incrustar HX en una aplicación existente no puede cambiar silenciosamente el modelo de caja de la página anfitriona.

Estas decisiones son parte de la API. Si prefieres props \`sx\` y objetos de estilo en tiempo de ejecución, HX se sentirá opinado y de bajo nivel. Si prefieres CSS predecible que puedes leer en las herramientas de desarrollo, se sentirá como un alivio.

## Qué incluye

La pila incluye actualmente tres paquetes:

- **\`@hxbl/data\`** — el modelo reactivo con eventos de cambio direccionados por ruta y sin dependencias en tiempo de ejecución.
- **\`@hxbl/components\`** — componentes React: entradas y entradas formateadas, casillas de verificación y botones de opción, selects, un selector de fecha y hora multicalendario, botones y barras de acción, primitivas de maquetación, paneles, pestañas, tablas y paginación, superposiciones (diálogo, drawer, alerta, toast, popup), upload, tooltips, hooks y utilidades. Alrededor de 35 componentes, todos usando el mismo vocabulario de props, los mismos atributos \`data-hx-*\` y la misma capa de cascada.
- **\`@hxbl/page\`** — el DSL de páginas, la validación del runtime, los constructores de superposiciones y maquetación, más el vocabulario de IA.

Algunas características merecen mención especial:

- **Selector de fecha y hora multicalendario.** Más allá del calendario gregoriano, el selector admite proveedores de calendario como era japonesa, budista, chino, hebreo, etíope, islámico y persa, con encabezados, nombres de meses y manejo de eras por calendario. Cada proveedor se habilita explícitamente, y la navegación con teclado y con puntero comparte un único estado de resaltado, de modo que el ratón nunca tiene una ruta de interacción de la que carezca el teclado.
- **Tablas que se enlazan al modelo.** Los arrays de filas, las definiciones de columna y las celdas se enlazan mediante el mismo mecanismo \`$field\` que las entradas. Editar un campo en un formulario y mostrarlo en otro panel o tabla no necesita código de sincronización.
- **Tokens de diseño tipados.** Las props usan uniones de tokens (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) que se mapean 1:1 a propiedades personalizadas de CSS. Los valores de píxeles ad hoc van por \`style\`, no por la API de tokens.
- **Canales de eventos con ámbito de proveedor.** Popups, selects, selectores, upload y actions se comunican internamente mediante emisores de eventos con ámbito en lugar de elevar el estado a un proveedor raíz.

## Los compromisos

HX no es un reemplazo directo de una biblioteca de componentes controlados, y no intenta serlo. Adoptarlo significa adoptar sus opiniones:

- **El modelo es opinado.** HX incluye su propia capa de datos y su estilo de enlace. Si tu aplicación ya tiene un contenedor de estado que te encanta, HX no se enchufa a él como lo haría una biblioteca de formularios.
- **El modelo vive fuera del ciclo de renderizado de React.** Mutar el modelo no vuelve a renderizar el árbol por sí mismo; los componentes se suscriben a rutas explícitamente. Esto es lo que hace las actualizaciones dirigidas y la lógica comprobable, pero es un modelo mental diferente al de \`useState\`.
- **El CSS es parte de la API.** Volver a estilizar significa escribir CSS contra atributos documentados y propiedades personalizadas. No hay prop de estilización JavaScript a la que recurrir.
- **El ecosistema es joven.** HX está en la versión 0.1.x. La superficie de componentes es sustancial, pero la comunidad y las integraciones de terceros todavía se están formando.
- **Es una pila completa, no un paquete de widgets.** Las cuatro ideas son más útiles juntas que por separado. Si solo necesitas un botón, un ecosistema más grande puede ser la mejor opción.

La licencia también vale la pena leerla antes de adoptarlo: el uso no comercial está licenciado bajo términos MIT, mientras que el uso comercial requiere registro gratuito y certificación por proyecto. El registro comercial es gratuito; consulta el \`LICENSE\` del repositorio para los términos exactos.

## ¿Para quién es?

HX está construido para equipos que escriben aplicaciones internas intensivas en datos en React: gestión de pedidos, formularios de back-office, tablas configurables, flujos de varios pasos y páginas que combinan un modelo, validación, acciones y superposiciones. También es un experimento sobre cómo se ve una biblioteca de componentes cuando la capa de datos, el contrato de enlace y la descripción de página se diseñan juntos en lugar de añadirse a posteriori en tres bibliotecas separadas.

También es para equipos donde diseñadores, analistas de negocio y desarrolladores tienen que trabajar en la misma página empresarial: el árbol de la página es legible por los tres, y el desarrollador puede profundizar lo que el BA o el diseñador describió en lugar de empezar de nuevo desde una captura de pantalla.

Si alguna vez has copiado un registro en el estado de React solo para que un formulario pudiera editarlo, escrito un \`useEffect\` para deshabilitar un botón según un campo, o peleado con \`!important\` para reestilizar un componente de terceros, HX merece un vistazo.

## Enlaces

- **Página de inicio:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentación:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (componentes):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (DSL de páginas):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`

`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`y-si-los-datos-fueran-el-estado-las-páginas-un-dsl-y-todo-el-stack-estuviera-orientado-a-la-ia`,children:`¿Y si los datos fueran el estado, las páginas un DSL y todo el stack estuviera orientado a la IA?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`Sin copias de useState. Sin sincronización con useEffect. Sin cableado de useRef. Solo modelos reactivos, enlace automático, un DSL de páginas y un vocabulario que los agentes de IA pueden leer.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`También publicado en `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`Ya existen muchas bibliotecas de componentes de React. Algunas tienen un diseño precioso, otras tienen cientos de componentes, otras incluyen todas las primitivas de accesibilidad que puedas pedir. Añadir otra necesita una razón mejor que «las existentes no encajaban en nuestro gusto».`}),`
`,(0,t.jsxs)(n.p,{children:[`HX es nuestra respuesta a esa pregunta: `,(0,t.jsx)(n.strong,{children:`los datos son el estado y una página es un DSL.`}),` Existe por una sola razón: `,(0,t.jsx)(n.strong,{children:`la mayoría de las bibliotecas de componentes de React dejan lo difícil a la aplicación.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Te dan un botón, una entrada, una tabla y un diálogo. Después la aplicación tiene que decidir dónde viven los datos, cómo un campo de formulario llega a ellos, cómo un mensaje de validación llega al campo, cómo un botón deshabilitado sabe que el formulario es inválido, cómo una tabla y un formulario permanecen sincronizados y cómo evitar que todo se convierta en un montón de hooks `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),` y `,(0,t.jsx)(n.code,{children:`useEffect`}),`. Ese código de pegamento es donde la mayoría de las aplicaciones React empresariales pasan el tiempo, y donde viven la mayoría de sus errores.`]}),`
`,(0,t.jsx)(n.p,{children:`HX toma posición sobre esa cuestión en lugar de dejarla abierta. No es solo un conjunto de widgets; es una pequeña pila de cuatro ideas conectadas:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Modelo reactivo`}),` — una capa de datos agnóstica de framework con eventos de cambio direccionados por ruta.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Enlace automático`}),` — los componentes leen y escriben el modelo mediante `,(0,t.jsx)(n.code,{children:`$model`}),` y `,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React sin estado`}),` — el estado de negocio vive en el modelo, no en los componentes.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — toda una página se puede describir como un árbol de datos legible.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Las cuatro ideas son la razón por la que existe la biblioteca. Todo lo demás se deriva de ellas, incluida la capa orientada a la IA: como una página es un árbol de datos con un vocabulario publicado y probado, un humano o un agente puede generarla y validarla contra el mismo contrato. También cambian cómo los equipos empresariales reparten el trabajo: un diseñador o analista de negocio puede describir una página en el mismo árbol que un programador más tarde profundiza en su sitio, sin reescribirla.`}),`
`,(0,t.jsx)(n.h2,{id:`el-problema-del-código-de-pegamento`,children:`El problema del código de pegamento`}),`
`,(0,t.jsx)(n.p,{children:`Aquí está el formulario React típico: el patrón que todo desarrollador de React ha escrito cien veces:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Empieza pequeño. Después añades una biblioteca de formularios para la validación, un store compartido para sincronizar dos paneles, un estado derivado o un `,(0,t.jsx)(n.code,{children:`useEffect`}),` para deshabilitar un botón cuando un campo está vacío, una copia de los datos de fila para la tabla y una acción de restablecimiento que debe recordar cada campo. Cada copia del estado es otro lugar donde el valor puede derivar.`]}),`
`,(0,t.jsx)(n.p,{children:`Nada de esto es una crítica a React. El modelo de componente controlado de React es simple y predecible. Pero significa que cada biblioteca de componentes construida sobre él tiene que devolver a la aplicación el mismo problema de cableado.`}),`
`,(0,t.jsx)(n.p,{children:`HX lo resuelve en la capa de datos.`}),`
`,(0,t.jsx)(n.h2,{id:`01--modelo-reactivo`,children:`01 — Modelo reactivo`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` es un modelo reactivo basado en proxy con `,(0,t.jsx)(n.strong,{children:`eventos de cambio direccionados por ruta`}),`. Creas un objeto simple, lo envuelves con `,(0,t.jsx)(n.code,{children:`reactive()`}),` y lo mutas como JavaScript ordinario:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`El evento lleva la ruta (`,(0,t.jsx)(n.code,{children:`customer.name`}),` o `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), el valor antiguo y el valor nuevo. Los comodines también funcionan: `,(0,t.jsx)(n.code,{children:`customer.*`}),` vigila todo el subárbol, `,(0,t.jsx)(n.code,{children:`*`}),` vigila todo. Los arrays también son reactivos, así que `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` y compañía emiten cambios.`]}),`
`,(0,t.jsx)(n.p,{children:`En este nivel no hay estado de React involucrado. El modelo es un store mutable que se puede leer de forma síncrona desde cualquier lugar —un manejador de eventos, una función de validación, un servicio, una prueba— sin pedir a React el valor actual.`}),`
`,(0,t.jsx)(n.h2,{id:`02--enlace-automático`,children:`02 — Enlace automático`}),`
`,(0,t.jsx)(n.p,{children:`Los componentes se enlazan directamente a ese modelo:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`No hay par `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` que escribir. Escribir en la entrada escribe a través del proxy, y cada componente suscrito a esa ruta se actualiza, ya sea que esté junto a la entrada, en otra pestaña, en una celda de tabla o en una barra de herramientas que dependa de ella. No se necesita contexto compartido, bus de eventos ni re-renderizado del padre; la sincronización entre componentes se desprende del sistema de eventos del modelo.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` también `,(0,t.jsx)(n.strong,{children:`se hereda por el árbol`}),`. Establécelo una vez en un contenedor y los descendientes solo necesitan `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Los estados reactivos forman parte de la misma historia de enlace. `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` y `,(0,t.jsx)(n.code,{children:`$readonly`}),` aceptan un booleano, una función o un monitor `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` que se reevalúa cuando cambia la ruta vigilada. Un botón puede depender de que `,(0,t.jsx)(n.code,{children:`customer.name`}),` no esté vacío; un campo puede volverse de solo lectura cuando `,(0,t.jsx)(n.code,{children:`order.locked`}),` cambia. La validación se declara con `,(0,t.jsx)(n.code,{children:`$check`}),` y se ejecuta a través del mismo modelo reactivo.`]}),`
`,(0,t.jsx)(n.p,{children:`El resultado es un modelo, un estilo de enlace y ninguna capa de cableado entre ellos.`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-sin-estado`,children:`03 — React sin estado`}),`
`,(0,t.jsxs)(n.p,{children:[`Esta es la idea que la gente suele malinterpretar, así que vale la pena ser preciso: `,(0,t.jsx)(n.strong,{children:`los datos son el estado`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`«React sin estado» no significa que una aplicación React no tenga estado en absoluto. Significa que `,(0,t.jsx)(n.strong,{children:`el estado de negocio no vive dentro del estado de los componentes`}),`. El modelo lo posee. Los componentes son pequeños renderizadores que se suscriben a las rutas que muestran y escriben en las rutas que editan. Un `,(0,t.jsx)(n.code,{children:`useState`}),` de React se reserva para asuntos solo de IU como un popup abierto o una fila con hover.`]}),`
`,(0,t.jsx)(n.p,{children:`Eso tiene consecuencias prácticas:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`Un formulario no mantiene una copia del registro que se está editando.`}),`
`,(0,t.jsx)(n.li,{children:`Una tabla no mantiene una copia de las filas que renderiza.`}),`
`,(0,t.jsx)(n.li,{children:`Una barra de herramientas no necesita props pasadas por cuatro capas solo para saber si el formulario es válido.`}),`
`,(0,t.jsx)(n.li,{children:`El restablecimiento es una mutación del modelo, no un recorrido por el estado local de cada componente.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`La biblioteca sigue usando React con normalidad: son componentes React 18/19 ordinarios, renderizados por React, con hooks y contextos donde la implementación los necesita. La diferencia es dónde se sitúa la fuente de verdad. El modelo de renderizado de React no cambia; los componentes se suscriben explícitamente a rutas y se actualizan solo cuando cambian las rutas que les importan.`}),`
`,(0,t.jsx)(n.p,{children:`Esto también hace que el modelo sea fácil de probar. Puedes mutarlo, llamar a un validador y afirmar sobre el resultado sin montar un árbol de componentes.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`Si los datos son el estado, la siguiente pregunta es natural: ¿por qué la propia página debe ser JSX cableado a mano?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX incluye un segundo paquete, `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`, que describe una página como un `,(0,t.jsx)(n.strong,{children:`árbol legible de datos simples`}),`. Una página se parece a la página:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Los mismos nombres que ya conoces de la biblioteca de componentes —`,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),`— funcionan a nivel de árbol. Los constructores devuelven objetos simples y nunca renderizan nada por sí mismos. El runtime valida el árbol y lo renderiza a través de los mismos componentes reales de `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`.`]}),`
`,(0,t.jsx)(n.p,{children:`«DSLilize» es el verbo que usamos para esto: convertir una página en una descripción legible y serializable. Sigue siendo TypeScript, sigue siendo comprobado por el compilador, sigue siendo React bajo el capó, pero la capa de composición son datos.`}),`
`,(0,t.jsx)(n.p,{children:`¿Por qué importa?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`La página se lee como el resultado.`}),` La maquetación, los campos, las tablas y las acciones son visibles en un único árbol indentado en lugar de estar dispersos por archivos de componentes.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Toda la página comparte un modelo.`}),` El enlace, la validación, los estados reactivos y las acciones se heredan de la raíz.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Es inspeccionable como datos.`}),` Como el árbol son objetos simples, las herramientas pueden recorrerlo, validarlo o generarlo.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Está diseñado para ser leído por herramientas.`}),` Como el árbol son datos simples, se puede inspeccionar, validar, serializar o generar, incluido por un agente de IA. La siguiente sección explica cómo funciona.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`No diríamos que toda aplicación deba escribir páginas como árboles. `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` sigue siendo una biblioteca de componentes de React normal, y el DSL tiene una vía de escape (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) para cualquier componente de React o etiqueta nativa. Pero para páginas empresariales cargadas de formularios y tablas, describir la página como datos elimina otra capa de pegamento.`]}),`
`,(0,t.jsx)(n.h2,{id:`del-diseñador-o-ba-a-producción-sin-reescribir`,children:`Del diseñador o BA a producción, sin reescribir`}),`
`,(0,t.jsx)(n.p,{children:`Una de las transferencias más caras en un equipo de software empresarial ocurre entre las personas que entienden la página de negocio y las personas que la implementan.`}),`
`,(0,t.jsx)(n.p,{children:`Un analista de negocio o diseñador sabe qué debe contener la pantalla de pedidos: qué campos van juntos, cuáles son de solo lectura tras el envío, cómo se sitúa la tabla bajo el formulario, qué acción abre un diálogo de confirmación, qué mensaje de validación aparece cuando el nombre del cliente es demasiado corto. Lo expresan en un ticket, un marco de Figma, una hoja de cálculo o una reunión. Después un desarrollador lo traduce a React: árbol de componentes, estado, manejadores, validación, superposiciones. Los requisitos cambian, el marco de Figma cambia, el ticket se actualiza, y la implementación React se traduce de nuevo. Cada paso de traducción pierde detalle, y las personas que se preocupan por las reglas de negocio no pueden leer el código donde viven esas reglas.`}),`
`,(0,t.jsx)(n.p,{children:`HX cambia el medio de esa transferencia.`}),`
`,(0,t.jsxs)(n.p,{children:[`Como una página es un árbol simple de nodos documentados, un diseñador o BA puede describirla directamente —a mano, editando un artefacto JSON de diseño o con un asistente de IA que lee el vocabulario publicado. Trabajan con los mismos conceptos que usa la implementación: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` con `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` con definiciones de columna, un `,(0,t.jsx)(n.code,{children:`button`}),` cuyo `,(0,t.jsx)(n.code,{children:`$events`}),` abre un diálogo. El resultado no es un mockup que haya que reescribir después. Es una descripción de página legible que ya expresa estructura, etiquetas, maquetación e intención de interacción.`]}),`
`,(0,t.jsx)(n.p,{children:`Entonces el programador toma el mismo árbol y lo profundiza en su sitio:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`enlazar un `,(0,t.jsx)(n.code,{children:`$model`}),` raíz y añadir rutas `,(0,t.jsx)(n.code,{children:`$field`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`añadir validación `,(0,t.jsx)(n.code,{children:`$check`}),`, reglas `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` y monitores `,(0,t.jsx)(n.code,{children:`$change`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`adjuntar manejadores de eventos reales mediante `,(0,t.jsx)(n.code,{children:`$events`}),` y la API de `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`reemplazar opciones de marcador con orígenes dinámicos, conectar la paginación, cablear superposiciones y toasts;`}),`
`,(0,t.jsxs)(n.li,{children:[`añadir vías de escape `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` donde se necesite un componente React personalizado.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Nada se descarta entre las dos etapas. El diff entre «la descripción del BA» y «la página de producción» es la propia lógica de negocio —enlaces, validación, manejadores, datos—, no una reescritura de un artefacto visual a un modelo de programación diferente. Un diseñador todavía puede leer el árbol cuando el programador ha terminado. Un BA puede revisar si la regla que pidió está realmente donde quería que estuviera. Cuando cambian los requisitos, el cambio ocurre en un lugar legible, y `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` informa de errores estructurales con rutas de nodo exactas antes de que nadie abra un navegador.`]}),`
`,(0,t.jsx)(n.p,{children:`Esta división del trabajo no trata de reemplazar diseñadores o desarrolladores. Los diseñadores siguen siendo dueños del diseño visual, los matices de interacción y los sistemas de diseño; los desarrolladores siguen siendo dueños de la arquitectura, el flujo de datos, el rendimiento y la calidad de producción. Lo que desaparece es la capa de traducción con pérdida entre «lo que la página significa» y «lo que la página es». El árbol de la página es ambas cosas. Esa es la parte que muchos equipos empresariales echaban de menos: una descripción compartida y ejecutable de la pantalla que sobrevive a la transferencia del lenguaje de negocio al código de producción.`}),`
`,(0,t.jsx)(n.h2,{id:`orientado-a-la-ia-por-diseño`,children:`Orientado a la IA por diseño`}),`
`,(0,t.jsxs)(n.p,{children:[`Muchas bibliotecas están añadiendo ahora «soporte de IA» como un envoltorio fino: un prompt, una página de documentación, quizá un servidor MCP. HX trata a los agentes de IA como un consumidor de primera clase de la misma arquitectura, porque las cuatro ideas de arriba ya producen algo con lo que los agentes son inusualmente buenos: `,(0,t.jsx)(n.strong,{children:`un vocabulario finito y un árbol de datos que se puede validar antes de renderizar.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`La capa orientada a la IA se incluye dentro de `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` como un único activo JSON, exportado en `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. No es prosa de documentación generada a posteriori; es el contrato contra el que se comprueban las pruebas. Contiene:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — cada nodo de página y sus fábricas, campos, tipos, valores predeterminados, reglas de validación y reglas de contenido exactos.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — cómo leer el árbol: forma de los nodos, grupos DOM, propagación de `,(0,t.jsx)(n.code,{children:`$model`}),`, plantillas de superposición y referencias.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — recetas con forma de tarea («cuando necesites X, combina nodos así»), incluido el flujo de trabajo de extremo a extremo desde una solicitud de usuario hasta una página verificada: calibrar la audiencia, hacer preguntas aclaratorias con valores predeterminados, escribir primero un JSON de diseño estructurado, derivar el modelo ERO y el árbol de páginas, cubrir estados de carga/vacío/error y accesibilidad, y luego verificar visualmente el resultado renderizado en un navegador.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — material de consulta exacto: tokens, métricas de espaciado, reglas de cuadrícula, semántica de campos, reglas del modelo de datos, i18n, tematización, comportamiento del runtime y API nativas del host.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — ejemplos completos que emparejan un JSON de diseño estructurado con el DSL de página validado para páginas de lista, detalle/edición, formulario de creación y panel de control.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — orientación para convertir patrones y entradas de referencia en skills del proyecto anfitrión.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`Junto a ello, el paquete incluye una lista de verificación `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` que indica al agente que lea primero el vocabulario, enumera los errores más fáciles de cometer (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` solo en hijos directos de la cuadrícula, objetos monitor para `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` guiados por el modelo, reglas de `,(0,t.jsx)(n.code,{children:`valueFormat`}),` de fecha/hora, `,(0,t.jsx)(n.code,{children:`hxc`}),` frente a `,(0,t.jsx)(n.code,{children:`rc`}),`, etc.) y documenta cómo verificar una página.`]}),`
`,(0,t.jsx)(n.p,{children:`¿Por qué funciona esto mejor que darle a un agente una gran biblioteca de componentes y esperar?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`La gramática es cerrada y explícita.`}),` Un agente no tiene que adivinar si una prop es `,(0,t.jsx)(n.code,{children:`paddingY`}),` o `,(0,t.jsx)(n.code,{children:`paddingT`}),`, si un valor es un token o un número en píxeles, o qué atributos `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` gestiona la biblioteca. El vocabulario enumera los campos aceptados y los valores válidos para cada nodo.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Las páginas son serializables.`}),` Como una página es un árbol de objetos simples, un agente puede producir un JSON de diseño estructurado, luego convertirlo en un árbol de página, validarlo y explicar sus decisiones. La forma en pantalla sigue siendo la forma en los datos.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Los errores son estructurados, no excepciones.`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` devuelve un colector cuyo `,(0,t.jsx)(n.code,{children:`.result()`}),` produce `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` renderizan una lista numerada `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` cuando un árbol es inválido en lugar de dejar al agente con una pantalla en blanco o una traza de pila. La validación está activada por defecto fuera de producción y se puede alternar explícitamente.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El runtime redirige a los agentes a la fuente de verdad.`}),` Cada validación o renderizado registra un mensaje de orientación solo para desarrollo que apunta al vocabulario y a la guía del agente (configurable mediante `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`), de modo que un agente puede descubrir el contrato desde una página que falla en lugar de buscar en internet.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El vocabulario se prueba, no es aspiracional.`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` afirma que las tablas de campos, los campos compartidos y los grupos DOM permanecen sincronizados con los nodos del runtime, y que cada patrón está bien formado. El estándar de aceptación es explícito: un agente debe poder usar cada nodo correctamente, descubrir capacidades nativas, maquetar páginas sin prueba y error, y seguir el flujo de entrega solo con `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),`.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`El enlace funciona en la misma dirección. `,(0,t.jsx)(n.code,{children:`$model`}),` y `,(0,t.jsx)(n.code,{children:`$field`}),` son cadenas que llevan rutas dentro de un objeto simple (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`), así que un agente puede leer y escribir el mismo modelo con operaciones JSON ordinarias, y cada componente enlazado a una ruta se actualiza solo. El vocabulario compartido entre `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` y `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` significa que un agente aprende las reglas una vez y las aplica por igual a entradas, tablas, selectores, contenedores de maquetación y superposiciones.`]}),`
`,(0,t.jsx)(n.p,{children:`Esto no significa que las páginas de HX estén «generadas por IA» o que un agente reemplace al desarrollador. Significa que la biblioteca expone un contrato legible por máquina, validación determinista y un pequeño conjunto de primitivas componibles en lugar de ocultar comportamiento detrás de convenciones implícitas de componentes. Eso también es útil para humanos que leen un código desconocido: el mismo vocabulario que permite a un agente construir una página correctamente es lo que hace que el árbol de la página sea legible para un nuevo compañero de equipo.`}),`
`,(0,t.jsx)(n.h2,{id:`estilizar-sin-pelear`,children:`Estilizar sin pelear`}),`
`,(0,t.jsx)(n.p,{children:`El estado de React no es el único lugar donde las bibliotecas de componentes crean fricción. La estilización es el otro.`}),`
`,(0,t.jsxs)(n.p,{children:[`HX no usa CSS-in-JS. Los componentes renderizan DOM simple y exponen su superficie de estilización mediante atributos `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`El estado como hover, focus, active, disabled y checked también es un atributo, por lo que CSS reacciona al estado de forma nativa: la misma regla cubre el foco con ratón y el foco con teclado.`}),`
`,(0,t.jsx)(n.p,{children:`Dos decisiones más hacen que las anulaciones sean aburridas:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Propiedades personalizadas de ranura.`}),` Cada valor visual es una propiedad personalizada `,(0,t.jsx)(n.code,{children:`--hx-*`}),`. Volver a estilizar normalmente significa redefinir un token o una ranura (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) en lugar de pelear con una cadena de especificidad.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Una capa de cascada.`}),` Cada hoja de estilos de HX vive en `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. El CSS de aplicación sin capa siempre gana independientemente de la especificidad: sin `,(0,t.jsx)(n.code,{children:`!important`}),`, sin trucos de `,(0,t.jsx)(n.code,{children:`:where()`}),`, sin carrera de armamentos generada por el código.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`La biblioteca también restablece solo lo que posee: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` y `,(0,t.jsx)(n.code,{children:`position: relative`}),` están con ámbito en `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`, y el restablecimiento de `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` es opcional. Incrustar HX en una aplicación existente no puede cambiar silenciosamente el modelo de caja de la página anfitriona.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Estas decisiones son parte de la API. Si prefieres props `,(0,t.jsx)(n.code,{children:`sx`}),` y objetos de estilo en tiempo de ejecución, HX se sentirá opinado y de bajo nivel. Si prefieres CSS predecible que puedes leer en las herramientas de desarrollo, se sentirá como un alivio.`]}),`
`,(0,t.jsx)(n.h2,{id:`qué-incluye`,children:`Qué incluye`}),`
`,(0,t.jsx)(n.p,{children:`La pila incluye actualmente tres paquetes:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — el modelo reactivo con eventos de cambio direccionados por ruta y sin dependencias en tiempo de ejecución.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — componentes React: entradas y entradas formateadas, casillas de verificación y botones de opción, selects, un selector de fecha y hora multicalendario, botones y barras de acción, primitivas de maquetación, paneles, pestañas, tablas y paginación, superposiciones (diálogo, drawer, alerta, toast, popup), upload, tooltips, hooks y utilidades. Alrededor de 35 componentes, todos usando el mismo vocabulario de props, los mismos atributos `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` y la misma capa de cascada.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — el DSL de páginas, la validación del runtime, los constructores de superposiciones y maquetación, más el vocabulario de IA.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Algunas características merecen mención especial:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Selector de fecha y hora multicalendario.`}),` Más allá del calendario gregoriano, el selector admite proveedores de calendario como era japonesa, budista, chino, hebreo, etíope, islámico y persa, con encabezados, nombres de meses y manejo de eras por calendario. Cada proveedor se habilita explícitamente, y la navegación con teclado y con puntero comparte un único estado de resaltado, de modo que el ratón nunca tiene una ruta de interacción de la que carezca el teclado.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tablas que se enlazan al modelo.`}),` Los arrays de filas, las definiciones de columna y las celdas se enlazan mediante el mismo mecanismo `,(0,t.jsx)(n.code,{children:`$field`}),` que las entradas. Editar un campo en un formulario y mostrarlo en otro panel o tabla no necesita código de sincronización.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Tokens de diseño tipados.`}),` Las props usan uniones de tokens (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) que se mapean 1:1 a propiedades personalizadas de CSS. Los valores de píxeles ad hoc van por `,(0,t.jsx)(n.code,{children:`style`}),`, no por la API de tokens.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Canales de eventos con ámbito de proveedor.`}),` Popups, selects, selectores, upload y actions se comunican internamente mediante emisores de eventos con ámbito en lugar de elevar el estado a un proveedor raíz.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`los-compromisos`,children:`Los compromisos`}),`
`,(0,t.jsx)(n.p,{children:`HX no es un reemplazo directo de una biblioteca de componentes controlados, y no intenta serlo. Adoptarlo significa adoptar sus opiniones:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El modelo es opinado.`}),` HX incluye su propia capa de datos y su estilo de enlace. Si tu aplicación ya tiene un contenedor de estado que te encanta, HX no se enchufa a él como lo haría una biblioteca de formularios.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El modelo vive fuera del ciclo de renderizado de React.`}),` Mutar el modelo no vuelve a renderizar el árbol por sí mismo; los componentes se suscriben a rutas explícitamente. Esto es lo que hace las actualizaciones dirigidas y la lógica comprobable, pero es un modelo mental diferente al de `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El CSS es parte de la API.`}),` Volver a estilizar significa escribir CSS contra atributos documentados y propiedades personalizadas. No hay prop de estilización JavaScript a la que recurrir.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`El ecosistema es joven.`}),` HX está en la versión 0.1.x. La superficie de componentes es sustancial, pero la comunidad y las integraciones de terceros todavía se están formando.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Es una pila completa, no un paquete de widgets.`}),` Las cuatro ideas son más útiles juntas que por separado. Si solo necesitas un botón, un ecosistema más grande puede ser la mejor opción.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`La licencia también vale la pena leerla antes de adoptarlo: el uso no comercial está licenciado bajo términos MIT, mientras que el uso comercial requiere registro gratuito y certificación por proyecto. El registro comercial es gratuito; consulta el `,(0,t.jsx)(n.code,{children:`LICENSE`}),` del repositorio para los términos exactos.`]}),`
`,(0,t.jsx)(n.h2,{id:`para-quién-es`,children:`¿Para quién es?`}),`
`,(0,t.jsx)(n.p,{children:`HX está construido para equipos que escriben aplicaciones internas intensivas en datos en React: gestión de pedidos, formularios de back-office, tablas configurables, flujos de varios pasos y páginas que combinan un modelo, validación, acciones y superposiciones. También es un experimento sobre cómo se ve una biblioteca de componentes cuando la capa de datos, el contrato de enlace y la descripción de página se diseñan juntos en lugar de añadirse a posteriori en tres bibliotecas separadas.`}),`
`,(0,t.jsx)(n.p,{children:`También es para equipos donde diseñadores, analistas de negocio y desarrolladores tienen que trabajar en la misma página empresarial: el árbol de la página es legible por los tres, y el desarrollador puede profundizar lo que el BA o el diseñador describió en lugar de empezar de nuevo desde una captura de pantalla.`}),`
`,(0,t.jsxs)(n.p,{children:[`Si alguna vez has copiado un registro en el estado de React solo para que un formulario pudiera editarlo, escrito un `,(0,t.jsx)(n.code,{children:`useEffect`}),` para deshabilitar un botón según un campo, o peleado con `,(0,t.jsx)(n.code,{children:`!important`}),` para reestilizar un componente de terceros, HX merece un vistazo.`]}),`
`,(0,t.jsx)(n.h2,{id:`enlaces`,children:`Enlaces`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Página de inicio:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Documentación:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (componentes):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (DSL de páginas):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};