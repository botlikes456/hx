# Escape Hatch

Sebagian besar komponen HX memiliki node halaman khusus. Dua escape hatch mencakup sisanya: `hxc` untuk komponen HX yang mengikuti konvensi prop HX, dan `rc` untuk komponen React standar atau tag native.

## `hxc`

Konstruktor: `hxc(component, options?, children?)`.

Merender komponen React HX dengan prop bersama halaman. `component` wajib (tipe komponen atau nama tag). Opsi dipisah secara otomatis:

- Field HX bersama yang disimpan di node: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events`, dan `$tooltip`.
- Semua opsi lainnya tetap di `props` dan diteruskan ke komponen tanpa perubahan.

Komponen menerima prop bergaya HX: `$model`/`$field`, state reaktif, token tata letak umum HX, grup DOM, dan tooltip yang dirender. `$children` dirender sebagai konten halaman dan diteruskan sebagai children React. Saat `$model` dihilangkan, kontainer tata letak HX induk dapat menyediakannya melalui propagasi model normalnya. `hxc` sendiri bukan batas propagasi, tetapi juga tidak menambahkan propagasi atas inisiatifnya sendiri.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Gunakan `hxc` hanya untuk komponen HX yang tidak memiliki konstruktor semantik. `hxc` memvalidasi field bersama, keberadaan komponen, bentuk `props`, dan grup DOM. Konstruktor semantik seperti `input(...)` selalu lebih diutamakan: ia mendokumentasikan node, memilih wrapper yang tepat, dan mengekspos prop khusus komponen di tingkat atas.

## `rc`

Konstruktor: `rc(component, props?, children?)`.

Escape hatch lanjutan untuk komponen React standar atau tag native tanpa penanganan prop HX. `props` diteruskan apa adanya; children dirender sebagai konten halaman dan diteruskan sebagai children posisional. `component` wajib (tipe komponen, komponen `forwardRef`/`memo`, atau nama tag).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` tidak me-resolve prop HX, `$model`/`$field`, `$attrs`, `$style`, `$events`, atau `$tooltip`; ia hanya meneruskan `props` dan children yang dirender. Gunakan `hxc` untuk komponen HX, dan utamakan konstruktor semantik untuk komponen HX yang memilikinya.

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
