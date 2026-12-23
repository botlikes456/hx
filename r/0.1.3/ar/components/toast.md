# Toast

## الاستخدام الأساسي

إشعار غير حاجب مع إغلاق تلقائي اختياري. مبني على `HxOverlay` مع تموضع بدور toast.

الإشعار هو **قالب**: أعطه `id`، واعرضه مرة واحدة، ثم افتحه عبر `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## نسخ مُعدّة مسبقاً

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `id` | `string` | — | **مطلوب.** معرّف القالب المستخدم في `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | نوع الإشعار أو أيقونة مخصصة |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | زاوية الشاشة التي يظهر فيها الإشعار |
| `message` | `ReactNode` | — | محتوى رسالة الإشعار |
| `dismissDelay` | `boolean \| number` | — | `true` = الافتراضي العام (5000 ms)؛ `number` = تلك المدة مع حد أدنى 2000 ms؛ `false` أو عدم التمرير = بلا إغلاق تلقائي |
| `leadingFooter` | `ReactNode` | — | محتوى التذييل من اليسار |
| `tailingFooter` | `ReactNode` | — | محتوى التذييل من اليمين |
| `onDismissed` | `($model, context) => void` | — | تُستدعى عند إغلاق الإشعار — إما عبر زر Dismiss أو عبر مؤقت الإغلاق (بلا كائن حدث، لذا لا معامل `ev`). موصولة عبر فحص قبول الإخفاء، لذا تُستدعى مرة واحدة على الأكثر لكل نسخة إشعار |

بعيداً عن `role`، و`width`، و`maxHeight`، و`hideOnClickBackdrop`، و`hideOnEscape`، و`tabTrap`، و`autoGrabFocus`، و`children`، فإن `HxToastProps` لا تشملها. العرض ثابت على `"md"`، ولا يغلق النقر على الخلفية / Escape الإشعار أبداً.

## سلوكيات مُعدّة مسبقاً

| المكوّن | إغلاق تلقائي | الزر الافتراضي |
|-----------|-------------|----------------|
| `HxInfoToast` | نعم (5000 ms) | Dismiss |
| `HxSuccessToast` | نعم (5000 ms) | Dismiss |
| `HxWarnToast` | نعم (5000 ms) | Dismiss |
| `HxErrorToast` | لا | Dismiss |

تستبعد النسخ المُعدّة مسبقاً `type`، و`leadingFooter`، و`tailingFooter`: فلا يمكن تجاوز زر Dismiss الخاص بها.

## تأخير الإغلاق

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
