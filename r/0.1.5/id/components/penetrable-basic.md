# Komponen PenetrableBasic

## Penggunaan Dasar

Komponen yang dihasilkan pabrik yang membungkus elemen HTML native dengan propagasi otomatis `$model`. Semua atribut tambahan di-spread ke elemen DOM yang mendasarinya.

```tsx
<HxMain $model={form}>
  <HxHeader>
    <HxH1>Dashboard</HxH1>
  </HxHeader>
  <HxSection style={{paddingInline: 16}}>
    <HxP>Welcome back.</HxP>
  </HxSection>
</HxMain>
```

## Prop Umum

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (otomatis dipropagasikan ke anak) |

Semua prop lain diteruskan ke elemen HTML yang mendasarinya, termasuk event DOM native untuk tipe elemen tersebut. `ref` juga diteruskan ke elemen yang mendasarinya, sehingga komponen ini dapat digunakan sebagai target fokus, pengukuran, atau scroll.

Prop sistem desain seperti `paddingX` **tidak** ditafsirkan di sini — hanya `$model` yang dikonsumsi; sisanya menjadi atribut DOM mentah. Gunakan `style` atau `className` untuk tata letak.

Pabriknya diekspor sebagai `PenetrableBasic(tag)`, yang mengembalikan komponen dengan propagasi `$model` dan penerusan ref yang sama. Komponen bernama di bawah ini adalah instance yang telah ditetapkan.

## Elemen Semantik

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Elemen Generik

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Elemen Judul

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Elemen Teks

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Elemen Daftar

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Mempropagasikan `$model` ke anak tanpa menambahkan pembungkus DOM. `$model` **wajib** di sini, dan propagasinya hanya mencapai komponen hx — elemen native tidak menerima apa pun:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Kerangka Halaman

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
			<HxP>Everything below the header flows in normal document order.</HxP>
			<HxButton text="Get started"/>
		</HxSection>
	</HxMain>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16}}>
			<HxP>Welcome back.</HxP>
		</HxSection>
	</HxMain>
);
```
