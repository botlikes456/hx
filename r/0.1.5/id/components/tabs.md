# Tabs

## Penggunaan Dasar

Konten bertab dengan navigasi header dan penggantian body. Setiap tab didefinisikan sebagai objek dalam array `content`.

Indikator tab aktif dan scrolling header menggunakan offset logis. Dalam arah RTL, tab ditata dari kanan ke kiri, indikator diposisikan dari tepi inline-start (kanan), dan dropdown tab lebih yang meluap menempel ke tepi inline-end (kiri).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif, diteruskan ke semua body tab |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model bersarang |
| `content` | `HxTab[]` | **wajib** | Array definisi tab |
| `border` | `boolean` | `false` | Tampilkan border di sekitar strip header dan area konten; saat aktif, indikator aktif yang meluncur disembunyikan |
| `borderRadius` | `HxTabsBorderRadius` | — | Radius border |
| `contentPaddingX` | `HxTabsPaddingX` | — | Padding horizontal body. Fallback 12px hanya berlaku bila `padding-x` maupun `padding-y` tidak ditetapkan |
| `contentPaddingT` | `HxTabsPaddingT` | — | Padding atas body |
| `contentPaddingB` | `HxTabsPaddingB` | — | Padding bawah body |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Display CSS untuk konten body tab |
| `restoreScroll` | `boolean` | `true` | Pulihkan posisi scroll saat kembali ke tab yang sebelumnya dilihat |

## Definisi HxTab

Setiap elemen di `content`:

| Prop | Tipe | Wajib | Deskripsi |
|------|------|----------|-------------|
| `mark` | `string` | tidak | Pengidentifikasi unik yang digunakan untuk navigasi terprogram dan sebagai nilai `data-hx-tab-mark` |
| `header` | `ReactNode` | tidak | Konten yang dirender di header tab |
| `body` | `ReactNode` | tidak | Konten yang dirender saat tab ini aktif |
| `defaultActive` | `boolean` | tidak | Tab yang awalnya aktif; jika tidak, tab pertama yang aktif |
| `$visible` | `VisiblePropValue<T>` | tidak | Boolean, fungsi yang dievaluasi saat mount / render ulang induk, atau monitor `{on, handle}`. Tab tersembunyi tetap dirender dengan `data-hx-visible="no"`; body-nya tetap ter-mount (body tidak aktif `display: none`), sehingga state tab dipertahankan. Tab tersembunyi tidak pernah masuk ke dropdown lebih dan tidak dapat diaktifkan, termasuk melalui `active()`. Saat tab aktif menjadi tersembunyi, aktivasi maju otomatis ke tab tersedia terdekat |
| `$disabled` | `DisabledPropValue<T>` | tidak | Boolean, fungsi yang dievaluasi saat mount / render ulang induk, atau monitor `{on, handle}` — tidak dapat dipilih; tab aktif yang menjadi nonaktif maju otomatis dengan cara yang sama |

## Sub-Komponen

`HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` internal **tidak** diekspor dari barrel paket.

- **`HxTabsHeader`** — Baris header tab, termasuk indikator aktif yang meluncur dan pemilih "lebih" saat meluap
- **`HxTabsBody`** — Kontainer untuk semua body tab
- **`HxTabHeader`** — Header tab individual (klik atau keyboard untuk beralih)
- **`HxTabBody`** — Body tab individual; body tidak aktif tetap ter-mount dan disembunyikan dengan `display: none`

## Navigasi Keyboard

- **Enter / Spasi** — Aktifkan header tab yang sedang fokus
- **Tab** — Pindahkan fokus ke baris header / konten tab aktif menggunakan urutan normal browser

Tidak ada navigasi Panah Kiri / Kanan di tingkat grup. Setiap header adalah tab stop sendiri.

## Hooks

- `useHxTabs()` — context kontainer berbasis event: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, masing-masing dengan listener `on…` / `off…`
- `useHxTabHeader()` — context header tab berbasis event: `checkActive`, `active`, pendaftaran listener saja
- `useHxTabBody()` — context body tab berbasis event: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — memungkinkan komponen di dalam tab mengaktifkan tab itu sendiri

Hook ini diekspor dari barrel paket. Dari luar subtree tabs, jangkau melalui hierarki: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (lihat [Hooks](/components/hooks#usehxhierarchy)).

## Event DOM Native

Semua event diteruskan. Dalam praktik, perpindahan tab ditangani secara internal melalui klik header dan navigasi keyboard. `onClick` pada header tab tersedia tetapi biasanya tidak perlu — bereaksilah melalui pengikatan `$model` atau context bersama.

## Konfigurasi Global

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Tab Nonaktif

## Tanpa Border

`border` mati secara default: indikator aktif yang meluncur ditampilkan, dan tidak ada bingkai yang digambar di sekitar header atau body.

## Tab Lebih Saat Meluap

Saat header kehabisan ruang, tab yang tersisa diciutkan menjadi dropdown "lebih" yang dipin ke ujung inline (tepi kiri pada RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
