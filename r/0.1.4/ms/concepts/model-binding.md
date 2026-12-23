# Pengikatan Model

Model berasal daripada [`@hxbl/data`](/data/overview); komponen mengikat padanya melalui dua prop, `$model` dan `$field`. Halaman ini merangkumi apa itu model dan peraturan pengikatan yang dikongsi oleh semua komponen.

## Apakah Model Reaktif

`reactive()` membungkus objek biasa dalam `Proxy`. Bacaan dan penulisan dipintas, objek bersarang dibungkus semasa akses, dan setiap perubahan memancarkan peristiwa yang membawa nilai lama, nilai baharu dan laluan dari akar:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

Objek akar mesti objek; tatasusunan disokong sebagai sifat bersarang, bukan sebagai akar. Laluan menangani pokok dengan notasi titik (`user.name`, `items.[0].name`) dan memacu kedua-dua akses nilai (`ERO.getValue` / `ERO.setValue`) dan langganan (`ERO.on`). Lihat [gambaran keseluruhan `@hxbl/data`](/data/overview) untuk API lapisan data penuh.

## Bagaimana Komponen Menggunakan Data Reaktif

### Corak `$model` / `$field`

Setiap komponen yang boleh digunakan untuk borang menerima:

- `$model` — objek reaktif (`HxObject<T>`).
- `$field` — laluan ke dalam objek itu (`ModelPath<T> | HxDataPath`).

Komponen membaca dengan `ERO.getValue(model, field)` dan menulis dengan `ERO.setValue(model, field, value)`, atau dengan `ERO.setValueSilent()` apabila penulisan tidak sepatutnya memancarkan peristiwa perubahan (contohnya, debouncing input).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Penyebaran Automatik Model

`$model` disebarkan kepada keturunan melalui `DOMUtils.interposeToChildren()`. Isytiharkannya sekali pada bekas dan anak-anaknya boleh mengikat dengan `$field` sahaja:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Jika tiada nenek moyang menyediakan `$model`, anak yang terikat menerima `undefined` dan membuang ralat apabila membaca medan. Ini adalah disengajakan: kawalan dengan `$field` tetapi tiada model tidak mempunyai nilai untuk ditunjukkan atau ditulis, jadi salah konfigurasi muncul serta-merta dan bukannya memaparkan input kosong. `$field` yang diselesaikan kepada `null` adalah berbeza — bekas mengisi `{}` dalam slot itu dan anak kekal terikat.

### Bentuk Laluan Medan

`$field` menggunakan notasi yang sama seperti `@hxbl/data`, diselesaikan terhadap `$model` komponen:

| Bentuk | Contoh | Maksud |
|------|---------|---------|
| Laluan titik | `user.name` | Relatif kepada `$model` |
| Titik relatif | `./name`, `../name` | Turun dari / naik dari `$model` |
| Mutlak | `/user.name` | Dari akar reaktif; segmen masih menggunakan `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Ketiga-tiganya mengikat medan yang sama. Wildcard (`*`) hanyalah corak peristiwa; ia tidak diterima dalam `$field`.

### Prop State Reaktif

`$visible`, `$disabled` dan `$readonly` menerima tiga bentuk:

- `boolean` — pemalar.
- `(model) => boolean` — dinilai semasa pemasangan dan apabila identitinya berubah; ia tidak dinilai semula pada perubahan model, jadi ia sesuai untuk nilai yang kekal statik sepanjang hayat render induk.
- `{on, handle, default}` — monitor. `on` ialah laluan model atau tatasusunan laluan, `handle(event, model, context)` berjalan apabila salah satunya berubah, dan `default` membekalkan nilai awal. `$visible` lalai kepada `true`; `$disabled` dan `$readonly` lalai kepada `false`.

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

Nilai awal berasal daripada `default`; `handle` tidak dilaksanakan untuk memperolehnya. Pengendali monitor mesti menganggap model sebagai baca sahaja.

### Langganan Terperinci

Komponen melanggan laluan yang benar-benar digunakan, melalui `ERO.on`. `useDataMonitor` menterjemah prop state di atas kepada langganan pada laluan yang diisytiharkan dan memanggil `forceUpdate()` hanya apabila `visible` / `disabled` / `readonly` benar-benar berubah, atau apabila pengendali `$change` meminta render semula. Pengikatan nilai melanggan laluan `$field` mereka secara langsung — `HxLabel`, contohnya, mendaftarkan pendengar pada laluan terikat supaya penulisan model luaran menyegarkan teks.

Mutasi oleh itu mengejutkan komponen yang terikat pada laluan itu, bukan keseluruhan pokok React. Inilah sebabnya model besar boleh dikongsi oleh banyak komponen tanpa menjadikan setiap tekanan kekunci sebagai render seluruh pokok. Kosnya ialah model bukan state React: React tidak akan perasan mutasi langsung melainkan komponen melanggannya.
