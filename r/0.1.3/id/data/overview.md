# @hxbl/data

Manajemen data reaktif berbasis proxy untuk TypeScript. Tanpa dependensi, dapat di-tree-shake, keamanan tipe penuh.

## Fitur Utama

- **Reaktivitas bersarang** — objek dan array otomatis dibungkus dalam proxy
- **Pelacakan perubahan berbasis path** — berlangganan ke perubahan di kedalaman mana pun dengan path notasi titik
- **Pendengaran wildcard** — cocokkan semua perubahan (`*`), subtree cabang (`user.*`), atau segmen tunggal mana pun (`items.*.name`)
- **Navigasi hierarki** — naik/turun pohon reaktif: parent, root, resolusi path
- **Revokasi** — membuka kembali objek reaktif menjadi JavaScript biasa
- **Utilitas path bertipe** — `get`/`set` mendalam yang aman dengan inferensi tipe penuh

## Instalasi

```bash
pnpm add @hxbl/data
```

## Contoh Cepat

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

| Kategori | API | Deskripsi |
|----------|-----|-------------|
| Pembuatan | `reactive()` | Membuat objek root reaktif (array harus bersarang, bukan root) |
| Pendengaran | `ERO.on()` | Berlangganan ke perubahan |
| | `ERO.off()` | Berhenti berlangganan |
| | `ERO.emit()` | Memicu event perubahan secara manual |
| | `ERO.changeEventOf()` | Membangun event perubahan tanpa memancarkannya |
| Inspeksi | `ERO.isReactiveRoot()` | Memeriksa apakah objek adalah root reaktif |
| | `ERO.isReactiveObject()` | Memeriksa apakah objek bersifat reaktif |
| Navigasi | `ERO.rootOf()` | Mendapatkan root dari objek bersarang mana pun |
| | `ERO.parentOf()` | Mendapatkan parent |
| | `ERO.pathOf()` | Me-resolve path ke/dari node mana pun |
| | `ERO.pathToRoot()` | Mendapatkan path absolut dari root |
| | `ERO.pathToParent()` | Mendapatkan segmen path dari parent |
| | `ERO.loosePathOf()` | Seperti `pathOf`, tetapi mengembalikan `undefined` untuk input null |
| Akses nilai | `ERO.getValue()` | Mendapatkan nilai pada path (biasa atau reaktif) |
| | `ERO.setValue()` | Menetapkan nilai pada path (memicu event) |
| | `ERO.setValueSilent()` | Menetapkan nilai tanpa event |
| Revokasi | `ERO.revoke()` | Membuka reaktif → objek biasa |
| Utilitas | `ERO.fake()` | Membuat objek reaktif stub |
| | `get()` / `set()` | Penelusuran path tingkat rendah |
| | `parsePath()` | Mengurai `"a.b.[0].c"` menjadi segmen |
| | `EventEmitter` | Pub/sub mandiri |
