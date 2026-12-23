# Pengikatan Model

Model berasal dari [`@hxbl/data`](/data/overview); komponen mengikat padanya melalui dua prop, `$model` dan `$field`. Halaman ini membahas apa itu model dan aturan pengikatan yang dipakai bersama oleh semua komponen.

## Apa Itu Model Reaktif

`reactive()` membungkus objek biasa dalam sebuah `Proxy`. Pembacaan dan penulisan dicegat, objek bersarang dibungkus saat diakses, dan setiap perubahan memancarkan event yang membawa nilai lama, nilai baru, dan path dari root:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

Objek root harus berupa objek; array didukung sebagai properti bersarang, bukan sebagai root. Path mengalamatkan pohon dengan notasi titik (`user.name`, `items.[0].name`) dan menggerakkan baik akses nilai (`ERO.getValue` / `ERO.setValue`) maupun langganan (`ERO.on`). Lihat [ringkasan `@hxbl/data`](/data/overview) untuk API lapisan data lengkap.

## Cara Komponen Menggunakan Data Reaktif

### Pola `$model` / `$field`

Setiap komponen yang mendukung formulir menerima:

- `$model` — objek reaktif (`HxObject<T>`).
- `$field` — path ke dalam objek tersebut (`ModelPath<T> | HxDataPath`).

Komponen membaca dengan `ERO.getValue(model, field)` dan menulis dengan `ERO.setValue(model, field, value)`, atau dengan `ERO.setValueSilent()` saat penulisan tidak boleh memancarkan event perubahan (misalnya, debouncing input).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Propagasi Otomatis Model

`$model` dipropagasikan ke turunan melalui `DOMUtils.interposeToChildren()`. Deklarasikan sekali pada sebuah kontainer, dan anak-anaknya dapat mengikat hanya dengan `$field`:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Jika tidak ada leluhur yang menyediakan `$model`, anak yang terikat menerima `undefined` dan melempar error saat membaca field tersebut. Ini disengaja: kontrol yang memiliki `$field` tetapi tidak memiliki model tidak punya nilai untuk ditampilkan atau ditulis, sehingga kesalahan konfigurasi langsung terlihat alih-alih merender input kosong. `$field` yang resolves menjadi `null` berbeda — kontainer akan mengisi `{}` pada slot itu dan anak tetap terikat.

### Bentuk Path Field

`$field` menggunakan notasi yang sama dengan `@hxbl/data`, yang di-resolve terhadap `$model` milik komponen:

| Bentuk | Contoh | Arti |
|------|---------|---------|
| Path titik | `user.name` | Relatif terhadap `$model` |
| Titik-relatif | `./name`, `../name` | Turun dari / naik dari `$model` |
| Absolut | `/user.name` | Dari root reaktif; segmen tetap menggunakan `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Ketiganya mengikat field yang sama. Wildcard (`*`) hanya pola event; wildcard tidak diterima di `$field`.

### Prop State Reaktif

`$visible`, `$disabled`, dan `$readonly` menerima tiga bentuk:

- `boolean` — nilai konstanta.
- `(model) => boolean` — dievaluasi saat mount dan saat identitasnya berubah; fungsi ini tidak dievaluasi ulang saat model berubah, sehingga cocok untuk nilai yang tetap statis selama siklus hidup render induknya.
- `{on, handle, default}` — monitor. `on` adalah path model atau array path, `handle(event, model, context)` berjalan saat salah satunya berubah, dan `default` menyediakan nilai awal. `$visible` default-nya `true`; `$disabled` dan `$readonly` default-nya `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

Nilai awal berasal dari `default`; `handle` tidak dijalankan untuk menurunkannya. Handler monitor harus memperlakukan model sebagai read-only.

### Langganan Granular

Komponen berlangganan ke path yang benar-benar mereka gunakan, melalui `ERO.on`. `useDataMonitor` menerjemahkan prop state di atas menjadi langganan ke path yang dideklarasikan dan memanggil `forceUpdate()` hanya ketika `visible` / `disabled` / `readonly` benar-benar berubah, atau ketika handler `$change` meminta render ulang. Pengikatan nilai berlangganan langsung ke path `$field`-nya — `HxLabel`, misalnya, mendaftarkan listener pada path yang terikat sehingga penulisan model eksternal menyegarkan teksnya.

Dengan demikian, mutasi hanya membangunkan komponen yang terikat ke path tersebut, bukan seluruh pohon React. Inilah alasan model besar dapat dibagikan ke banyak komponen tanpa mengubah setiap ketikan menjadi render seluruh pohon. Konsekuensinya, model bukanlah state React: React tidak akan menyadari mutasi langsung kecuali ada komponen yang berlangganan padanya.
