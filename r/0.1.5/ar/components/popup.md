# Popup

## الاستخدام الأساسي

تراكب نافذة منبثقة (popup) مرتبط بعنصر مُشغِّل (trigger) ويُموضَع بالنسبة إليه. نقطة الدخول العامة هي `HxPopupProvider`: تأخذ المُشغِّل عبر الخاصية `trigger` وجسم النافذة عبر `children`. أما `HxPopup` نفسه فلا يُصدَّر من نقطة التصدير الرئيسية للحزمة، لذا لا تعرضه مباشرةً.

يكتشف حدود إطار العرض تلقائياً — يفضّل الأسفل، ويرجع إلى الأعلى. مرّر `position` / `alignTo` لفرض الموضع. في RTL تنعكس المحاذاة المنطقية.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## الخصائص (HxPopupProvider)

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **مطلوب.** عنصر المُشغِّل |
| `children` | `ReactNode` | — | **مطلوب.** محتوى النافذة المنبثقة |
| `sameWidthAtMinimum` | `boolean` | — | **مطلوب.** يتبع الحد الأدنى لعرض النافذة عرض المُشغِّل؛ وعندما تكون `false` يُتجاهل خيار العرض `minWidth` |
| `zIndex` | `number` | `2000` | قيمة z-index في CSS، وتُثبَّت على الأقل عند `20` |
| `gapToEdge` | `number` | `5` | الحد الأدنى للفراغ بين النافذة وحافة **إطار العرض** (بالبكسل)، ويُثبَّت على الأقل عند `2` |
| `steady` | `ReactNode` | — | عناصر فرعية دائمة تبقى حتى عند إغلاق النافذة (مثل محمّلات البيانات) |

سمات البيانات (بخلاف `data-hx-popup` / `data-hx-popup-state`) تُمرَّر إلى جذر النافذة.

## خيارات العرض (HxPopupRenderOptions)

تُمرَّر إلى `show()` / `relayout()`. تمتد من `HxRectRange`.

| الخيار | النوع | الافتراضي | الوصف |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | فرض موضع النافذة أعلى/أسفل المُشغِّل |
| `alignTo` | `'left' \| 'right'` | auto | فرض المحاذاة الأفقية مقابل المُشغِّل. منطقية: `left` تعني بداية السطر (inline-start)، لذا تنعكس في RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | قيود الأبعاد. لا تُطبَّق `minWidth` إلا عندما تكون `sameWidthAtMinimum` الخاصة بالمزوّد بقيمة `true` |

## عرض Portal المؤجَّل

لا يُعرض portal النافذة في DOM إلا عند ظهور النافذة. وعند إخفائها لا توجد أي عقد portal في DOM. استخدم `steady` للمكوّنات التي يجب أن تبقى مُركّبة بغض النظر عن الظهور (مثل `HxSelectOptionsHolder`).

## آلة حالة دورة الحياة

```
hidden → prepare → prepared → active → hide → hidden
```

تُقاد خطوة `hide → hidden` بانتقال الإغلاق. ويُكمل بديل زمني الخطوة دائماً، لذا لا تعلق نافذة لا تُطلق انتقالها أبداً في حالة `hide`.

## الخطاف (Hook)

`useHxPopup()` — متاح داخل محتوى النافذة:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

تُغلق `hide()` النافذة؛ وتعيد `relayout(triggerEl, options)` حساب موضعها؛ وتتطلب `show(triggerEl, options)` عنصر المُشغِّل. وتجيب `isVisible(callback)` بشكل متزامن من حالة دورة حياة الـ portal.

## سلوك المُشغِّل موجود في `usePopupVisibleRef`

النافذة **لا** تُثبّت بحد ذاتها اكتشاف النقر الخارجي/التركيز أو إعادة تخطيط التمرير/التغيير في الحجم للعناصر الأجداد. يجب على المُشغِّل المخصص استخدام `usePopupVisibleRef` لهذه الأمور، وإلا بقيت النافذة مفتوحة.

تُعتبر النوافذ المنبثقة المتداخلة جزءاً من الداخل: إذ يسجّل `HxPopupProvider` المُعروض داخل محتوى هذه النافذة عنصر نافذته لدى أقرب جد، لذا فإن النقر على خيار في `HxSelect` (أو أي عنصر تحكم آخر يحتوي نافذة منبثقة) داخل المحتوى لا يغلق النافذة الخارجية. وتبقى النوافذ الشقيقة مستقلة وتغلق بعضها بعضاً.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

انظر [Hooks](/components/hooks#usepopupvisibleref).

## أحداث DOM الأصلية

يقبل `HxPopup` خصائص سمات البيانات فقط (إضافةً إلى خصائص الأبعاد المذكورة أعلاه)، وليس معالجات أحداث DOM القياسية. أرفق المعالجات بالمُشغِّل أو بالعناصر داخل محتوى النافذة.

## التكوين العام

| الإعداد | النوع | الافتراضي | الوصف |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | قيمة z-index الأساسية لطبقات النوافذ، بحد أدنى `20` |
| `gapToEdge` | `number` | `5` | الحد الأدنى للفراغ بين النافذة وحافة إطار العرض (بالبكسل)، بحد أدنى `2` |
| `showAnimationTime` | `number` | `200` | مدة انتظار احتياطية بالميلي ثانية عند الإظهار. تُستخدم فقط عندما لا يُعلَن أي انتقال أو حركة |
| `closeAnimationTime` | `number` | `50` | مدة انتظار احتياطية بالميلي ثانية عند الإغلاق |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## مُشغِّل مخصص

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
