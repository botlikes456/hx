# Tabs

## Penggunaan Asas

Kandungan bertab dengan navigasi pengepala dan pertukaran badan. Setiap tab ditakrifkan sebagai objek dalam tatasusunan `content`.

Penunjuk tab aktif dan skrol pengepala menggunakan offset logik. Dalam arah RTL, tab disusun dari kanan ke kiri, penunjuk diposisikan dari tepi sebaris-mula (kanan), dan dropdown tab lebih limpahan melekat pada tepi sebaris-akhir (kiri).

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

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif, dihantar ke semua badan tab |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model bersarang |
| `content` | `HxTab[]` | **wajib** | Tatasusunan definisi tab |
| `border` | `boolean` | `false` | Paparkan sempadan di sekeliling jalur pengepala dan kawasan kandungan; apabila dihidupkan, penunjuk aktif yang meluncur disembunyikan |
| `borderRadius` | `HxTabsBorderRadius` | — | Jejari sempadan |
| `contentPaddingX` | `HxTabsPaddingX` | — | Padding mendatar badan. Sandaran 12px terpakai hanya apabila kedua-dua `padding-x` dan `padding-y` tidak ditetapkan |
| `contentPaddingT` | `HxTabsPaddingT` | — | Padding atas badan |
| `contentPaddingB` | `HxTabsPaddingB` | — | Padding bawah badan |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Paparan CSS untuk kandungan badan tab |
| `restoreScroll` | `boolean` | `true` | Pulihkan kedudukan skrol apabila kembali ke tab yang pernah dilihat |

## Definisi HxTab

Setiap elemen dalam `content`:

| Prop | Jenis | Wajib | Keterangan |
|------|------|----------|-------------|
| `mark` | `string` | tidak | Pengecam unik yang digunakan untuk navigasi program dan sebagai nilai `data-hx-tab-mark` |
| `header` | `ReactNode` | tidak | Kandungan yang dipaparkan dalam pengepala tab |
| `body` | `ReactNode` | tidak | Kandungan yang dipaparkan apabila tab ini aktif |
| `defaultActive` | `boolean` | tidak | Tab aktif pada mulanya; jika tidak, tab pertama aktif |
| `$visible` | `VisiblePropValue<T>` | tidak | Boolean, fungsi yang dinilai semasa pemasangan / render semula induk, atau monitor `{on, handle}`. Tab tersembunyi masih dipaparkan dengan `data-hx-visible="no"`; badannya kekal dipasang (badan tidak aktif ialah `display: none`), jadi state tab dikekalkan. Tab tersembunyi tidak pernah masuk ke dropdown lebih limpahan dan tidak boleh diaktifkan, termasuk melalui `active()`. Apabila tab aktif menjadi tersembunyi, pengaktifan maju secara automatik ke tab tersedia terdekat |
| `$disabled` | `DisabledPropValue<T>` | tidak | Boolean, fungsi yang dinilai semasa pemasangan / render semula induk, atau monitor `{on, handle}` — tidak boleh dipilih; tab aktif yang menjadi dilumpuhkan maju secara automatik dengan cara yang sama |

## Sub-Komponen

Komponen dalaman `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **tidak** dieksport daripada barrel pakej.

- **`HxTabsHeader`** — Baris pengepala tab, termasuk penunjuk aktif yang meluncur dan pemilih "lebih" limpahan
- **`HxTabsBody`** — Bekas untuk semua badan tab
- **`HxTabHeader`** — Pengepala tab individu (klik atau papan kekunci untuk menukar)
- **`HxTabBody`** — Badan tab individu; badan tidak aktif kekal dipasang dan disembunyikan dengan `display: none`

## Navigasi Papan Kekunci

- **Enter / Space** — Aktifkan pengepala tab yang difokus
- **Tab** — Gerakkan fokus ke dalam baris pengepala / kandungan tab aktif menggunakan susunan biasa pelayar

Tiada navigasi Anak Panah Kiri / Kanan pada peringkat kumpulan. Setiap pengepala ialah hentian tab tersendiri.

## Hooks

- `useHxTabs()` — konteks bekas dipacu peristiwa: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, setiap satu dengan pendengar `on…` / `off…`
- `useHxTabHeader()` — konteks pengepala tab dipacu peristiwa: `checkActive`, `active`, pendaftaran pendengar sahaja
- `useHxTabBody()` — konteks badan tab dipacu peristiwa: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — membolehkan komponen dalam tab mengaktifkan tab sendiri

Hook ini dieksport daripada barrel pakej. Dari luar subtree tabs, capai melalui hierarki: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (lihat [Hooks](/components/hooks#usehxhierarchy)).

## Peristiwa DOM Asli

Semua peristiwa dihantar ke hadapan. Dalam praktiknya, penukaran tab dikendalikan secara dalaman melalui klik pengepala dan navigasi papan kekunci. `onClick` pada pengepala tab tersedia tetapi biasanya tidak diperlukan — bertindak balas melalui pengikatan `$model` atau konteks kongsi sebaliknya.

## Konfigurasi Global

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Tab Dilumpuhkan

## Tanpa Sempadan

`border` dimatikan secara lalai: penunjuk aktif yang meluncur dipaparkan, dan tiada bingkai dilukis di sekeliling pengepala atau badan.

## Tab Lebih Limpahan

Apabila pengepala kehabisan ruang, tab yang selebihnya runtuh ke dalam dropdown "lebih" yang dipaku pada hujung sebaris (tepi kiri dalam RTL).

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
