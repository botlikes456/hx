# Comparación

HX no es un reemplazo directo de una biblioteca de componentes controlados. La diferencia se ve más fácilmente en tres capas: en relación con las bibliotecas de componentes en general, con las bibliotecas de React específicamente, y con las bibliotecas de Vue/Angular cuyos frameworks ya incluyen reactividad.

## Diferencias con las bibliotecas de componentes generales

La mayoría de las bibliotecas de componentes son colecciones de widgets: cada componente recibe props y emite eventos, y la aplicación decide dónde vive el estado y cómo se mueve entre componentes. HX toma posición sobre esa cuestión: incluye una capa de datos junto con los componentes y hace del enlace parte de la API del componente.

| Preocupación | Bibliotecas de componentes en general | HX |
|---------|-------------------------------|----|
| Propiedad del estado | Asunto de la aplicación; los componentes suelen ser sin estado | `@hxbl/data` es parte de la misma familia de paquetes que los componentes |
| Enlace de datos | Props y eventos; el enlace bidireccional se deja a la aplicación o a una biblioteca de formularios | `$model` + `$field` en el propio componente |
| Sincronización entre componentes | La aplicación pasa datos hacia abajo o introduce un store compartido | El modelo emite eventos de cambio a nivel de ruta; cada componente suscrito a esa ruta se actualiza |
| Estilización | Varía: CSS/SCSS, nombres de clase, CSS-in-JS | Atributos `data-hx-*` y propiedades personalizadas de CSS en una capa de cascada |
| Runtime extra | A menudo un runtime de estilización y/o una biblioteca de formularios | Sin runtime de CSS-in-JS, sin biblioteca de formularios |
| Opinión | Normalmente te deja elegir la gestión del estado | Prescribe el modelo y el estilo de enlace |

La sincronización entre componentes no es una característica separada superpuesta al enlace; se desprende del sistema de eventos del modelo. Una escritura a través del proxy emite un evento de cambio que lleva la ruta, el valor antiguo y el valor nuevo. Cada componente suscrito a esa ruta —o a una ruta comodín coincidente— recibe el evento y se actualiza, dondequiera que se encuentre en el árbol React:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Sin contexto compartido, bus de eventos ni re-renderizado del padre de por medio. Esa es la pieza que una biblioteca de componentes general deja a la aplicación: define dónde se almacena un valor, pero no cómo se entera el resto de la IU del cambio.

La consecuencia es una biblioteca más estrecha y más opinada. Los controles, etiquetas, tablas y selectores se mantienen consistentes gratis, pero la aplicación adopta el sistema de modelos en lugar de enchufar HX en un contenedor de estado arbitrario.

## Diferencias con las bibliotecas de componentes de React

Las bibliotecas de componentes de React suelen seguir la convención de componente controlado: un componente recibe `value` y llama a `onChange`, y la aplicación almacena el valor en el estado de React o en un store. HX reemplaza ese contrato con un modelo proxy mutable.

| Preocupación | Bibliotecas de componentes de React típicas | HX |
|---------|-----------------------------------|----|
| Valor del campo | `value` + `onChange` por campo | `$model` + `$field`; el componente lee y escribe el modelo |
| Propiedad del estado | Elevado al estado de React, a menudo duplicado en una biblioteca de formularios y una caché de servidor | Un objeto reactivo; cada componente enlazado lo comparte |
| Actualizaciones | Una escritura de estado vuelve a renderizar el subárbol del componente propietario | Suscripciones a nivel de ruta; solo los componentes enlazados a la ruta cambiada se actualizan |
| Campos relacionados | Los manejadores leen y actualizan otras porciones de estado | Cualquier componente puede leer cualquier ruta en cualquier momento |
| Formularios | Formik, React Hook Form o manejadores escritos a mano se añaden habitualmente | `HxWithCheck` y las API de contexto de formulario vienen integradas |
| Estilización | CSS-in-JS o nombres de clase generados son habituales | Atributos `data-hx-*` y propiedades personalizadas de CSS |
| Acoplamiento | El paquete de IU es independiente de cualquier biblioteca de estado | Los componentes están diseñados en torno a `@hxbl/data` |

El modelo de renderizado de React no cambia: el modelo no es estado de React, y React no lo rastrea automáticamente. Los componentes se suscriben a las rutas que usan con `ERO.on` y se actualizan cuando esas rutas cambian. El modelo mental de React más cercano es el store mutable de una biblioteca de formularios, pero el mismo modelo también respalda tablas, selectores, paneles y etiquetas simples, no solo el envío de formularios.

## Diferencias con las bibliotecas de Vue y Angular

Vue y Angular ya proporcionan reactividad a nivel de framework, y sus bibliotecas de componentes se construyen sobre ella. HX lleva una idea comparable a React, pero como un modelo explícito y direccionado por ruta en lugar de una parte implícita del sistema de renderizado.

| Preocupación | Bibliotecas de componentes de Vue / Angular | HX |
|---------|-----------------------------------|----|
| Origen de la reactividad | Vue: `reactive()` / `ref()`; Angular: observables RxJS, controles de formulario y señales | Un modelo proxy de `@hxbl/data` con eventos de cambio basados en rutas |
| Sintaxis de enlace | Vue: `v-model`; Angular: `[(ngModel)]` o `formControlName` | `$model` + `$field` con una ruta de cadena |
| Seguimiento de actualizaciones | Vue rastrea dependencias durante el renderizado; Angular usa detección de cambios, observables o señales | Los componentes se suscriben a rutas explícitamente con `ERO.on`; el estado de React no está involucrado |
| Validación | Módulos de formularios del framework o validadores de terceros | `HxWithCheck` y las API de contexto de formulario, separados del modelo |
| Acoplamiento al framework | Atado al runtime del framework (compilador de plantillas, DI, detección de cambios) | La capa de datos es agnóstica de framework; los componentes son solo de React |

Un desarrollador de Vue reconocerá el modelo basado en proxy, pero HX no rastrea automáticamente las dependencias durante el renderizado: un componente debe suscribirse a las rutas que muestra. Un desarrollador de Angular proveniente de Reactive Forms reconocerá las rutas explícitas y la separación de modelo y validación, pero no hay un objeto `FormGroup`, un pipeline de observables ni inyección de dependencias que aprender.

El hilo común: Vue y Angular hacen de la reactividad una primitiva del framework; HX la empaqueta como una capa de datos explícita que los componentes de React adoptan, una ruta a la vez.

