# Referencia de la API reactiva

## `reactive(target, options?)`

Crea un objeto raíz reactivo. Devuelve un proxy que dispara eventos de cambio en cualquier modificación anidada.

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

La raíz debe ser un objeto. Pasar un array lanza `Error('Root cannot be an array.')`; los arrays se admiten como propiedades anidadas (`reactive({ items: [] })`).

### Opciones

`ReactiveOptions` está actualmente vacío y reservado para extensiones futuras. Para escuchar cambios, usa `ERO.on(state, '*', listener)`; no hay opción de devolución de llamada `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` es la clase estática singleton que proporciona la API pública. Todos los métodos son estáticos.

```
import { ERO } from '@hxbl/data';
```

---

## Notaciones de ruta

Las rutas de valor y los patrones de eventos comparten el mismo formato de punto/corchete:

| Notación | Ejemplo | Usado por | Significado |
|----------|---------|---------|---------|
| Ruta con puntos | `user.address.city` | todas | Acceso a propiedad anidada |
| Índice de array | `items.[0].name` | todas | Un elemento de array; encadena para arrays anidados |
| Ruta relativa | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relativa al objeto dado |
| Relativa con puntos | `./city`, `../name`, `../../age` | las mismas | `./` desciende del objeto, `../` pasa a su padre |
| Absoluta | `/user.name` | las mismas | Desde la raíz; solo la `/` inicial es especial, los segmentos siguen usando `.` |
| Comodín global | `*` | `on`, `off`, `emit` | Cada cambio |
| Comodín de subárbol | `user.*` | los mismos | Cualquier descendiente de `user`, no `user` en sí |
| Comodín intermedio | `items.*.name` | los mismos | `name` en cualquier segmento único de `items` |
| Comodín inicial | `*.name` | los mismos | `name` en cualquier propiedad raíz |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Los comodines son solo patrones para `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` y `pathOf` tratan `*` como un nombre de segmento literal. `.` y `*` están reservados, por lo que los nombres de propiedad que contienen `.` o son iguales a `*` no se pueden direccionar mediante notación de ruta.

---

### `ERO.on(obj, path, listener)`

Suscribirse a cambios en una ruta.

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

Un segmento `*` seguido de otro segmento coincide exactamente con un segmento (incluidos índices de array), p. ej. `items.*.name`. Un `*` final coincide con todo el subárbol, p. ej. `user.*`. `.` y `*` son caracteres reservados, por lo que los nombres de propiedad que contienen `.` o son iguales a `*` no se pueden direccionar como segmentos literales de ruta.

La devolución de llamada recibe el `ValueChangedEvent` completo.

---

### `ERO.off(obj, path, listener)`

Cancelar suscripción.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

La ruta debe coincidir exactamente con lo que se pasó a `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Dispara manualmente un evento de cambio sin modificar el objeto.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Para un elemento de array, pasa la cadena de índice simple (`'2'`, no `'[2]'`); se envuelve internamente como `[2]`.

Útil para patrones de mutación personalizados o sincronización de estado externo.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Construye el evento de cambio que dispararía `ERO.emit`, sin dispararlo.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Ninguna escucha se ejecuta y el objeto no se modifica. `oldValue` / `newValue` son los valores dados, no leídos del objeto.

---

### `ERO.isReactiveRoot(obj)`

Guardia de tipo para `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Guardia de tipo para cualquier objeto reactivo (raíz o anidado).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Obtener el objeto raíz reactivo desde cualquier descendiente anidado.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Obtener el padre. Devuelve `undefined` si obj es la raíz.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Ruta absoluta de la raíz a este objeto.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segmento de ruta del padre a este objeto.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Resolver una ruta absoluta. Admite recorrido relativo.

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

Obtener un valor. Funciona tanto en objetos simples como reactivos. Para objetos reactivos, admite rutas relativas/absolutas.

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

Establecer un valor. Dispara eventos en objetos reactivos. Crea rutas intermedias automáticamente.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Con rutas relativas:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Establecer sin disparar eventos. Funciona directamente sobre el objeto simple subyacente. `mode` toma `mute-all` por defecto:

- `mute-all` (predeterminado): sin eventos de cambio en absoluto
- `mute-leaf`: solo la hoja es silenciosa; la creación de rutas intermedias se dispara
- `loud`: emite todos los eventos de cambio, igual que `ERO.setValue`

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

Desenvolver. Devuelve el objeto JavaScript simple sin proxies.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Crear un objeto reactivo stub que registra errores en cualquier acceso. Útil para pruebas o estados de marcador de posición.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Como `pathOf`, pero devuelve `undefined` para entrada null/undefined (sin lanzar).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` y `ERO.loosePathOf()` también están disponibles en la fachada; `loosePathOf` devuelve `undefined` en lugar de lanzar para una entrada faltante.

---

## Errores y excepciones de escuchas

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` lanzan un error para un objetivo no reactivo: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` o `Cannot expose a non-reactive object value.`
- Durante el despacho, una escucha que lanza se captura y se informa con `console.error`; las escuchas posteriores siguen ejecutándose.
- `set` / `setValue` eliminan una propiedad de objeto cuando el segmento final de la ruta recibe `null` o `undefined`. Para un índice de array, la ranura se establece en `null` en su lugar.
- Las escrituras con el mismo valor, eliminar una clave ausente y establecer `length` a su valor actual son silenciosas (sin evento).
- Asignar un objeto reactivo dentro de otro objeto reactivo almacena su destino desenvuelto; `reactive(existingReactive)` desenvuelve primero. `indexOf` / `lastIndexOf` / `includes` en arrays reactivos desenvuelven automáticamente el valor buscado.

