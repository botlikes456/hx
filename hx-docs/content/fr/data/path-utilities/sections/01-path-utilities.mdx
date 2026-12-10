# Utilitaires de chemin

`@hxbl/data` fournit des fonctions de chemin autonomes (`get`, `set`, `parsePath`) et de puissants utilitaires de type TypeScript pour l'accès profond aux objets avec sûreté de typage.

## `parsePath(path)`

Découper une chaîne de chemin délimitée par des points en segments.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Lire profondément une valeur. Renvoie `undefined` si un segment n'existe pas.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Sûr en typage — le type de retour est inféré à partir du chemin :

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Écrire profondément une valeur. Crée automatiquement les objets/tableaux intermédiaires. Mute sur place.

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

Comportement des tableaux :
- Indice hors limites → le tableau est étendu avec des `null` de remplissage
- Le segment suivant est `[N]` → créer un tableau intermédiaire
- Le segment suivant est une propriété → créer un objet intermédiaire

Sémantique de null :
- Le dernier segment est une propriété d'objet et la valeur est `null` / `undefined` → la propriété est **supprimée**
- Le dernier segment est un indice de tableau et la valeur est `null` / `undefined` → l'emplacement est défini à `null`

## Types de niveau type

### `ModelPath<T>`

Union de toutes les chaînes de chemin valides pour le type `T`. Gère les objets et tableaux imbriqués.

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

Les types de tableau génèrent des chemins `[number]` :
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Obtenir le type de valeur à un chemin spécifique. Renvoie `never` pour les chemins invalides.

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

Comme `PathValue` mais `P` est contraint à `ModelPath<T>` — seuls les chemins valides sont autorisés au niveau du type.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Toujours `'.'`. Utilisé en interne par les types conditionnels.

## Utiliser les types avec les fonctions

Les types de niveau type s'intègrent aux fonctions d'exécution :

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

## Cas limites

### Gestion des intermédiaires nuls

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Accès à un indice non-tableau

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Suppression via set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
