# Hooks

خطافات React التي تُصدِّرها `@hxbl/components`.

---

## useHxInputCompositionHandlers

يغلّف أحداث تركيب IME لحقل إدخال، مع تخزين النص مؤقتًا أثناء نشاط تركيب CJK حتى لا يُحدَّث النموذج في منتصف التركيب.

```ts
import { useHxInputCompositionHandlers } from '@hxbl/components';

const { onCompositionStart, onCompositionEnd } = useHxInputCompositionHandlers({
  $model,
  context,
  compositionRef,      // { enabled, text }, shared with the value handlers
  onTextValueChange,   // receives the final text when composition ends
  onCompositionStart: onStart,   // optional, called after the built-in handling
  onCompositionEnd: onEnd        // optional, called after the built-in handling
});
```

أثناء كون `compositionRef.current.enabled` بقيمة `true`، تُخزَّن تغييرات النص مؤقتًا في `compositionRef.current.text` بدلًا من الوصول إلى النموذج. يمسح `onCompositionEnd` العلامة ويمرّر النص النهائي إلى `onTextValueChange`.

---

## useHxInputValueChangeAndCommit

يربط نص عرض حقل الإدخال بنموذج `@hxbl/data`، باستراتيجيتين للتحديث: مؤجّل (افتراضي) وعند فقد التركيز فقط. هو النواة المشتركة لـ `HxInput` و`HxTextarea` و`HxFormatInput`؛ استخدم تلك المكوّنات ما لم تكن تبني حقل إدخال مخصّصًا.

```ts
import { ERO } from '@hxbl/data';
import { useFuncResultRef, useHxInputValueChangeAndCommit } from '@hxbl/components';

const context = useHxContext();
const valueBeforeEmitRef = useFuncResultRef(() => ({
  $model,
  $field,
  value: fromModel(ERO.revoke(ERO.getValue($model, $field)), context)
}));
const compositionRef = useRef({ enabled: false, text: '' });

const { onTextValueChange, commitCurrentValue } = useHxInputValueChangeAndCommit({
  $model,
  $field,
  fromModelValue: fromModel,   // model value -> display string, required
  toModelValue: toModel,       // display string -> model value, identity when omitted
  emitChangeOnBlur,
  emitChangeDelay,
  context,
  valueBeforeEmitRef,
  compositionRef
});
```

- `onTextValueChange(text)` — استدعِه عند كل تغيير وعند انتهاء تركيب IME.
- `commitCurrentValue(text)` — استدعِه عند فقد التركيز وعند Enter: يزامن النموذج مع نص العرض ويُصدر حدث التغيير عندما تتغير القيمة فعليًا.

تحدّد `emitChangeOnBlur` الاستراتيجية. عندما تكون `true`، يكتب كل ضغطة مفتاح في النموذج بصمت ولا يُصدر سوى فقد التركيز / Enter؛ وعندما تكون `false`، تُصدر التحديثات بعد `emitChangeDelay` مللي ثانية من عدم النشاط، و`0` يُصدر فورًا.

`valueBeforeEmitRef` هو `MutableRefObject<ValueBeforeEmitRefType<T>>` يحتوي آخر قيمة عرض مُصدرة مع `$model` / `$field` التي تنتمي إليها. يعيد الخطاف اشتقاقه من قيمة النموذج الحالية عندما يتغير ذلك الربط، لذا فإن إعادة ربط حقل إدخال مركَّب لا تُصدر حدث تغيير زائفًا.

---

## useSelectOptions

يحمّل قائمة الخيارات لمكوّن شبيه بالاختيار ويحتفظ بها في مرجع (ref).

```ts
import { useSelectOptions } from '@hxbl/components';

const optionsRef = useSelectOptions({
  $model,                       // required
  $field,                       // required
  captureValueChangeOnOptionsChange: true,  // default
  mainOptionsHolder: false      // true for the component that owns/loads the options
});

optionsRef.current; // { options: Array<HxSelectOption>, loaded: boolean }
```

يشترك الخطاف أيضًا في أحداث تحميل/تغيير الخيارات ويكتب القيمة الجديدة عبر `$model` / `$field` عندما تكون `captureValueChangeOnOptionsChange` بقيمة true. استخدم `useHxSelectOptions()` لسياق الأحداث منخفض المستوى (`askOptions`، `onOptionsLoad`، `onValueChange`، …).

