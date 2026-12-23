# Padhulpmiddelen

`@hxbl/data` biedt zelfstandige padfuncties (`get`, `set`, `parsePath`) en krachtige TypeScript-type-level-hulpmiddelen voor typeveilige diepe objecttoegang.

## `parsePath(path)`

Splits een puntgescheiden padstring in segmenten.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Leest diep een waarde. Geeft `undefined` terug als een segment niet bestaat.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Typeveilig — het retourtype wordt afgeleid uit het pad:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Schrijft diep een waarde. Maakt automatisch tussenliggende objecten/arrays aan. Muteert ter plaatse.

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

Arraygedrag:
- Index buiten bereik → array wordt uitgebreid met `null`-opvullers
- Volgend segment is `[N]` → maak een array als tussenliggend object
- Volgend segment is een eigenschap → maak een object als tussenliggend object

Null-semantiek:
- Laatste segment is een objecteigenschap en de waarde is `null` / `undefined` → de eigenschap wordt **verwijderd**
- Laatste segment is een array-index en de waarde is `null` / `undefined` → de slot wordt op `null` gezet

## Type-level-typen

### `ModelPath<T>`

Unie van alle geldige padstrings voor type `T`. Verwerkt geneste objecten en arrays.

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

Arraytypen genereren `[number]`-paden:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Haalt het waardetype op een specifiek pad op. Geeft `never` terug voor ongeldige paden.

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

Zoals `PathValue`, maar `P` is beperkt tot `ModelPath<T>` — alleen geldige paden toegestaan op type-niveau.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Altijd `'.'`. Intern gebruikt door conditionele typen.

## Typen gebruiken met functies

De type-level-typen integreren met de runtimefuncties:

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

## Randgevallen

### Null-tussenlaagafhandeling

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Niet-array-indextoegang

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Verwijderen via set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
