# Utilità di percorso

`@hxbl/data` fornisce funzioni di percorso autonome (`get`, `set`, `parsePath`) e potenti utilità a livello di tipi TypeScript per l'accesso profondo agli oggetti con sicurezza dei tipi.

## `parsePath(path)`

Divide una stringa di percorso delimitata da punti in segmenti.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Legge un valore in profondità. Restituisce `undefined` se un segmento non esiste.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Sicuro per i tipi — il tipo restituito viene inferito dal percorso:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Scrive un valore in profondità. Crea automaticamente oggetti/array intermedi. Modifica in-place.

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

Comportamento degli array:
- Indice fuori limiti → l'array viene esteso con riempitivi `null`
- Il segmento successivo è `[N]` → crea un array intermedio
- Il segmento successivo è una proprietà → crea un oggetto intermedio

Semantica di null:
- L'ultimo segmento è una proprietà di un oggetto e il valore è `null` / `undefined` → la proprietà viene **eliminata**
- L'ultimo segmento è un indice di array e il valore è `null` / `undefined` → lo slot viene impostato a `null`

## Tipi a livello di tipo

### `ModelPath<T>`

Unione di tutte le stringhe di percorso valide per il tipo `T`. Gestisce oggetti annidati e array.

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

I tipi array generano percorsi `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Ottiene il tipo del valore a un percorso specifico. Restituisce `never` per percorsi non validi.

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

Come `PathValue`, ma `P` è vincolato a `ModelPath<T>` — a livello di tipo sono consentiti solo percorsi validi.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Sempre `'.'`. Usato internamente dai tipi condizionali.

## Uso dei tipi con le funzioni

I tipi a livello di tipo si integrano con le funzioni a runtime:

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

## Casi limite

### Gestione dei valori intermedi null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Accesso a indice su non-array

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Eliminazione tramite set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