---

## useHxPopup

يصل إلى سياق النافذة المنبثقة الذي يوفّره `HxPopupProvider`. استخدمه داخل محتوى النافذة المنبثقة للتحكم فيها.

```ts
import { useHxPopup } from '@hxbl/components';

function PopupContent() {
  const { hide, relayout, on, off, emit } = useHxPopup();
  return <HxButton text="Close" onClick={hide} />;
}
```

تتطلب `show(triggerEl, options)` عنصر التشغيل وخيارات العرض، لذا فإن الفتح عادةً يقياده مكوّن التشغيل وليس محتوى النافذة المنبثقة. توفّر `on` / `off` / `emit` قناة أحداث مخصّصة مشتركة بين التشغيل ومحتوى النافذة المنبثقة.

---

## usePopupVisibleRef

مدير ظهور من جهة التشغيل لـ `HxPopup`، مصمَّم للاستخدام مع `useHxPopup`. يجمع الأشياء الثلاثة التي يحتاجها مشغّل النافذة المنبثقة دائمًا:

- كشف `focusin` / `click` الخارجي — يُغلق النافذة المنبثقة عندما يقع التفاعل خارج كلٍّ من المشغّل والنافذة المنبثقة،
- كشف `scroll` / `resize` للسلف — يستدعي `relayout` أثناء فتح النافذة المنبثقة، ويُغلقها عندما يخرج المشغّل من العرض بالتمرير،
- سياق النافذة المنبثقة نفسه — يُعاد باسم `context`، حتى لا يضطر المشغّل إلى استدعاء `useHxPopup` منفصلًا.

```ts
import { usePopupVisibleRef } from '@hxbl/components';

const triggerRef = useRef<HTMLDivElement>(null);
const { context, visibleRef } = usePopupVisibleRef({
  elementRef: triggerRef,
  beforeHideByFocusInOrClickOutPopup: () => triggerRef.current?.removeAttribute('data-hx-focus'),
  onFocusInOrClickInPopup: () => triggerRef.current?.setAttribute('data-hx-focus', '')
});

visibleRef.current.show(disabled, {minWidth, maxHeight, position: 'bottom'});  // open
visibleRef.current.hide();                                                    // close
```

يكشف `visibleRef.current` عن `show(disabled, options?)` و`hide()` و`isVisible()` و`clean()`.

تسأل `isVisible()` بوابة النافذة المنبثقة عن حالة دورة حياتها (`useHxPopup().isVisible`)، لذا يتفق المشغّل والنافذة المنبثقة دائمًا. تُعيد `true` من لحظة عرض النافذة المنبثقة حتى اكتمال حركة الإغلاق.

`options` هي `HxPopupRenderOptions` — تفرض `position` / `alignTo` الموضع، وتحدّد `minWidth` / `maxWidth` / `minHeight` / `maxHeight` حجم النافذة المنبثقة. تُعاد الخيارات نفسها عند تمرير أحد السلف أو تغيير حجمه وإعادة تخطيط النافذة المنبثقة.

استخدم `visibleRef.current.show()` / `.hide()` بدلًا من `context.show()` / `context.hide()`: فـ `show` يستدعي أصلًا `context.show(elementRef.current, options)`، و`hide` يستدعي أصلًا `context.hide()`. استدعاء كليهما يُصدر `popup-hide` مرتين. تزيل `clean()` المستمعين فقط وهي مخصّصة لتنظيف إلغاء التركيب.

لا تمنع الوسيطة `disabled` النافذة المنبثقة من الفتح — إنها تحدّد فقط ما إذا كانت المستمعات المثبّتة تتفاعل. احمِ الاستدعاء بفحص `!disabled` الخاص بك.

تُلتقط دوال رد النداء الخاصة بالخيارات في العرض الأول ولا تُعاد بناؤها أبدًا، لذا أبقِها نقية أو أشر فقط إلى مراجع مستقرة. تستبدل `ignoreFocusIn` / `ignoreClick` الفحص الافتراضي بدلًا من توسيعه: بمجرد توفيرهما، لم يعد فحص «الهدف داخل `elementRef`» المدمج يعمل، لذا فإن إرجاع `false` يعني «لا تتجاهل هذا الحدث».

