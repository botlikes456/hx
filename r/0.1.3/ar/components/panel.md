# Panel

## الاستخدام الأساسي

لوحة قابلة للطي مع عنوان في الرأس ومنطقة محتوى في الجسم.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار الحقل في النموذج |
| `title` | `ReactNode` | — | محتوى عنوان الرأس |
| `border` | `boolean` | `true` | إظهار حدود اللوحة |
| `borderRadius` | `HxBorderRadius` | `'md'` | نصف قطر الحدود |
| `collapsible` | `boolean` | `false` | تفعيل زر الطي/التوسيع |
| `defaultCollapsed` | `boolean` | `false` | البدء مطوياً |
| `restoreScroll` | `boolean` | `true` | إعادة تمرير الجسم إلى الأعلى عند طي اللوحة، بحيث يبدأ التوسيع مجدداً من موضع التمرير الأولي |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | أعمدة شبكة CSS لمحتوى الجسم |
| `$domHeader` | HTML attributes | — | سمات إضافية على عنصر الرأس |
| `$domBody` | HTML attributes | — | سمات إضافية على عنصر الجسم |

خصائص تخطيط الرأس: `headerJustifyContent` (الافتراضي `'space-between'`)، `headerAlignItems` (`'start'`)، `headerAlignContent` (`'start'`)، `headerGapX`، `headerGapY`، `headerPaddingX`، `headerPaddingT`، `headerPaddingB`. خصائص تخطيط الجسم: `bodyJustifyItems`، `bodyJustifyContent`، `bodyAlignItems`، `bodyAlignContent` (جميعها `'normal'`)، `bodyGapX`، `bodyGapY`، `bodyPaddingX`، `bodyPaddingT`، `bodyPaddingB`. يوضع كل محتوى الجسم في شبكة CSS من `bodyColumns` عموداً.

تُورَث `$visible` و`$change` من `HxStdProps`.

## المكوّنات الفرعية

هذه المكوّنات الداخلية **غير** مُصدَّرة من نقطة التصدير الرئيسية للحزمة.

- **`HxPanelHeader`** — صف الرأس: العنوان مع زر طي مخصص بتصميم ghost (`data-hx-panel-collapse-button`). الرأس/العنوان نفسه غير قابل للنقر، ولا تُكتب سمة `aria-expanded`.
- **`HxPanelBody`** — منطقة محتوى الجسم. يبقى مُركّباً عند الطي؛ ويخفيه CSS الخاص بـ `data-hx-panel-collapsed` على العنصر الجذر.
- **`HxPanelProvider`** — سياق قائم على الأحداث: `checkCollapsed`، `collapse`، `expand`، ولكل منها مستمعات `on…` / `off…`.

## لوحة المفاتيح (الوضع القابل للطي)

- **Enter / Space** على **زر** الطي — تبديل الطي/التوسيع. العنوان ليس زراً ولا يستجيب للمفاتيح.

## أحداث DOM الأصلية

يمرّر زر الطي أحداث الزر؛ ويمرّر الجسم أحداث `<div>`. ويجري تشغيل الطي/التوسيع عدا ذلك عبر الزر المخصص.

## التكوين العام

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## لوحة قابلة للطي

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
