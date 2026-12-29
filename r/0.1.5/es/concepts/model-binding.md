# Enlace de modelo

El modelo proviene de [`@hxbl/data`](/data/overview); los componentes se enlazan a él mediante dos props, `$model` y `$field`. Esta página cubre qué es el modelo y las reglas de enlace compartidas por todos los componentes.

## Qué es un modelo reactivo

`reactive()` envuelve un objeto simple en un `Proxy`. Las lecturas y escrituras se interceptan, los objetos anidados se envuelven al accederse, y cada cambio emite un evento que lleva el valor antiguo, el valor nuevo y la ruta desde la raíz:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

El objeto raíz debe ser un objeto; los arrays se admiten como propiedades anidadas, no como raíz. Las rutas direccionan el árbol con notación de punto (`user.name`, `items.[0].name`) e impulsan tanto el acceso a valores (`ERO.getValue` / `ERO.setValue`) como las suscripciones (`ERO.on`). Consulta la [descripción general de `@hxbl/data`](/data/overview) para la API completa de la capa de datos.

## Cómo usan los componentes los datos reactivos

### El patrón `$model` / `$field`

Cada componente apto para formularios acepta:

- `$model` — un objeto reactivo (`HxObject<T>`).
- `$field` — una ruta dentro de ese objeto (`ModelPath<T> | HxDataPath`).

El componente lee con `ERO.getValue(model, field)` y escribe con `ERO.setValue(model, field, value)`, o con `ERO.setValueSilent()` cuando la escritura no debe emitir eventos de cambio (por ejemplo, el debounce de entrada).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Auto-propagación del modelo

`$model` se propaga a los descendientes mediante `DOMUtils.interposeToChildren()`. Decláralo una vez en un contenedor y sus hijos pueden enlazarse solo con `$field`:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Si ningún ancestro proporciona `$model`, un hijo enlazado recibe `undefined` y lanza un error al leer el campo. Esto es intencionado: un control con un `$field` pero sin modelo no tiene valor que mostrar o escribir, por lo que la mala configuración se manifiesta inmediatamente en lugar de renderizar una entrada vacía. Un `$field` que se resuelve a `null` es diferente: el contenedor materializa `{}` en esa ranura y el hijo permanece enlazado.

### Formas de ruta de campo

`$field` usa la misma notación que `@hxbl/data`, resuelta contra el `$model` del componente:

| Forma | Ejemplo | Significado |
|------|---------|---------|
| Ruta con puntos | `user.name` | Relativa a `$model` |
| Relativa con puntos | `./name`, `../name` | Desciende desde / asciende desde `$model` |
| Absoluta | `/user.name` | Desde la raíz reactiva; los segmentos siguen usando `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Las tres enlazan el mismo campo. Los comodines (`*`) son solo patrones de eventos; no se aceptan en `$field`.

### Props de estado reactivo

`$visible`, `$disabled` y `$readonly` aceptan tres formas:

- `boolean` — una constante.
- `(model) => boolean` — evaluada al montar y cuando cambia su identidad; no se reevalúa ante cambios del modelo, por lo que sirve para valores que permanecen estáticos durante la vida del renderizado del padre.
- `{on, handle, default}` — un monitor. `on` es una ruta del modelo o un array de rutas, `handle(event, model, context)` se ejecuta cuando una de ellas cambia, y `default` proporciona el valor inicial. `$visible` toma `true` por defecto; `$disabled` y `$readonly` toman `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

El valor inicial proviene de `default`; `handle` no se ejecuta para derivarlo. Un manejador de monitor debe tratar el modelo como de solo lectura.

### Suscripciones de grano fino

Los componentes se suscriben a las rutas que realmente usan, mediante `ERO.on`. `useDataMonitor` traduce las props de estado de arriba en suscripciones sobre sus rutas declaradas y llama a `forceUpdate()` solo cuando `visible` / `disabled` / `readonly` cambia realmente, o cuando un manejador `$change` pide un reintento de renderizado. Los enlaces de valor se suscriben directamente a su ruta `$field`: `HxLabel`, por ejemplo, registra un escucha en la ruta enlazada para que las escrituras externas al modelo actualicen el texto.

Una mutación, por tanto, despierta a los componentes enlazados a esa ruta, no a todo el árbol React. Por eso un modelo grande puede ser compartido por muchos componentes sin convertir cada pulsación de tecla en un renderizado de todo el árbol. El coste es que el modelo no es estado de React: React no notará una mutación directa a menos que un componente esté suscrito a ella.

