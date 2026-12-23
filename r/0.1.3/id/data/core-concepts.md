# Konsep Inti

## Objek Reaktif

**Objek reaktif** adalah objek JavaScript yang dibungkus dalam sebuah `Proxy`. Setiap pembacaan/penulisan properti dicegat dan dilacak, sehingga memungkinkan deteksi perubahan otomatis.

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

### Root vs Bersarang

- **ReactiveRoot** — objek tingkat atas yang dibuat oleh `reactive()`. Memiliki API lengkap: pemicu event, listener perubahan.
- **ReactiveObject** — objek atau array bersarang mana pun. Mendelegasikan operasi ke root-nya.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identitas Proxy

Objek root adalah referensi yang stabil, tetapi **setiap pembacaan objek atau array bersarang mengembalikan pembungkus proxy yang baru**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Nilai objek dan array karena itu tidak pernah sama secara referensi antar pembacaan; hanya nilai primitif yang setara dengan `===`. Jangan pernah mengandalkan identitas referensi untuk objek atau array bersarang — tanpa perbandingan `===`, tanpa kunci `WeakMap`, tanpa menyimpan proxy bersarang lalu mengharapkan pembacaan berikutnya mengembalikan pembungkus yang sama. Identitas nilai bersarang adalah **string path**-nya (`user.address.city`, `items.[0]`), bukan referensi objeknya.

Untuk menentukan apakah dua nilai bersarang adalah **objek** yang sama, buka keduanya dan bandingkan — referensi target mentahnya **memang** stabil:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` juga menjawab pertanyaan "objek yang sama", **asalkan kedua nilai berasal dari root yang sama** — dalam satu root, sebuah path memetakan ke tepat satu nilai. Antar root, path yang identik tidak bermakna — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` bernilai `true` untuk dua objek yang sama sekali berbeda. Untuk membandingkan antar root, bandingkan juga root-nya (root itu sendiri adalah referensi yang stabil):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Referensi mentah yang stabil juga menjadi alasan tepat mengapa dan kapan Anda membutuhkan `revoke` (bagian berikutnya): gunakan saat diperlukan objek yang sama secara referensi — kunci `WeakMap`, cache memoization, deduplikasi, atau menyerahkan data ke kode non-reaktif. Trade-off-nya: objek yang dibuka terlepas dari sistem event, sehingga penulisan padanya tidak lagi memancarkan event — gunakan revoke untuk perbandingan dan untuk keluar dari dunia reaktif, bukan untuk memutasi data yang masih ingin dilacak.

### Revokasi

Buka kembali objek reaktif menjadi JavaScript biasa:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Event Perubahan

Setiap modifikasi yang benar-benar mengubah nilai tersimpan memancarkan `ValueChangedEvent` dengan konteks penuh. Penulisan nilai yang sama, menghapus kunci yang tidak ada, dan menetapkan `length` array ke nilai saat ini bersifat senyap:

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

### Aturan Pencocokan Path

Empat mode pendengaran:

| Pola | Cocok dengan |
|---------|---------|
| `*` | Semua hal di seluruh pohon reaktif |
| `path.*` | Turunan mana pun dari `path` (tetapi bukan penggantian `path` itu sendiri) |
| `a.*.b` | `b` pada segmen tunggal mana pun dari `a` |
| `path` | Kecocokan persis saja |

Segmen `*` cocok dengan tepat satu segmen (termasuk indeks array) saat diikuti segmen lain, dan cocok dengan seluruh subtree saat menjadi segmen terakhir. Tidak ada pola `**` rekursif.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`*` di tengah `items.*.name` cocok dengan elemen array mana pun, sehingga memancarkan untuk `items.[0].name`, `items.[1].name`, dan seterusnya. Perhatikan bahwa `items.*` (di akhir) berarti seluruh subtree, sedangkan `items.*.name` berarti satu segmen ditambah `name`.

`.` dan `*` adalah karakter yang dicadangkan: nama properti yang mengandung `.` dipecah menjadi beberapa segmen path, dan properti bernama `*` diperlakukan sebagai wildcard, sehingga keduanya tidak dapat dialamatkan sebagai properti literal melalui notasi path.

Properti yang secara literal bernama `*` tetap memancarkan event: perubahannya dikirim sekali ke listener wildcard (dispatch menghapus duplikasi cabang segmen persis dan wildcard).

### Perubahan Array

Mutasi array (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) dideteksi secara otomatis:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Metode mutasi memicu SATU event tingkat array yang `pathToRoot`-nya adalah `items`. `oldValue` adalah salinan dangkal yang diambil saat perubahan — satu-satunya cara menangkap seperti apa array sebelum mutasi di tempat — sedangkan `newValue` adalah **referensi hidup ke array saat ini**: nilai yang akan Anda baca sekarang, sehingga mutasi berikutnya tercermin di dalamnya. Ambil snapshot `event.newValue` sendiri (misalnya `slice()`) saat Anda perlu menyimpan state historis. Event `length` yang duplikat ditekan. Wildcard di akhir seperti `items.*` memerlukan segmen anak, sehingga **tidak** menerima event tingkat array ini — dengarkan `items` saja. Penetapan indeks langsung memancarkan di `items.[index]`. Menetapkan `items.length = n` memancarkan satu event tingkat array dengan kontrak `oldValue` salinan / `newValue` referensi hidup yang sama.

## ValueChangedEvent secara Rinci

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

## Mode Senyap

Kendalikan apakah event perubahan dipancarkan:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Mode | Perilaku |
|------|----------|
| `loud` | Semua event dipancarkan secara normal; berikan secara eksplisit, karena `setValueSilent` default-nya `mute-all` |
| `mute-all` | Tidak ada event yang dipancarkan untuk seluruh operasi |
| `mute-leaf` | Hanya penulisan akhir yang senyap; pembuatan path antara tetap memancarkan |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
