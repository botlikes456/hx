# Actions

## Penggunaan Dasar

Menu aksi dropdown — menggabungkan tombol pemicu dengan popup yang berisi item aksi.

`tailing` hanya menerima elemen `HxButton`, datar atau bersarang dalam array. Array datar adalah satu grup; array bersarang adalah grup yang dipisahkan garis pemisah. Elemen lain dicatat dan diabaikan. `leading` juga menerima `HxLabel` (dirender sebagai label pemicu) atau grup tombol (array `HxButton`, bukan fragment), dalam hal ini tombol ikon "More" (elipsis) ditambahkan untuk membuka popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Tombol popup dipaksa memakai `variant="ghost"`; `color` disisipkan hanya saat item tidak menetapkannya. Mengklik item menutup popup secara otomatis.

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif opsional |
| `$visible` | `VisiblePropValue<T>` | `true` | Tiga bentuk yang sama dengan `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Menonaktifkan pemicu dan menghapusnya dari urutan tab |
| `$change` | `ChangePropValue<T>` | — | Listener yang dipanggil dengan `(event, model, context)` saat path yang dipantau berubah |
| `color` | `HxColor` | `'primary'` | Warna tombol pemicu |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Varian tombol pemicu |
| `leading` | `HxActionsLeading` | — | Konten pemicu (klik untuk toggle popup); default-nya tombol "More" (elipsis) bila dihilangkan |
| `tailing` | `HxActionsTailing` | **wajib** | Konten dropdown popup |
| `zIndex` | `number` | `2000` | z-index popup; `configHxActions({zIndex})` menimpa default popup bersama |
| `gapToEdge` | `number` | `5` | Jarak minimum antara popup dan tepi viewport (px), bukan pemicu; berbagi default popup, `configHxActions({gapToEdge})` menimpanya |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / di atas pemicu alih-alih mendeteksi otomatis |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa perataan horizontal dengan pemicu; bersifat logis, sehingga dicerminkan pada RTL |

Ditambah prop kontainer `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY`, dan prop sel flex / grid; `direction` dan `wrap` ditetapkan ke `dir-x` / no-wrap pada pemicu).

## Sub-Komponen

`HxActionsLeadingContent` / `HxActionsTailingContent` internal **tidak** diekspor dari barrel paket. Tugasnya: leading menangani tampil/sembunyi, deteksi klik di luar, dan event keyboard; tailing merender popup dan mengelola hover melalui `data-hx-hover`.

Navigasi keyboard berputar dan melewati item yang nonaktif. Popup minimal selebar pemicunya (`sameWidthAtMinimum`).

## Navigasi Keyboard

- **Escape** — Tutup popup
- **Enter / Spasi** — Dengan popup terbuka, pilih item yang sedang di-hover
- **Panah Atas / Bawah** — Dengan popup tertutup, buka popup; dengan popup terbuka, pindahkan hover ke item sebelumnya / berikutnya

## Event DOM Native

Semua event pada tombol pemicu dan konten popup diteruskan. Dalam praktik, interaksi dilakukan melalui event konten `leading`/`tailing` sendiri (`onClick` pada item menu), dengan navigasi keyboard ditangani secara internal.

## Konfigurasi Global

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Aksi Berkelompok

`leading` menerima grup tombol; pemicu More (elipsis) ditambahkan untuk membuka popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
