# Konsep Teras

## Objek Reaktif

**Objek reaktif** ialah objek JavaScript yang dibalut dalam `Proxy`. Sebarang bacaan/tulisan sifat dipintas dan dijejak, membolehkan pengesanan perubahan automatik.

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

### Akar vs Bersarang

- **ReactiveRoot** — objek peringkat atas yang dicipta oleh `reactive()`. Mempunyai API penuh: pencetus peristiwa, pendengar perubahan.
- **ReactiveObject** — mana-mana objek atau tatasusunan bersarang. Mewakilkan operasi kepada akarnya.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### Identiti Proksi

Objek akar ialah rujukan yang stabil, tetapi **setiap bacaan objek atau tatasusunan bersarang mengembalikan pembalut proksi yang baharu**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

Oleh itu, nilai objek dan tatasusunan tidak pernah sama dari segi rujukan merentas bacaan; hanya nilai primitif yang dibandingkan sama dengan `===`. Jangan sekali-kali bergantung pada identiti rujukan untuk objek atau tatasusunan bersarang — tiada perbandingan `===`, tiada kunci `WeakMap`, tiada penyimpanan proksi bersarang dengan jangkaan bacaan kemudian mengembalikan pembalut yang sama. Identiti nilai bersarang ialah **rentetan laluan**nya (`user.address.city`, `items.[0]`), bukan rujukan objeknya.

Untuk menentukan sama ada dua nilai bersarang ialah **objek** yang sama, buka bungkusan kedua-duanya dan bandingkan — rujukan sasaran mentah **adalah** stabil:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` juga menjawab soalan "objek sama", **dengan syarat kedua-dua nilai datang daripada akar yang sama** — dalam satu akar, satu laluan memetakan kepada tepat satu nilai. Merentas akar, laluan yang sama tidak bermakna — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` ialah `true` untuk dua objek yang sama sekali berbeza. Untuk membandingkan merentas akar, bandingkan juga akarnya (akar itu sendiri ialah rujukan yang stabil):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

Rujukan mentah yang stabil juga merupakan sebab dan masa tepat anda memerlukan `revoke` (bahagian seterusnya): gunakannya apabila objek yang sama dari segi rujukan diperlukan — kunci `WeakMap`, cache memoizasi, penyahduplikan, atau menyerahkan data kepada kod tidak reaktif. Pertukarannya: objek yang dibuka bungkusannya terpisah daripada sistem peristiwa, jadi tulisan kepadanya tidak lagi memancarkan peristiwa — revoke untuk perbandingan dan untuk keluar dari dunia reaktif, bukan untuk mengubah data yang anda masih mahu dijejak.

### Pembatalan

Buka bungkusan objek reaktif kembali kepada JavaScript biasa:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## Peristiwa Perubahan

Setiap pengubahsuaian yang benar-benar menukar nilai tersimpan memancarkan `ValueChangedEvent` dengan konteks penuh. Tulisan nilai sama, memadam kunci yang tiada, dan menetapkan `length` tatasusunan kepada nilai semasanya adalah senyap:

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

### Peraturan Padanan Laluan

Empat mod pendengaran:

| Corak | Padanan |
|-------|---------|
| `*` | Semuanya dalam keseluruhan pokok reaktif |
| `path.*` | Mana-mana keturunan `path` (tetapi bukan penggantian `path` itu sendiri) |
| `a.*.b` | `b` pada mana-mana satu segmen `a` |
| `path` | Padanan tepat sahaja |

Segmen `*` sepadan dengan tepat satu segmen (termasuk indeks tatasusunan) apabila diikuti oleh segmen lain, dan sepadan dengan keseluruhan subpokok apabila ia menjadi segmen terakhir. Tiada corak `**` rekursif.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`*` di tengah `items.*.name` sepadan dengan mana-mana elemen tatasusunan, jadi ia dicetuskan untuk `items.[0].name`, `items.[1].name`, dan seterusnya. Ambil perhatian bahawa `items.*` (di hujung) bermaksud keseluruhan subpokok, manakala `items.*.name` bermaksud satu segmen campur `name`.

`.` dan `*` ialah aksara terpelihara: nama sifat yang mengandungi `.` dipecahkan kepada berbilang segmen laluan, dan sifat bernama `*` dianggap sebagai kad liar, jadi kedua-duanya tidak boleh ditujukan sebagai sifat literal melalui notasi laluan.

Sifat yang benar-benar bernama `*` masih memancarkan peristiwa: perubahannya dihantar sekali kepada pendengar kad liar (penghantaran menyahduplikat cabang segmen tepat dan kad liar).

### Perubahan Tatasusunan

Mutasi tatasusunan (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) dikesan secara automatik:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

Kaedah mutasi mencetuskan SATU peristiwa peringkat tatasusunan yang `pathToRoot`nya ialah `items`. `oldValue` ialah salinan cetek yang diambil pada masa perubahan — satu-satunya cara untuk menangkap rupa tatasusunan sebelum mutasi di tempat — manakala `newValue` ialah **rujukan langsung kepada tatasusunan semasa**: ia ialah nilai yang anda akan baca sekarang, jadi mutasi kemudian dicerminkan di dalamnya. Ambil syot kilat `event.newValue` sendiri (contohnya `slice()`) apabila anda perlu menyimpan keadaan sejarah. Peristiwa `length` pendua ditindas. Kad liar di hujung seperti `items.*` memerlukan segmen anak, jadi ia **tidak** menerima peristiwa peringkat tatasusunan ini — dengar pada `items` sebaliknya. Penetapan indeks terus dicetuskan pada `items.[index]`. Menetapkan `items.length = n` mencetuskan satu peristiwa peringkat tatasusunan dengan kontrak salinan `oldValue` / rujukan langsung `newValue` yang sama.

## ValueChangedEvent Secara Terperinci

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

## Mod Senyap

Kawal sama ada peristiwa perubahan dicetuskan:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| Mod | Tingkah Laku |
|------|----------|
| `loud` | Semua peristiwa dicetuskan seperti biasa; hantarkannya secara eksplisit, kerana `setValueSilent` lalai kepada `mute-all` |
| `mute-all` | Tiada peristiwa dicetuskan untuk keseluruhan operasi |
| `mute-leaf` | Hanya tulisan akhir adalah senyap; penciptaan laluan perantara masih dicetuskan |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
