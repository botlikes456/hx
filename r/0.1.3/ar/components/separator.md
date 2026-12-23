# Separator

## الاستخدام الأساسي

خط فاصل مرئي. يُعرض باسم `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | الاتجاه. `'dir-x'` = أفقي، `'dir-y'` = عمودي |
| `color` | `HxColor` | — | لون الخط |
| `size` | size token | — | طول الخط (أفقي) أو ارتفاعه (عمودي). السماكة ثابتة عند 1px |
| `marginX` | size token | `none` | الهامش الأفقي |
| `marginY` | size token | `none` | الهامش العمودي |
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<div>` القياسية. وبصفته فاصلاً مرئياً، نادراً ما تكون مستمعات أحداث DOM مطلوبة عملياً.

## التكوين العام

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## فاصل عمودي

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
