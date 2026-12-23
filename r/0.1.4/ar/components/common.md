# المفاهيم المشتركة

أنماط مشتركة تنطبق على جميع مكوّنات Hx: التكوين العام، والسياقات، واصطلاح التنسيق، وتمرير الأحداث الأصلية، وأنواع الخيارات المشتركة.

---

## التكوين العام

تُتيح كل مجموعة مكوّنات دالة `configHx*()`. تُقرأ القيم الافتراضية في وقت العرض (لا تُلتقط في الإغلاقات)، لذا ينطبق التكوين عالميًا وفورًا.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

لنقطة دخول واحدة، يقبل `HxSettings.setup(settings)` كائنًا مفاتيحه أسماء المجموعات (`root`، `overlay`، `tooltip`، `withCheck`، `withCheckContext`، `withPopup`، …) ويستدعي دوال `configHx*` المطابقة.

### تنسيقات النموذج

يضبط `configHxRoot()` أيضًا أنماط التنسيق العالمية لعرض قيمة النموذج:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## السياقات والسمة

| التصدير | الغرض |
|--------|---------|
| `HxRoot` / `useHxContext` | جذر التطبيق؛ يوفّر دعم اعتراض `$model`، والسمة، واللغة، والتراكب، والتلميح، والتسلسل الهرمي، وسجل التحقق `checks`، وأعلام إعادة الضبط العالمية؛ ويعرض `data-hx-root` مع `data-hx-root-handle` فريد |
| `HxThemeProvider` / `useHxTheme` | التحكم في السمة: `initialize`، `switchTo`، `light`، `dark`، `system`، `clear`، `current`، `currentForDOM`. التبديل يكتب `data-hx-theme` على عقد الجذر/البوابة ولا يعيد عرض الأبناء |
| `HxLanguageProvider` / `useHxLanguage` | التحكم في اللغة (انظر [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` لقوالب التراكب (انظر [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | تسجيل النسخة لكل قالب وإكمال الإخفاء |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` و`hide` لكل نسخة؛ من أي سياق عبر `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | يلفّ سياق المكوّن في سلسلة الأسلاف (يحاكي شجرة React)؛ مع `useHxHierarchy` / `useHxHierarchyBound` ومحددات DOM (انظر [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | بوابة التلميح ودورة حياته (انظر [Tooltip](/components/tooltip)) |

يُضمّن `HxRoot` بالفعل مزوّدات السمة واللغة والتراكب والتلميح؛ اعرض المزوّدات الفردية فقط عند البناء خارجها.

## التلميح (ملحق مساعد)

التلميحات ملحق مساعد، وليست مكوّنًا قائمًا بذاته. يمكن لأي مكوّن يقبل الخصائص المشتركة إرفاق واحد عبر الخاصية المشتركة `tooltip`؛ ويصل `usePropsToDomExpose` بين `onMouseEnter` / `onMouseLeave` (التمرير فقط، لا التركيز). وللتحكم الكامل تستخدم المكوّنات سياق التلميح (`useHxTooltip`).

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

انظر [Tooltip](/components/tooltip) للاطلاع على المواضع الـ 12، وواجهة السياق، والقيم الافتراضية لـ `configHxTooltip`.

---

## اصطلاح التنسيق

تستخدم المكوّنات سمات `data-*` للتنسيق — دون CSS-in-JS. تقع جميع رموز التصميم في `src/styles/variables/`، مقسّمة حسب الفئة ومجمّعة بواسطة `variables/index.css`. وتُنظَّم أنماط المكوّنات كقواعد مشتركة في `src/styles/common/` إضافةً إلى وحدات لكل مكوّن في `src/styles/components/<name>/`؛ كل وحدة تضبط متغيّرات فتحات التنسيق (`--hx-*-this` / `--hx-*-this-default`) التي تستهلكها القواعد المشتركة، لذا يتجاوز الأب أو المستهلك جانبًا واحدًا من المكوّن بضبط فتحة واحدة بدلًا من إعادة تنسيق داخلياته.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

القيم مثل `HxColor` و`HxSize` و`HxDirection` وغيرها هي اتحادات حرفية نصية تُطابِق مباشرةً خصائص CSS المخصّصة.

### طبقة التتالي

تُستورَد كل ورقة أنماط في طبقة التتالي `hx`: يستورد `src/styles/index.css` كل ملف عبر `layer(hx)`، ويُسلَّم `hx-components.css` المبني ككتلة واحدة `@layer hx { ... }`. لذلك تتغلّب أنماط التطبيق غير الموضوعة في طبقة دائمًا على أنماط hx، بغض النظر عن تخصيص المحدد — فتجاوز قاعدة مكوّن لا يحتاج إلى `!important` ولا إلى محدّد أقوى.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

تتبع رموز التصميم القاعدة نفسها: إعلان رمز في CSS غير موضوع في طبقة يتجاوز افتراضي hx. رموز خطوط المكوّنات (`--hx-button-font-family`، `--hx-input-font-family`، ...) افتراضها `--hx-font-family`، وكل إعلان `font-family` يستهلك رمزه كمكدّس الخطوط بالكامل، لذا أدرج عائلة عامة (مثل `system-ui`) في قيمة الرمز عند تجاوزها.

### إعادة الضبط العالمية

لا تعيد المكتبة ضبط إلا ما تملكه. `box-sizing: border-box` و`div { position: relative }` محصورتان في شجرتي `[data-hx-root]` و`[data-hx-portal-root]`، فتحتفظ صفحة المضيف بنموذج الصندوق الخاص بها.

تُدار إعادة ضبط `html` و`body` عبر السمة `data-hx-reset-styles`:

| العنصر | السمة | يتم تبديلها بواسطة |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | خاصية `resetHtmlStyles` في `HxRoot` |
| `<body>` | `data-hx-reset-styles` | خاصية `resetBodyStyles` في `HxRoot` |

كلاهما افتراضيًا `true`. يمكنك إلغاء التفعيل لكل مزوّد أو عالميًا:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## تمرير أحداث DOM الأصلية

تمرّر جميع المكوّنات أحداث DOM الأصلية إلى عنصر HTML الأساسي. وتُمرَّر الأحداث التي لا تُستهلك داخليًا كما هي. فئات الأحداث المدعومة لكل نوع عنصر:

| العنصر | الأحداث |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | كل ما سبق + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | مثل `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | جميع أحداث المؤشر/التركيز القياسية لـ SVG |

---

## الشلل المؤقت

اسم سمة غريب بشكل متعمّد يقفل عنصر تحكّم خلال عملية قصيرة:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

لا يحترمها حاليًا سوى `HxSelect`. ما دامت السمة موجودة، يتجاهل إدخال Select التنشيط بالمؤشر وبلوحة المفاتيح وزر المسح، فلا يمكن فتح القائمة المنسدلة. وهي ليست حالة `disabled` مرئية — يحتفظ عنصر التحكم بمظهره وتركيزه — وتحمي نقاط الدخول فقط: فالنافذة المنبثقة المفتوحة أصلًا خارج نطاقها.

تضبط `HxPagination` السمة على كلٍّ من محددَيها أثناء تنفيذ طلب صفحة أو حجم صفحة، فلا يستطيع محدد بدء طلب ثانٍ. استخدمها فقط عندما يجب قفل عنصر تحكّم دون تغيير حالة `$disabled`؛ أما التعطيل العادي فينبغي أن يستخدم `$disabled`.

---

## خيارات Select

نظام الخيارات (`HxSelectOptions`) مشترك بين `HxSelect` و`HxMSelect` و`HxMCheckbox` و`HxMRadio`.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

لا يوجد حقل `disabled` ولا توقيع فهرس مفتوح.

### HxSelectOptions (نوع اتحاد)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

يتلقى الشكل الدالّي النموذج والسياق، **وليس** نص بحث. فبمجرد تحميل الخيارات، تتم التصفية من جهة العميل على التسميات؛ وتغيير التصفية لا يُعيد الاستعلام.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

الخصائص ذات الصلة المشتركة بين هؤلاء المستهلكين: `optionsDependsOn` (تحديث عند تغيّر المسار/المسارات المعطاة) و`onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`، والافتراضي `'clear'`).
