# @hxbl/data

Pengurusan data reaktif berasaskan proksi untuk TypeScript. Tiada kebergantungan, boleh digoncang pokok, keselamatan jenis penuh.

## Ciri Teras

- **Kereaktifan bersarang** — objek dan tatasusunan dibalut secara automatik dalam proksi
- **Penjejakan perubahan berasaskan laluan** — langgan perubahan pada sebarang kedalaman dengan laluan notasi titik
- **Pendengaran kad liar** — padankan semua perubahan (`*`), subpokok cabang (`user.*`), atau mana-mana satu segmen (`items.*.name`)
- **Navigasi hierarki** — jelajahi naik/turun pokok reaktif: induk, akar, penyelesaian laluan
- **Pembatalan** — buka bungkusan objek reaktif kembali kepada JavaScript biasa
- **Utiliti laluan bertaip** — `get`/`set` mendalam yang selamat dengan inferens jenis penuh

## Pemasangan

```bash
pnpm add @hxbl/data
```

## Contoh Pantas

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Peta API

| Kategori | API | Penerangan |
|----------|-----|-------------|
| Penciptaan | `reactive()` | Cipta objek akar reaktif (tatasusunan mesti bersarang, bukan akar) |
| Pendengaran | `ERO.on()` | Langgan perubahan |
| | `ERO.off()` | Nyahlanggan |
| | `ERO.emit()` | Cetuskan peristiwa perubahan secara manual |
| | `ERO.changeEventOf()` | Bina peristiwa perubahan tanpa mencetusnya |
| Pemeriksaan | `ERO.isReactiveRoot()` | Semak sama ada objek ialah akar reaktif |
| | `ERO.isReactiveObject()` | Semak sama ada objek adalah reaktif |
| Navigasi | `ERO.rootOf()` | Dapatkan akar daripada mana-mana objek bersarang |
| | `ERO.parentOf()` | Dapatkan induk |
| | `ERO.pathOf()` | Selesaikan laluan ke/daripada mana-mana nod |
| | `ERO.pathToRoot()` | Dapatkan laluan mutlak daripada akar |
| | `ERO.pathToParent()` | Dapatkan segmen laluan daripada induk |
| | `ERO.loosePathOf()` | Seperti `pathOf`, tetapi mengembalikan `undefined` untuk input null |
| Akses nilai | `ERO.getValue()` | Dapatkan nilai pada laluan (biasa atau reaktif) |
| | `ERO.setValue()` | Tetapkan nilai pada laluan (mencetuskan peristiwa) |
| | `ERO.setValueSilent()` | Tetapkan nilai tanpa peristiwa |
| Pembatalan | `ERO.revoke()` | Buka bungkusan reaktif → objek biasa |
| Utiliti | `ERO.fake()` | Cipta objek reaktif tiruan |
| | `get()` / `set()` | Penjelajahan laluan peringkat rendah |
| | `parsePath()` | Huraikan `"a.b.[0].c"` menjadi segmen |
| | `EventEmitter` | Pub/sub berdiri sendiri |
