# Overlay

## الاستخدام الأساسي

مكوّن التراكب الأساسي — نظام نوافذ منبثقة/أدراج/إشعارات قائم على portal. يُعرض المحتوى في `document.body` عبر جذر portal. يُستخدم عادةً عبر المكوّنات الأعلى مستوى (`HxAlert`، `HxToast`، `HxDialog`، `HxDrawer`).

تتطلب التراكبات وجود `HxOverlayProvider` في الشجرة؛ و`HxRoot` يتضمنه بالفعل. كل تراكب هو **قالب**: `id` مطلوب، ولا يعرض المكوّن شيئاً حتى تُستدعى `useHxOverlay().show(id, $model)`، ويمكن عرض المعرّف نفسه مراراً لإنتاج نسخ متزامنة. يستخدم التموضع وحركات الانزلاق خصائص منطقية، لذا في اتجاه RTL تنعكس الأدراج والإشعارات إلى الحافة المقابلة.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `id` | `string` | — | **مطلوب.** معرّف القالب المستخدم في `show()` |
| `role` | `HxOverlayRole` | — | نوع التراكب (انظر أدناه) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | عرض المحتوى |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | أقصى ارتفاع للمحتوى |
| `zIndex` | `number` | `1000` | قيمة z-index في CSS. القيمة الافتراضية (وكذلك القيمة المضبوطة عبر `configHxOverlay`) تُثبَّت على الأقل عند `10`؛ أما خاصية `zIndex` لكل نسخة فتُستخدم كما هي |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | إغلاق التراكب عند النقر على الخلفية |
| `hideOnEscape` | `boolean` | config (`false`) | إغلاق التراكب عند ضغط مفتاح Escape |
| `autoGrabFocus` | `boolean` | `true` | عند الفتح، يُركّز على `[data-hx-first-element]` (أو أول عنصر قابل للتركيز)؛ ويُرجع إلى حاوية المحتوى إذا لم يوجد أي عنصر قابل للتركيز |
| `tabTrap` | `boolean` | `true` | إبقاء تنقل `Tab` / `Shift+Tab` دائراً داخل التراكب |

## إظهار وإخفاء برمجياً

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- تُنفَّذ دالة رد الاتصال الخاصة بـ show **مرة واحدة**، بعد تركيب النسخة ووجود الـ portal الخاص بها في DOM، ولكن قبل اكتمال حركة الفتح.
- تُقبل `hide(handle, callback)` بعد أن يصبح التراكب على الشاشة. تتلقى دالة رد الاتصال `accepted: boolean` — تكون `true` فقط للإخفاء الذي يبدأ فعلاً حركة الخروج؛ أما الإخفاء الصادر خلال إطار التركيب (مثلاً من داخل دالة رد الاتصال الخاصة بـ show) فيُرفض مع تحذير في console وتكون `accepted` بقيمة `false`. تحقق من البيانات **قبل** استدعاء `show()` بدلاً من الفتح والإغلاق الفوري.
- داخل محتوى التراكب، تتبع `useHxOverlayInstance().hide(callback)` القاعدة نفسها؛ ومن أي سياق hx يمكن الوصول إليها أيضاً عبر `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. مرّر `AnyUtils.noop` (المُصدَّر من الحزمة) عندما لا تكون النتيجة مطلوبة.

## التركيز ولوحة المفاتيح

التراكب المفتوح يملك لوحة المفاتيح:

- حاوية المحتوى والخلفية قابلتان للتركيز برمجياً (`tabindex="-1"`)، لذا يُبقي النقر على منطقة فارغة التركيز داخل التراكب.
- يُغلق `Escape` التراكب (عند تفعيل `hideOnEscape`) سواء كان التركيز على المحتوى أو الخلفية أو أي عنصر تحكم بداخله.
- **جذر الـ portal** يطبّق احتجاز `Tab` / `Shift+Tab` (وليس حاوية المحتوى). من الخلفية يدخلان عند `[data-hx-first-element]` (أو أول عنصر قابل للتركيز) عند التقدم للأمام، وعند آخر عنصر قابل للتركيز عند التقدم للخلف.
- عند الإغلاق، يعود التركيز إلى العنصر الذي كان يحمل التركيز عند فتح التراكب، بشرط أن يكون لا يزال في المستند. لا يُجري `HxToast` مثل هذا الاستعادة.
- يستثني `HxToast` كليهما (`autoGrabFocus={false} tabTrap={false}`).

## قيم Role

| Role | السلوك |
|------|----------|
| `'alert'` | نافذة منبثقة مركزية مع خلفية |
| `'dialog'` | نافذة منبثقة مركزية مع خلفية |
| `'drawer-left'` | ينزلق من اليسار |
| `'drawer-right'` | ينزلق من اليمين |
| `'drawer-top'` | ينزلق من الأعلى |
| `'drawer-bottom'` | ينزلق من الأسفل |
| `'toast-tl'` | ثابت في الزاوية العلوية اليسرى |
| `'toast-tr'` | ثابت في الزاوية العلوية اليمنى |
| `'toast-bl'` | ثابت في الزاوية السفلية اليسرى |
| `'toast-br'` | ثابت في الزاوية السفلية اليمنى |

## مكوّنات الغلاف

| المكوّن | Role المضبوط | خاصية إضافية |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | يُشتق من `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (الافتراضي `'right'`، أو `drawerPosition` من التكوين) |

تستبعد خصائص `HxDialog` / `HxDrawer` الخاصية `role`.

## المكوّنات الفرعية

| المكوّن | Role |
|-----------|------|
| `HxOverlayBackdrop` | خلفية مع انتقال متحرك؛ تتولى قفل تمرير body (يُتخطى لأدوار toast) |
| `HxOverlayContent` | حاوية المحتوى؛ تتولى التركيز التلقائي واستعادة التركيز |
| `HxOverlayPortal` | يعرض نسخة تراكب واحدة في `document.body` |
| `HxOverlayPortalRoot` | وجهة portal لكل نسخة؛ يتولى أيضاً احتجاز Tab |
| `HxOverlayInternalContextProvider` | سياق على مستوى النسخة: `hide`، `hideComplete`، `onHide` / `offHide` |

تُكتب حالة دورة الحياة القابلة للملاحظة في `data-hx-overlay-state` على الخلفية: `hidden → prepare → active → hide`. لا يوجد تصدير لـ `HxOverlayInternalProvider` ولا آلة حالة `entering → entered → exiting → exited`.

## أحداث DOM الأصلية

تقبل خلفية التراكب ومكوّنات المحتوى خصائص سمات البيانات فقط، وليس معالجات الأحداث القياسية. يُتحكَّم في سلوك التراكب عبر الخصائص؛ كما يأخذ `HxToast` إضافةً إلى ذلك `onDismissed`.

## التكوين العام

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## محتوى مخصص

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
