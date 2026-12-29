# Utiliti Laluan

`@hxbl/data` menyediakan fungsi laluan berdiri sendiri (`get`, `set`, `parsePath`) dan utiliti peringkat jenis TypeScript yang berkuasa untuk akses objek mendalam yang selamat jenis.

## `parsePath(path)`

Pecahkan rentetan laluan yang dipisahkan titik menjadi segmen.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Baca nilai secara mendalam. Mengembalikan `undefined` jika mana-mana segmen tidak wujud.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Selamat jenis — jenis pulangan disimpulkan daripada laluan:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Tulis nilai secara mendalam. Mencipta objek/tatasusunan perantara secara automatik. Mengubah di tempat.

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

Tingkah laku tatasusunan:
- Indeks di luar sempadan → tatasusunan dilanjutkan dengan pengisi `null`
- Segmen seterusnya ialah `[N]` → cipta perantara tatasusunan
- Segmen seterusnya ialah sifat → cipta perantara objek

Semantik null:
- Segmen akhir ialah sifat objek dan nilainya ialah `null` / `undefined` → sifat itu **dipadam**
- Segmen akhir ialah indeks tatasusunan dan nilainya ialah `null` / `undefined` → slot ditetapkan kepada `null`

## Jenis Peringkat Jenis

### `ModelPath<T>`

Gabungan semua rentetan laluan sah untuk jenis `T`. Mengendalikan objek bersarang dan tatasusunan.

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

Jenis tatasusunan menghasilkan laluan `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Dapatkan jenis nilai pada laluan tertentu. Mengembalikan `never` untuk laluan tidak sah.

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

Seperti `PathValue` tetapi `P` dikekang kepada `ModelPath<T>` — hanya laluan sah dibenarkan pada peringkat jenis.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Sentiasa `'.'`. Digunakan secara dalaman oleh jenis bersyarat.

## Menggunakan Jenis dengan Fungsi

Jenis peringkat jenis berintegrasi dengan fungsi masa jalan:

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

## Kes Tepi

### Pengendalian perantara null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Akses indeks bukan tatasusunan

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Memadam melalui set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
