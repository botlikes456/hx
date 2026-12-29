# Actions

## Penggunaan Asas

Menu tindakan dropdown — menggabungkan butang pencetus dengan popup yang mengandungi item tindakan.

`tailing` hanya menerima elemen `HxButton`, sama ada rata atau bersarang dalam array. Array rata ialah satu kumpulan; array bersarang ialah kumpulan yang dipisahkan oleh pemisah. Mana-mana elemen lain akan dilog dan digugurkan. `leading` turut menerima `HxLabel` (dipaparkan sebagai label pencetus) atau kumpulan butang (array `HxButton`, bukan fragment), di mana butang ikon "More" (elipsis) ditambah untuk membuka popup.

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

Butang popup dipaksa kepada `variant="ghost"`; `color` hanya disuntik apabila item tidak menetapkannya. Mengklik item akan menutup popup secara automatik.

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif pilihan |
| `$visible` | `VisiblePropValue<T>` | `true` | Sama seperti tiga bentuk `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Melumpuhkan pencetus dan mengalihkannya daripada urutan tab |
| `$change` | `ChangePropValue<T>` | — | Pendengar yang dipanggil dengan `(event, model, context)` apabila laluan yang dipantau berubah |
| `color` | `HxColor` | `'primary'` | Warna butang pencetus |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Varian butang pencetus |
| `leading` | `HxActionsLeading` | — | Kandungan pencetus (klik untuk togol popup); lalai kepada butang "More" (elipsis) apabila ditinggalkan |
| `tailing` | `HxActionsTailing` | **wajib** | Kandungan dropdown popup |
| `zIndex` | `number` | `2000` | z-index popup; `configHxActions({zIndex})` mengatasi lalai popup dikongsi |
| `gapToEdge` | `number` | `5` | Jurang minimum antara popup dan tepi viewport (px), bukan pencetus; berkongsi lalai popup, `configHxActions({gapToEdge})` mengatasi |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / atas pencetus dan bukannya mengesan secara automatik |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa penjajaran mendatar dengan pencetus; logik, jadi ia dicerminkan dalam RTL |

Tambah prop bekas `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` dan prop sel flex / grid; `direction` dan `wrap` ditetapkan kepada `dir-x` / no-wrap pada pencetus).

## Sub-Komponen

Dalaman `HxActionsLeadingContent` / `HxActionsTailingContent` **tidak** dieksport daripada barrel pakej. Tugasnya: leading mengendalikan tunjuk/sembunyi, pengesanan klik di luar dan peristiwa papan kekunci; tailing memaparkan popup dan mengurus hover melalui `data-hx-hover`.

Navigasi papan kekunci berpusing dan melangkau item yang dilumpuhkan. Popup sekurang-kurangnya selebar pencetus (`sameWidthAtMinimum`).

## Navigasi Papan Kekunci

- **Escape** — Tutup popup
- **Enter / Space** — Apabila popup terbuka, pilih item yang sedang dihover
- **Anak panah Atas / Bawah** — Apabila popup tertutup, bukanya; apabila terbuka, gerakkan hover ke item sebelumnya / seterusnya

## Peristiwa DOM Asli

Semua peristiwa pada butang pencetus dan kandungan popup diteruskan. Dalam praktiknya, interaksi dibuat melalui peristiwa kandungan `leading`/`tailing` itu sendiri (`onClick` pada item menu), dengan navigasi papan kekunci dikendalikan secara dalaman.

## Konfigurasi Global

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Tindakan Berkumpulan

`leading` menerima kumpulan butang; pencetus More (elipsis) ditambah untuk membuka popup.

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
