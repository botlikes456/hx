# คอมโพเนนต์ PenetrableBasic

## การใช้งานพื้นฐาน

คอมโพเนนต์ที่สร้างโดย factory ซึ่งห่อองค์ประกอบ HTML แบบเนทีฟพร้อมการกระจาย `$model` โดยอัตโนมัติ แอตทริบิวต์เพิ่มเติมทั้งหมดจะถูกกระจายไปยังองค์ประกอบ DOM ด้านใต้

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

## พร็อพทั่วไป

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ (กระจายไปยังลูกโดยอัตโนมัติ) |

พร็อพอื่นทั้งหมดจะถูกส่งต่อไปยังองค์ประกอบ HTML ด้านใต้ รวมถึงเหตุการณ์ DOM แบบเนทีฟขององค์ประกอบประเภทนั้น `ref` ก็ถูกส่งต่อไปยังองค์ประกอบด้านใต้เช่นกัน ดังนั้นคอมโพเนนต์เหล่านี้จึงใช้เป็นเป้าหมายสำหรับโฟกัส การวัด หรือการเลื่อนได้

พร็อพของระบบออกแบบเช่น `paddingX` จะ **ไม่** ถูกตีความที่นี่ — มีเพียง `$model` เท่านั้นที่ถูกใช้ ส่วนอื่นทั้งหมดจะกลายเป็นแอตทริบิวต์ DOM ดิบ ให้ใช้ `style` หรือ `className` สำหรับเลย์เอาต์

factory ถูกส่งออกเป็น `PenetrableBasic(tag)` ซึ่งคืนคอมโพเนนต์ที่มีการกระจาย `$model` และการส่งต่อ ref แบบเดียวกัน คอมโพเนนต์ที่มีชื่อด้านล่างเป็นอินสแตนซ์ที่กำหนดไว้ล่วงหน้า

## องค์ประกอบเชิงความหมาย

| คอมโพเนนต์ | แท็ก | คอมโพเนนต์ | แท็ก |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## องค์ประกอบทั่วไป

| คอมโพเนนต์ | แท็ก | คอมโพเนนต์ | แท็ก |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## องค์ประกอบหัวเรื่อง

| คอมโพเนนต์ | แท็ก | คอมโพเนนต์ | แท็ก |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## องค์ประกอบข้อความ

| คอมโพเนนต์ | แท็ก | คอมโพเนนต์ | แท็ก |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## องค์ประกอบรายการ

| คอมโพเนนต์ | แท็ก | คอมโพเนนต์ | แท็ก |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

กระจาย `$model` ไปยังลูกโดยไม่เพิ่มตัวห่อ DOM `$model` เป็น **สิ่งจำเป็น** ที่นี่ และการกระจายจะไปถึงเฉพาะคอมโพเนนต์ hx เท่านั้น — องค์ประกอบเนทีฟจะไม่ได้รับอะไรเลย:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## โครงหน้ากระดาษ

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
