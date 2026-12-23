# Pfad-Hilfsfunktionen

`@hxbl/data` bietet eigenständige Pfadfunktionen (`get`, `set`, `parsePath`) und leistungsfähige TypeScript-Typ-Hilfsmittel für typsicheren tiefen Objektzugriff.

## `parsePath(path)`

Einen punktgetrennten Pfad-String in Segmente zerlegen.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Einen Wert tief lesen. Liefert `undefined`, wenn ein Segment nicht existiert.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Typsicher — der Rückgabetyp wird aus dem Pfad abgeleitet:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Einen Wert tief schreiben. Erstellt automatisch Zwischenobjekte bzw. -arrays. Mutiert in-place.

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

Array-Verhalten:
- Index außerhalb der Grenzen → das Array wird mit `null`-Füllwerten erweitert
- Nächstes Segment ist `[N]` → ein Zwischenarray wird erstellt
- Nächstes Segment ist eine Eigenschaft → ein Zwischenobjekt wird erstellt

Null-Semantik:
- Letztes Segment ist eine Objekteigenschaft und der Wert ist `null` / `undefined` → die Eigenschaft wird **gelöscht**
- Letztes Segment ist ein Array-Index und der Wert ist `null` / `undefined` → der Slot wird auf `null` gesetzt

## Typ-Ebene-Typen

### `ModelPath<T>`

Vereinigung aller gültigen Pfad-Strings für den Typ `T`. Behandelt verschachtelte Objekte und Arrays.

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

Array-Typen erzeugen `[number]`-Pfade:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Den Werttyp an einem bestimmten Pfad ermitteln. Liefert `never` für ungültige Pfade.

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

Wie `PathValue`, aber `P` ist auf `ModelPath<T>` beschränkt — auf Typebene sind nur gültige Pfade zulässig.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Immer `'.'`. Wird intern von bedingten Typen verwendet.

## Typen mit Funktionen verwenden

Die Typ-Ebene-Typen lassen sich mit den Laufzeitfunktionen kombinieren:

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

## Sonderfälle

### Null-Zwischenwerte

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Array-Zugriff auf Nicht-Arrays

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Löschen über set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
