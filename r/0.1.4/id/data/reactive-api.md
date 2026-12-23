# Referensi API Reaktif

## `reactive(target, options?)`

Membuat objek root reaktif. Mengembalikan proxy yang memancarkan event perubahan pada setiap modifikasi bersarang.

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

Root harus berupa objek. Memberikan array akan melempar `Error('Root cannot be an array.')`; array didukung sebagai properti bersarang (`reactive({ items: [] })`).

### Opsi

`ReactiveOptions` saat ini kosong dan dicadangkan untuk perluasan di masa depan. Untuk mendengarkan perubahan, gunakan `ERO.on(state, '*', listener)`; tidak ada opsi callback `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` adalah class statis singleton yang menyediakan API publik. Semua metode bersifat statis.

```
import { ERO } from '@hxbl/data';
```

---

## Notasi Path

Path nilai dan pola event berbagi format titik/kurung siku yang sama:

| Notasi | Contoh | Digunakan oleh | Arti |
|----------|---------|---------|---------|
| Path titik | `user.address.city` | semua | Akses properti bersarang |
| Indeks array | `items.[0].name` | semua | Satu elemen array; rangkai untuk array bersarang |
| Path relatif | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relatif terhadap objek yang diberikan |
| Titik-relatif | `./city`, `../name`, `../../age` | sama | `./` turun dari objek, `../` naik ke parent-nya |
| Absolut | `/user.name` | sama | Dari root; hanya `/` di awal yang istimewa, segmen tetap menggunakan `.` |
| Wildcard global | `*` | `on`, `off`, `emit` | Setiap perubahan |
| Wildcard subtree | `user.*` | sama | Turunan mana pun dari `user`, bukan `user` itu sendiri |
| Wildcard tengah | `items.*.name` | sama | `name` pada segmen tunggal mana pun dari `items` |
| Wildcard awal | `*.name` | sama | `name` pada properti root mana pun |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Wildcard hanyalah pola untuk `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` dan `pathOf` memperlakukan `*` sebagai nama segmen literal. `.` dan `*` dicadangkan, sehingga nama properti yang mengandung `.` atau sama dengan `*` tidak dapat dialamatkan melalui notasi path.

---

### `ERO.on(obj, path, listener)`

Berlangganan ke perubahan pada sebuah path.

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

Segmen `*` yang diikuti segmen lain cocok dengan tepat satu segmen (termasuk indeks array), misalnya `items.*.name`. `*` di akhir cocok dengan seluruh subtree, misalnya `user.*`. `.` dan `*` adalah karakter yang dicadangkan, sehingga nama properti yang mengandung `.` atau sama dengan `*` tidak dapat dialamatkan sebagai segmen path literal.

Callback menerima `ValueChangedEvent` lengkap.

---

### `ERO.off(obj, path, listener)`

Berhenti berlangganan.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Path harus persis sama dengan yang diberikan ke `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Memicu event perubahan secara manual tanpa memodifikasi objek.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Untuk elemen array, berikan string indeks tanpa kurung siku (`'2'`, bukan `'[2]'`); nilai itu dibungkus secara internal sebagai `[2]`.

Berguna untuk pola mutasi kustom atau sinkronisasi state eksternal.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Membangun event perubahan yang akan dipancarkan `ERO.emit`, tanpa memancarkannya.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Tidak ada listener yang berjalan dan objek tidak dimodifikasi. `oldValue` / `newValue` adalah nilai yang diberikan, bukan dibaca dari objek.

---

### `ERO.isReactiveRoot(obj)`

Type guard untuk `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Type guard untuk objek reaktif apa pun (root atau bersarang).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Mendapatkan objek reaktif root dari turunan bersarang mana pun.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Mendapatkan parent. Mengembalikan `undefined` jika obj adalah root.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Path absolut dari root ke objek ini.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segmen path dari parent ke objek ini.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Me-resolve path absolut. Mendukung penelusuran relatif.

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

Mendapatkan nilai. Bekerja pada objek biasa maupun reaktif. Untuk objek reaktif, mendukung path relatif/absolut.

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

Menetapkan nilai. Memicu event pada objek reaktif. Membuat path perantara secara otomatis.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Dengan path relatif:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Menetapkan tanpa memicu event. Bekerja langsung pada objek biasa yang mendasari. `mode` default-nya `mute-all`:

- `mute-all` (default): tidak ada event perubahan sama sekali
- `mute-leaf`: hanya leaf yang senyap; pembuatan path perantara memancarkan
- `loud`: memancarkan semua event perubahan, sama seperti `ERO.setValue`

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

Membuka pembungkus. Mengembalikan objek JavaScript biasa tanpa proxy.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Membuat objek reaktif stub yang mencatat error pada setiap akses. Berguna untuk pengujian atau state placeholder.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Seperti `pathOf` tetapi mengembalikan `undefined` untuk input null/undefined (tanpa melempar error).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` dan `ERO.loosePathOf()` juga tersedia di facade; `loosePathOf` mengembalikan `undefined` alih-alih melempar error untuk input yang hilang.

---

## Error dan Exception Listener

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` melempar untuk target non-reaktif: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.`, atau `Cannot expose a non-reactive object value.`
- Saat dispatch, listener yang melempar error ditangkap dan dilaporkan dengan `console.error`; listener berikutnya tetap berjalan.
- `set` / `setValue` menghapus properti objek saat segmen path terakhir menerima `null` atau `undefined`. Untuk indeks array, slot diisi `null` saja.
- Penulisan nilai yang sama, menghapus kunci yang tidak ada, dan menetapkan `length` ke nilai saat ini bersifat senyap (tidak ada event).
- Menetapkan objek reaktif ke objek reaktif lain menyimpan target yang tidak dibungkus; `reactive(existingReactive)` membuka bungkusnya terlebih dahulu. `indexOf` / `lastIndexOf` / `includes` pada array reaktif membuka bungkus nilai yang dicari secara otomatis.
