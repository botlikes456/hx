# Komponen PenetrableBasic

## Penggunaan Asas

Komponen yang dijana oleh kilang yang membalut elemen HTML asli dengan penyebaran automatik `$model`. Semua atribut tambahan disebarkan ke elemen DOM asas.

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

## Props Umum

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif (disebar secara automatik kepada anak) |

Semua prop lain diteruskan ke elemen HTML asas, termasuk peristiwa DOM asli untuk jenis elemen tersebut. `ref` juga diteruskan ke elemen asas, jadi komponen ini boleh digunakan dengan sasaran fokus, pengukuran atau skrol.

Prop sistem reka bentuk seperti `paddingX` **tidak** ditafsirkan di sini — hanya `$model` digunakan; semua yang lain menjadi atribut DOM mentah. Gunakan `style` atau `className` untuk susun atur.

Kilang dieksport sebagai `PenetrableBasic(tag)`, yang mengembalikan komponen dengan penyebaran `$model` dan penerusan ref yang sama. Komponen bernama di bawah ialah contoh pratakrifnya.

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

## Elemen Tajuk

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

## Elemen Senarai

| Komponen | Tag | Komponen | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Menyebarkan `$model` kepada anak tanpa menambah pembalut DOM. `$model` **wajib** di sini, dan penyebaran hanya sampai kepada komponen hx — elemen asli tidak menerima apa-apa:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Rangka Halaman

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
