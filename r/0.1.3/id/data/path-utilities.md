# Utilitas Path

`@hxbl/data` menyediakan fungsi path mandiri (`get`, `set`, `parsePath`) dan utilitas tingkat tipe TypeScript yang ampuh untuk akses objek mendalam yang aman tipe.

## `parsePath(path)`

Memecah string path yang dipisahkan titik menjadi segmen.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

Membaca nilai secara mendalam. Mengembalikan `undefined` jika ada segmen yang tidak ada.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

Aman tipe — tipe kembaliannya disimpulkan dari path:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

Menulis nilai secara mendalam. Membuat objek/array perantara secara otomatis. Memutasi di tempat.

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

Perilaku array:
- Indeks di luar batas → array diperluas dengan pengisi `null`
- Segmen berikutnya `[N]` → buat array perantara
- Segmen berikutnya properti → buat objek perantara

Semantik null:
- Segmen terakhir adalah properti objek dan nilainya `null` / `undefined` → properti **dihapus**
- Segmen terakhir adalah indeks array dan nilainya `null` / `undefined` → slot diisi `null`

## Tipe Tingkat Tipe

### `ModelPath<T>`

Union dari semua string path yang valid untuk tipe `T`. Menangani objek dan array bersarang.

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

Tipe array menghasilkan path `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

Mendapatkan tipe nilai pada path tertentu. Mengembalikan `never` untuk path yang tidak valid.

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

Seperti `PathValue` tetapi `P` dibatasi ke `ModelPath<T>` — hanya path yang valid yang diizinkan di level tipe.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

Selalu `'.'`. Digunakan secara internal oleh conditional type.

## Menggunakan Tipe dengan Fungsi

Tipe tingkat tipe terintegrasi dengan fungsi runtime:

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

## Kasus Tepi

### Penanganan perantara null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### Akses indeks non-array

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### Menghapus melalui set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