---

## useHxTabHeader

يصل إلى السياق القائم على الأحداث لترويسة التبويب المحيطة. لا يحتوي إلا على تسجيل المستمعين. مُصدَّر من حزمة التصدير الرئيسية.

```ts
import { useHxTabHeader } from './tab-header-provider';

const tabHeader = useHxTabHeader();
tabHeader.onCheckActive(listener);   // answer check requests
tabHeader.offCheckActive(listener);
tabHeader.onActive(listener);        // hear activation requests
tabHeader.offActive(listener);
```

---

## useHxTabBody

يصل إلى السياق القائم على الأحداث لجسم التبويب المحيط: `checkActive(callback)` و`checkActiveable(callback)` و`active({markOrIndex, activeCheck?, activeableCheck?})` — الأخيرة تسمح لمكوّن داخل تبويب بتنشيط تبويب بنفسه (`activeCheck` يتخطى هدفًا نشطًا بالفعل، و`activeableCheck` يحترم الظهور/التعطيل، وكلاهما افتراضه `true`). مُصدَّر من حزمة التصدير الرئيسية. خارج الشجرة الفرعية للتبويبات، يمكن الوصول إليه عبر `findClosestHxTabBody(useHxContext())`.

---

## useHxTabs

يصل إلى السياق القائم على الأحداث لحاوية التبويبات. لا يحتوي على حقول `tabs` / `activeMark` / `switchToTab`. مُصدَّر من حزمة التصدير الرئيسية. خارج الشجرة الفرعية للتبويبات، يمكن الوصول إليه عبر `findClosestHxTabs(useHxContext())`.

```ts
import { useHxTabs } from './tabs-provider';

const tabs = useHxTabs();
tabs.getActiveMarkAndIndex((index, mark) => { /* ... */ });
tabs.checkActive(markOrIndex, active => { /* ... */ });
tabs.checkActiveable(markOrIndex, activeable => { /* ... */ });
tabs.active(markOrIndex);        // request activation
tabs.doActive(index, mark);      // perform activation after validation
tabs.activeChanged(active, index, mark);
```

لكل طريقة نظيراتها من المستمعين `on…` / `off…`. انظر `HxTabsContext` للقائمة الكاملة.

---

## useHxHierarchy

يقرأ سياق التسلسل الهرمي لأقرب `HxHierarchyProvider`. تُغلَّف سياقات المكوّنات (التبويبات، جسم التبويب، ترويسة التبويب، اللوحة، نسخة التراكب، الجدول، جسم الجدول، صف الجدول، خلية الجدول) في سلسلة تحاكي شجرة React، لذا يمكن لأي مكوّن الوصول إلى سياق سلف بالاسم. محتوى البوابة يُحَلّ إلى أسلافه في موضع التصريح.

```ts
import { useHxContext, useHxHierarchy } from '@hxbl/components';

const hierarchy = useHxHierarchy();                    // or useHxContext().hierarchy
hierarchy?.closest('HxPanelContext');                 // nearest ancestor by registered name
hierarchy?.ancestors();                               // all React-tree ancestors, nearest first
```

يربط `useHxHierarchyBound(ref)` أقرب سياق تسلسل هرمي بعنصر DOM طوال عمر العنصر؛ يحمل العنصر `data-hx-hierarchy-context` مع الاسم المسجَّل ومقبضًا بمفتاح رمزي. من كود DOM العادي يمكن الوصول إلى المعلومات نفسها دون React:

```ts
import { closestComponentContextOf, componentContexts, componentContextsAndNames } from '@hxbl/components';

// cast to the structural context type you expect
const panel = closestComponentContextOf(el, 'HxPanelContext') as PanelContextLike | undefined;
componentContexts(el);          // every DOM-bound ancestor context, innermost first
componentContextsAndNames(el);  // the same list as { name, context } pairs
```

يجمع التجوّل في DOM أسلاف DOM المرتبطين فقط؛ أما أسلاف شجرة React الأبعد فهم قابلون للوصول من كل مدخل عبر `closest()` / `ancestors()`.

---

## useHxUpload

