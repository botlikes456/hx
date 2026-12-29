# Conceptos fundamentales

## Objetos reactivos

Un **objeto reactivo** es un objeto JavaScript envuelto en un `Proxy`. Cualquier lectura/escritura de propiedad se intercepta y rastrea, lo que permite la detección automática de cambios.

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### Raíz vs anidado

- **ReactiveRoot** — el objeto de nivel superior creado por `reactive()`. Tiene la API completa: disparos de eventos, escuchas de cambios.
- **ReactiveObject** — cualquier objeto o array anidado. Delega las operaciones a su raíz.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identidad de proxy

El objeto raíz es una referencia estable, pero **cada lectura de un objeto o array anidado devuelve un nuevo envoltorio proxy**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Los valores de objeto y array, por tanto, nunca son iguales por referencia entre lecturas; solo los valores primitivos se comparan iguales con `===`. No te bases nunca en la identidad de referencia para objetos o arrays anidados: sin comparaciones `===`, sin claves `WeakMap`, sin almacenar un proxy anidado y esperar que una lectura posterior devuelva el mismo envoltorio. La identidad de un valor anidado es su **cadena de ruta** (`user.address.city`, `items.[0]`), no su referencia de objeto.

Para decidir si dos valores anidados son el mismo **objeto**, desenvuelve ambos y compara: la referencia del destino sin procesar **sí** es estable:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` también responde a la pregunta «mismo objeto», **siempre que ambos valores provengan de la misma raíz**: dentro de una raíz una ruta mapea a exactamente un valor. Entre raíces, rutas idénticas no significan nada: `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` es `true` para dos objetos completamente diferentes. Para comparar entre raíces, compara también las raíces (la raíz en sí es una referencia estable):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

La referencia sin procesar estable es también exactamente por qué y cuándo necesitas `revoke` (siguiente sección): úsalo siempre que se requiera un objeto igual por referencia: claves `WeakMap`, cachés de memoización, deduplicación o entregar datos a código no reactivo. El compromiso: el objeto desenvuelto está separado del sistema de eventos, por lo que las escrituras en él ya no emiten eventos: revoca para comparar y para salir del mundo reactivo, no para mutar datos que aún quieres rastrear.

### Revocación

Desenvuelve un objeto reactivo de vuelta a JavaScript simple:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Eventos de cambio

Cada modificación que realmente cambia un valor almacenado dispara un `ValueChangedEvent` con contexto completo. Las escrituras con el mismo valor, eliminar una clave ausente y establecer `length` de un array a su valor actual son silenciosas:

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### Reglas de coincidencia de rutas

Cuatro modos de escucha:

| Patrón | Coincide con |
|---------|---------|
| `*` | Todo en el árbol reactivo completo |
| `path.*` | Cualquier descendiente de `path` (pero no el reemplazo de `path` en sí) |
| `a.*.b` | `b` en cualquier segmento único de `a` |
| `path` | Solo coincidencia exacta |

Un segmento `*` coincide exactamente con un segmento (incluidos índices de array) cuando va seguido de otro segmento, y coincide con todo el subárbol cuando es el último segmento. No existe un patrón recursivo `**`.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

El `*` en medio de `items.*.name` coincide con cualquier elemento de array, por lo que se dispara para `items.[0].name`, `items.[1].name`, etc. Ten en cuenta que `items.*` (final) significa todo el subárbol, mientras que `items.*.name` significa un segmento más `name`.

`.` y `*` son caracteres reservados: un nombre de propiedad que contiene `.` se divide en varios segmentos de ruta, y una propiedad llamada `*` se trata como comodín, por lo que ninguna se puede direccionar como propiedad literal mediante notación de ruta.

Una propiedad llamada literalmente `*` sigue emitiendo eventos: su cambio se entrega una vez a las escuchas comodín (el despacho deduplica las ramas de segmento exacto y comodín).

### Cambios de array

Las mutaciones de array (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) se detectan automáticamente:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Un método de mutación dispara UN evento a nivel de array cuya `pathToRoot` es `items`. `oldValue` es una copia superficial tomada en el momento del cambio —la única forma de capturar cómo era el array antes de una mutación en su lugar—, mientras que `newValue` es una **referencia viva al array actual**: es el valor que leerías ahora, así que las mutaciones posteriores se reflejan en él. Toma tu propia instantánea de `event.newValue` (p. ej. `slice()`) cuando necesites conservar un estado histórico. El evento `length` duplicado se suprime. Un comodín final como `items.*` requiere un segmento hijo, por lo que **no** recibe estos eventos a nivel de array: escucha en `items` en su lugar. La asignación directa de índice dispara en `items.[index]`. Establecer `items.length = n` dispara un único evento a nivel de array con el mismo contrato de `oldValue` copia / `newValue` referencia viva.

## ValueChangedEvent en detalle

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## Modos de silencio

Controla si se disparan los eventos de cambio:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Modo | Comportamiento |
|------|----------|
| `loud` | Todos los eventos se disparan con normalidad; pásalo explícitamente, ya que `setValueSilent` toma `mute-all` por defecto |
| `mute-all` | Ningún evento se dispara para toda la operación |
| `mute-leaf` | Solo la escritura final es silenciosa; la creación de rutas intermedias sí se dispara |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```

