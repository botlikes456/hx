# Rujukan API Reaktif

## `reactive(target, options?)`

Mencipta objek akar reaktif. Mengembalikan proksi yang mencetuskan peristiwa perubahan pada sebarang pengubahsuaian bersarang.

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

Akar mesti objek. Menghantar tatasusunan akan melempar `Error('Root cannot be an array.')`; tatasusunan disokong sebagai sifat bersarang (`reactive({ items: [] })`).

### Pilihan

`ReactiveOptions` kini kosong dan dikhaskan untuk lanjutan masa depan. Untuk mendengar perubahan, gunakan `ERO.on(state, '*', listener)`; tiada pilihan panggilan balik `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` ialah kelas statik tunggal yang menyediakan API awam. Semua kaedah adalah statik.

```
import { ERO } from '@hxbl/data';
```

---

## Notasi Laluan

Laluan nilai dan corak peristiwa berkongsi format titik/kurungan yang sama:

| Notasi | Contoh | Digunakan oleh | Makna |
|----------|---------|---------|---------|
| Laluan titik | `user.address.city` | semua | Akses sifat bersarang |
| Indeks tatasusunan | `items.[0].name` | semua | Satu elemen tatasusunan; rantaikan untuk tatasusunan bersarang |
| Laluan relatif | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | Relatif kepada objek yang diberikan |
| Relatif titik | `./city`, `../name`, `../../age` | sama | `./` menuruni objek, `../` bergerak ke induknya |
| Mutlak | `/user.name` | sama | Daripada akar; hanya `/` di hadapan adalah istimewa, segmen masih menggunakan `.` |
| Kad liar global | `*` | `on`, `off`, `emit` | Setiap perubahan |
| Kad liar subpokok | `user.*` | sama | Mana-mana keturunan `user`, bukan `user` itu sendiri |
| Kad liar tengah | `items.*.name` | sama | `name` pada mana-mana satu segmen `items` |
| Kad liar hadapan | `*.name` | sama | `name` pada mana-mana sifat akar |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

Kad liar hanyalah corak untuk `ERO.on` / `off` / `emit`; `get`, `set`, `getValue`, `setValue` dan `pathOf` menganggap `*` sebagai nama segmen literal. `.` dan `*` adalah terpelihara, jadi nama sifat yang mengandungi `.` atau sama dengan `*` tidak boleh ditujukan melalui notasi laluan.

---

### `ERO.on(obj, path, listener)`

Langgan perubahan pada sesuatu laluan.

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

Segmen `*` yang diikuti oleh segmen lain sepadan dengan tepat satu segmen (termasuk indeks tatasusunan), contohnya `items.*.name`. `*` di hujung sepadan dengan keseluruhan subpokok, contohnya `user.*`. `.` dan `*` ialah aksara terpelihara, jadi nama sifat yang mengandungi `.` atau sama dengan `*` tidak boleh ditujukan sebagai segmen laluan literal.

Panggilan balik menerima `ValueChangedEvent` penuh.

---

### `ERO.off(obj, path, listener)`

Nyahlanggan.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

Laluan mesti sepadan tepat dengan yang dihantar kepada `ERO.on()`.

---

### `ERO.emit(obj, key, oldValue, newValue)`

Cetuskan peristiwa perubahan secara manual tanpa mengubah objek.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

Untuk elemen tatasusunan, hantar rentetan indeks kosong (`'2'`, bukan `'[2]'`); ia dibalut secara dalaman sebagai `[2]`.

Berguna untuk corak mutasi tersuai atau penyegerakan keadaan luaran.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

Bina peristiwa perubahan yang akan dicetuskan oleh `ERO.emit`, tanpa mencetusnya.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

Tiada pendengar dijalankan dan objek tidak diubah. `oldValue` / `newValue` ialah nilai yang diberikan, bukan dibaca daripada objek.

---

### `ERO.isReactiveRoot(obj)`

Pengawal jenis untuk `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

Pengawal jenis untuk mana-mana objek reaktif (akar atau bersarang).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

Dapatkan objek akar reaktif daripada mana-mana keturunan bersarang.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

Dapatkan induk. Mengembalikan `undefined` jika obj ialah akar.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

Laluan mutlak daripada akar ke objek ini.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

Segmen laluan daripada induk ke objek ini.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

Selesaikan laluan mutlak. Menyokong penjelajahan relatif.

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

Dapatkan nilai. Berfungsi pada objek biasa dan reaktif. Untuk objek reaktif, menyokong laluan relatif/mutlak.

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

Tetapkan nilai. Mencetuskan peristiwa pada objek reaktif. Mencipta laluan perantara secara automatik.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

Dengan laluan relatif:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

Tetapkan tanpa mencetuskan peristiwa. Berfungsi terus pada objek biasa asas. `mode` lalai kepada `mute-all`:

- `mute-all` (lalai): tiada peristiwa perubahan sama sekali
- `mute-leaf`: hanya daun yang senyap; penciptaan laluan perantara dicetuskan
- `loud`: memancarkan semua peristiwa perubahan, sama seperti `ERO.setValue`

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

Buka bungkusan. Mengembalikan objek JavaScript biasa tanpa proksi.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

Cipta objek reaktif tiruan yang mencatat ralat pada sebarang akses. Berguna untuk pengujian atau keadaan pemegang tempat.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

Seperti `pathOf` tetapi mengembalikan `undefined` untuk input null/undefined (tidak melempar).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` dan `ERO.loosePathOf()` juga tersedia pada fasad; `loosePathOf` mengembalikan `undefined` dan bukannya melempar untuk input yang hilang.

---

## Ralat dan Pengecualian Pendengar

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` melempar untuk sasaran bukan reaktif: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.`, atau `Cannot expose a non-reactive object value.`
- Semasa penghantaran, pendengar yang melempar ditangkap dan dilaporkan dengan `console.error`; pendengar seterusnya masih berjalan.
- `set` / `setValue` memadam sifat objek apabila segmen laluan akhir menerima `null` atau `undefined`. Untuk indeks tatasusunan, slot ditetapkan kepada `null` sebaliknya.
- Tulisan nilai sama, memadam kunci yang tiada, dan menetapkan `length` kepada nilai semasanya adalah senyap (tiada peristiwa).
- Menetapkan objek reaktif ke dalam objek reaktif lain menyimpan sasaran yang dibuka bungkusannya; `reactive(existingReactive)` membuka bungkusan dahulu. `indexOf` / `lastIndexOf` / `includes` pada tatasusunan reaktif membuka bungkusan nilai yang dicari secara automatik.
