# Por qué datos reactivos

Los componentes HX no siguen el patrón de componente controlado. Un control de formulario no se impulsa con una prop `value` más una devolución de llamada `onChange`; se enlaza directamente a un modelo mutable basado en proxy de [`@hxbl/data`](/data/overview). El modelo es la única fuente de verdad, compartida por cada componente que apunta a él.

Esta es la principal diferencia arquitectónica entre HX y la mayoría de las bibliotecas de componentes de React, y da forma a cómo se escriben las aplicaciones que usan HX.

## La línea base del componente controlado

Con una biblioteca de componentes controlados, la aplicación posee el estado del formulario en el estado de React. Cada campo necesita un valor y un manejador de cambio, y los campos relacionados necesitan manejadores que se lean y actualicen mutuamente:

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

Los mismos datos suelen tener que elevarse a un padre, pasarse hacia abajo de nuevo, copiarse en una biblioteca de formularios y mantenerse sincronizados con una caché de servidor. Cada copia es otro lugar donde el valor puede derivar.

## La alternativa reactiva

Con HX, la aplicación posee un objeto reactivo. Los componentes lo leen y escriben por ruta:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

No hay manejador de cambio que escribir, ni esparcido de objetos en cada pulsación de tecla, ni una segunda copia de los valores de campo. Escribir en cualquiera de las entradas actualiza el modelo; cualquier otra cosa enlazada a la misma ruta ve el nuevo valor. La lógica de negocio puede leer `user.name` directamente, en cualquier momento, sin pedir a React el estado actual.

El compromiso es deliberado: el modelo vive fuera del ciclo de renderizado de React. Mutarlo no vuelve a renderizar el árbol por sí mismo: los componentes se suscriben a las rutas que les importan, como se describe en [Enlace de modelo](/concepts/model-binding).

