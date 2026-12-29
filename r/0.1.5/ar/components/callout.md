# Callout

## الاستخدام الأساسي

رسالة تنبيه مضمّنة مع أيقونة ونص.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`، أو `'success'`، أو `'question'`، أو `'warn'`، أو `'error'`، أو عنصر أيقونة مخصص |
| `message` | `ReactNode` | — | محتوى الرسالة |

يمدّ `HxCalloutProps` النوع `HxFlexProps` (ما عدا `direction` و`wrap` و`children`)، لذا تُقبل جميع الخصائص `$model`، و`$field`، و`justifyContent`، و`alignItems`، و`alignContent`، و`gapX`، و`gapY`، و`border`، و`borderRadius`، و`paddingX/T/B`، وخصائص خلية flex/grid، وتمرير سمات البيانات. يوفّر `configHxCallout` الافتراضيات لـ `border` و`borderRadius` والحشو.

## تعيينات النوع

| `kind` | الأيقونة | اللون |
|--------|------|-------|
| `'info'` | `Info` | أزرق |
| `'success'` | `Success` | أخضر |
| `'question'` | `Question` | primary (أزرق) |
| `'warn'` | `Exclamation` | أصفر |
| `'error'` | `Error` | أحمر |

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<div>` القياسية. Callout عنصر للعرض فقط — ونادرًا ما يحتاج إلى مستمعي أحداث عمليًا.

## التكوين العام

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## نوع السؤال

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
