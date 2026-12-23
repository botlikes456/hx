# Tabs

## الاستخدام الأساسي

محتوى بتبويبات مع تنقل في الرأس وتبديل للجسم. كل تبويب يُعرَّف ككائن في مصفوفة `content`.

يستخدم مؤشر التبويب النشط وتمرير الرأس إزاحات منطقية. في اتجاه RTL تُرتَّب التبويبات من اليمين إلى اليسار، ويتموضع المؤشر من الحافة المنطقية للبداية (اليمين)، وتلتصق قائمة التبويبات الإضافية المنسدلة بالحافة المنطقية للنهاية (اليسار).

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

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي، يُمرَّر إلى جميع أجسام التبويبات |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل متداخل في النموذج |
| `content` | `HxTab[]` | **مطلوب** | مصفوفة تعريفات التبويبات |
| `border` | `boolean` | `false` | إظهار إطار حول شريط الرأس ومنطقة المحتوى؛ وعند التفعيل يُخفى مؤشر التبويب النشط المتحرك |
| `borderRadius` | `HxTabsBorderRadius` | — | نصف قطر الحدود |
| `contentPaddingX` | `HxTabsPaddingX` | — | الحشوة الأفقية للجسم. تنطبق القيمة الاحتياطية 12px فقط عندما لا تُضبط `padding-x` ولا `padding-y` |
| `contentPaddingT` | `HxTabsPaddingT` | — | الحشوة العليا للجسم |
| `contentPaddingB` | `HxTabsPaddingB` | — | الحشوة السفلى للجسم |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | قيمة display في CSS لمحتوى جسم التبويب |
| `restoreScroll` | `boolean` | `true` | استعادة موضع التمرير عند العودة إلى تبويب سبق عرضه |

## تعريف HxTab

كل عنصر في `content`:

| الخاصية | النوع | مطلوب | الوصف |
|------|------|----------|-------------|
| `mark` | `string` | لا | معرّف فريد يُستخدم للتنقل البرمجي وكقيمة لـ `data-hx-tab-mark` |
| `header` | `ReactNode` | لا | المحتوى المعروض في رأس التبويب |
| `body` | `ReactNode` | لا | المحتوى المعروض عندما يكون هذا التبويب نشطاً |
| `defaultActive` | `boolean` | لا | التبويب النشط مبدئياً؛ وإلا يكون التبويب الأول نشطاً |
| `$visible` | `VisiblePropValue<T>` | لا | قيمة منطقية، أو دالة تُقيَّم عند التركيب / إعادة عرض الأب، أو مراقب `{on, handle}`. تبقى التبويبات المخفية معروضة مع `data-hx-visible="no"`؛ وتبقى أجسامها مُركّبة (الأجسام غير النشطة تحمل `display: none`)، لذا تُحفظ حالة التبويب. لا تدخل التبويبات المخفية أبداً في قائمة التبويبات الإضافية المنسدلة ولا يمكن تفعيلها، بما في ذلك عبر `active()`. وعندما يتحول التبويب النشط إلى مخفي، يتقدم التفعيل تلقائياً إلى أقرب تبويب متاح |
| `$disabled` | `DisabledPropValue<T>` | لا | قيمة منطقية، أو دالة تُقيَّم عند التركيب / إعادة عرض الأب، أو مراقب `{on, handle}` — لا يمكن اختياره؛ والتبويب النشط الذي يتحول إلى معطّل يتقدم تلقائياً بالطريقة نفسها |

## المكوّنات الفرعية

المكوّنات الداخلية `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **غير** مُصدَّرة من نقطة التصدير الرئيسية للحزمة.

- **`HxTabsHeader`** — صف رؤوس التبويبات، بما في ذلك مؤشر التبويب النشط المتحرك ومحدد "المزيد" للتبويبات الفائضة
- **`HxTabsBody`** — حاوية لجميع أجسام التبويبات
- **`HxTabHeader`** — رأس تبويب فردي (النقر أو لوحة المفاتيح للتبديل)
- **`HxTabBody`** — جسم تبويب فردي؛ تبقى الأجسام غير النشطة مُركّبة وتُخفى باستخدام `display: none`

## التنقل بلوحة المفاتيح

- **Enter / Space** — تفعيل رأس التبويب الذي يحمل التركيز
- **Tab** — نقل التركيز إلى صف الرأس / محتوى التبويب النشط وفق الترتيب الطبيعي للمتصفح

لا يوجد تنقل بالأسهم يميناً/يساراً على مستوى المجموعة. كل رأس نقطة تركيز مستقلة.

## الخطافات (Hooks)

- `useHxTabs()` — سياق حاوية قائم على الأحداث: `getActiveMarkAndIndex`، `checkActive`، `checkActiveable`، `active`، `doActive`، `activeChanged`، ولكل منها مستمعات `on…` / `off…`
- `useHxTabHeader()` — سياق رأس تبويب قائم على الأحداث: `checkActive`، `active`، وتسجيل المستمعات فقط
- `useHxTabBody()` — سياق جسم تبويب قائم على الأحداث: `checkActive`، `checkActiveable`، `active({markOrIndex, activeCheck?, activeableCheck?})` — يتيح لمكوّن داخل تبويب تفعيل تبويب بنفسه

هذه الخطافات مُصدَّرة من نقطة التصدير الرئيسية للحزمة. ومن خارج شجرة تبويبات، يمكن الوصول إليها عبر التسلسل الهرمي: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (انظر [Hooks](/components/hooks#usehxhierarchy)).

## أحداث DOM الأصلية

تُمرَّر جميع الأحداث. عملياً، يُدار تبديل التبويبات داخلياً عبر نقرات الرأس والتنقل بلوحة المفاتيح. `onClick` متاح على رؤوس التبويبات لكنه عادةً غير ضروري — تفاعل عبر روابط `$model` أو السياق المشترك عوضاً عن ذلك.

## التكوين العام

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## تبويب معطّل

## بدون حدود

`border` مطفأ افتراضياً: يظهر مؤشر التبويب النشط المتحرك، ولا يُرسم إطار حول الرأس أو الجسم.

## تبويبات المزيد الفائضة

عندما تضيق المساحة المتاحة في الرأس، تنطوي التبويبات المتبقية في قائمة "المزيد" منسدلة ملتصقة بالنهاية المنطقية (الحافة اليسرى في RTL).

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