يصل إلى سياق أحداث الرفع. لا يعرض قائمة الملفات مباشرةً. **غير مُصدَّر من حزمة التصدير الرئيسية** — داخلي في تنفيذ الرفع.

```ts
import { useHxUpload } from './upload-provider';

const upload = useHxUpload();
upload.fileUploaded(oldDetails, newDetails);
upload.fileDeleted(file);
upload.clearError();
upload.raiseError(errorNode);
```

لكل طريقة نظيراتها من المستمعين `on…` / `off…` (`onFileUploaded`، `onFileDeleted`، `onClearError`، `onRaiseError`).

---

## useAcceptCheck

يتحقق من أن رفعات وضع المعرض تعلن أنواع `accept` للصور ويسجّل تحذيرًا/جدولًا في لوحة الطرفية عند عدم فعلها. لا يُعيد شيئًا. **غير مُصدَّر من حزمة التصدير الرئيسية.**

```ts
import { useAcceptCheck } from './use-accept-check';

useAcceptCheck('gallery', ['image/jpeg', 'image/png']);
```

التوقيع هو `useAcceptCheck(variant: HxUploadVariant, accept?: string | string[])`. لتطبيع سلسلة accept، استخدم `computeAccept(accept)` — يُعيد سلسلة مفصولة بفواصل أو `undefined`، وليس دالة إسناد.

---

## useFuncResultRef

يُنشئ مرجعًا قيمته `current` هي نتيجة `func`، وتُقيَّم مرة واحدة عند التركيب.

```ts
import { useFuncResultRef } from '@hxbl/components';

const optionsRef = useFuncResultRef(() => createExpensiveOptions());
const options = optionsRef.current;
```

على عكس `useRef(func())` — حيث تُعاد تقييم الوسيطة عند كل عرض وتُهمل النتيجة — تُشغَّل `func` هنا مرة واحدة بالضبط (كمرمِّئ `useState` كسول). يحافظ الكائن المُعاد على هوية مستقرة عبر العروض، لذا من الآمن وضعه في مصفوفات اعتمادات التأثيرات.

لا تُستدعى `func` مرة أخرى أبدًا، لذا يجب ألا تعتمد على خصائص أو حالة متغيرة؛ تُتجاهل التغييرات اللاحقة كما في وسيطة مرمِّئ `useRef`.

---

## خطافات داخلية مشتركة

تُصدَّر هذه لبناء مكوّنات مخصّصة على الأسس نفسها.

| الخطاف | التوقيع / النتيجة |
|------|--------------------|
| `useDataMonitor(options)` | يقرأ `$visible` / `$disabled` / `$readonly` / `$change` من خصائص المكوّن ويشترك في المراقبات؛ يُعيد `{visible, disabled, readonly}` |
| `useCheckMonitor(options)` | يشغّل قاعدة `$check` عند تغيير حقل مراقَب ويسجّلها للإرسال اليدوي؛ يُعيد `{error?: HxCheckResultWithLevel}`. القاعدة التي لا تحتوي `on` تستخدم `$supplyOn`، وبدونهما لا تعمل إلا عند الإرسال اليدوي. `elementRef` هو مرجع عنصر الرسالة المُسلَّم إلى الإرسال |
| `computeMonitorPaths(on, $model, def)` | يُطبِّع مسارًا أو مصفوفة مسارات إلى مسارات جذر مطلقة |
| `useForceUpdate()` | يُعيد إرسالًا يعيد عرض **المكوّن المستدعي فقط** (لا مكوّنًا آخر ولا المزوّد أبدًا) |
| `useDualRef(fRef)` | يُعيد مرجعًا يُوضع على العنصر ويُبقي المرجع المُمرَّر متزامنًا معه: يُضبط عند ربط العنصر ويُمسح عند فصله |
| `useDelayedFunc(defaultTimeout = 100)` | يُعيد `{delay(key, func, timeout?), clear(key?)}`؛ تُنتظر الدوال غير المتزامنة وتُسجَّل الأخطاء |
| `usePropsToDomExpose(rest, $model, context, dataAttrs?)` | يشغّل حاسبة سمات المكوّن، ويقصّ الخصائص المستهلكة، ويضيف توصيل تحويم التلميح (tooltip) |
