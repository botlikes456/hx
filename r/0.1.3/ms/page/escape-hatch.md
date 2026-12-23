# Pintu Keluar

Kebanyakan komponen HX mempunyai nod halaman khusus. Dua pintu keluar meliputi selebihnya: `hxc` untuk komponen HX yang mengikut konvensyen prop HX, dan `rc` untuk komponen React standard atau tag asli.

## `hxc`

Pembina: `hxc(component, options?, children?)`.

Merender komponen React HX dengan prop berkongsi halaman. `component` diperlukan (jenis komponen atau nama tag). Pilihan dipecahkan secara automatik:

- Medan HX berkongsi yang disimpan pada nod: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` dan `$tooltip`.
- Setiap pilihan lain kekal dalam `props` dan dihantar kepada komponen tanpa perubahan.

Komponen menerima prop gaya HX: `$model`/`$field`, keadaan reaktif, token susun atur biasa HX, kumpulan DOM dan tooltip yang dirender. `$children` dirender sebagai kandungan halaman dan dihantar sebagai anak React. Apabila `$model` ditinggalkan, bekas susun atur HX induk boleh menyediakannya melalui penyebaran model biasa mereka. `hxc` sendiri bukan sempadan penyebaran, tetapi ia juga tidak menambah penyebaran sendiri.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Gunakan `hxc` hanya untuk komponen HX yang tiada pembina semantik. `hxc` mengesahkan medan berkongsi, kehadiran komponen, bentuk `props` dan kumpulan DOM. Pembina semantik seperti `input(...)` sentiasa lebih diutamakan: ia mendokumenkan nod, memilih pembalut yang betul, dan mendedahkan prop khusus komponen pada peringkat atas.

## `rc`

Pembina: `rc(component, props?, children?)`.

Pintu keluar lanjutan untuk komponen React standard atau tag asli tanpa pengendalian prop HX. `props` dihantar apa adanya; anak dirender sebagai kandungan halaman dan dihantar sebagai anak kedudukan. `component` diperlukan (jenis komponen, komponen `forwardRef`/`memo`, atau nama tag).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` tidak menyelesaikan prop HX, `$model`/`$field`, `$attrs`, `$style`, `$events` atau `$tooltip`; ia hanya menghantar `props` dan anak yang dirender. Gunakan `hxc` untuk komponen HX, dan utamakan pembina semantik untuk komponen HX yang memilikinya.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
