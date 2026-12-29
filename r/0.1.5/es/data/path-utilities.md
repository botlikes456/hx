# Utilidades de rutas

`@hxbl/data` proporciona funciones de ruta independientes (`get`, `set`, `parsePath`) y potentes utilidades de tipo en TypeScript para el acceso profundo a objetos seguro para tipos.

## `parsePath(path)`

Divide una cadena de ruta delimitada por puntos en segmentos.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Lee profundamente un valor. Devuelve `undefined` si algún segmento no existe.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Seguro para tipos: el tipo de retorno se infiere de la ruta:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Escribe profundamente un valor. Crea objetos/arrays intermedios automáticamente. Muta en su lugar.

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

Comportamiento de array:
- Índice fuera de límites → el array se extiende con rellenos `null`
- El siguiente segmento es `[N]` → crear un array intermedio
- El siguiente segmento es una propiedad → crear un objeto intermedio

Semántica de nulo:
- El segmento final es una propiedad de objeto y el valor es `null` / `undefined` → la propiedad se **elimina**
- El segmento final es un índice de array y el valor es `null` / `undefined` → la ranura se establece en `null`

## Tipos a nivel de tipo

### `ModelPath<T>`

Unión de todas las cadenas de ruta válidas para el tipo `T`. Maneja objetos y arrays anidados.

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

Los tipos de array generan rutas `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Obtener el tipo de valor en una ruta específica. Devuelve `never` para rutas inválidas.

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

Como `PathValue`, pero `P` está restringido a `ModelPath<T>`: solo se permiten rutas válidas a nivel de tipos.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Siempre `'.'`. Lo usan internamente los tipos condicionales.

## Uso de tipos con funciones

Los tipos a nivel de tipo se integran con las funciones del runtime:

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## Casos límite

### Manejo de intermedios nulos

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Acceso a índice no-array

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Eliminar mediante set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```

