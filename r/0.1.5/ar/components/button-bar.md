# ButtonBar

## الاستخدام الأساسي

شريط أفقي يجمع الأزرار في قسمين: بادئ (يسار) وتالٍ (يمين). يمدّ `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | الأزرار على اليسار |
| `tailing` | `ReactNode` | — | الأزرار على اليمين |
| `gapX` | size token | `'xs'` | الفراغ الأفقي بين الأزرار |
| `gapY` | size token | `'xs'` | الفراغ العمودي بين الأزرار |
| `paddingX` | size token | `'lg'` | الحشو الأفقي |
| `paddingT` | size token | `'md'` | الحشو العلوي |
| `paddingB` | size token | `'md'` | الحشو السفلي |

يرث جميع خصائص `HxFlex` ما عدا `justifyContent` و`children`.

## منطق المحاذاة

| الحالة | `justify-content` |
|-------|-------------------|
| وجود `leading` و`tailing` معًا | `space-between` |
| `leading` فقط | `start` |
| `tailing` فقط | `end` |

تُكتب القيمة كـ `data-hx-justify-content` (`start` / `end`، وليس `flex-start` / `flex-end`).

## HxCompactButtonBar

مثل `HxButtonBar` لكن مع ضبط `paddingX` و`paddingT` و`paddingB` جميعها على `'none'`؛ وتبقى `gapX` / `gapY` على `'xs'`.

## أحداث DOM الأصلية

مثل `HxFlex`: تُمرَّر جميع أحداث `<div>`، ونادرًا ما تحتاج إليها حاوية التخطيط.

## التكوين العام

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## أزرار مجمّعة

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
