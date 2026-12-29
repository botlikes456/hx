# @hxbl/components

HX هي مكتبة مكوّنات React خفيفة مدفوعة بنظام تصميم لتطبيقات المؤسسات، مع طبقة البيانات التفاعلية التي بُنيت عليها. يوثّق هذا القسم `@hxbl/components`؛ أما طبقة البيانات فتقع تحت [`@hxbl/data`](/data/overview).

## الحزم

| الحزمة | الوصف |
|---|---|
| [`@hxbl/data`](/data/overview) | نموذج بيانات تفاعلي قائم على Proxy مع أحداث تغيير موجّهة بالمسار وبلا اعتماديات وقت تشغيل |
| [`@hxbl/components`](/components/overview) | مكتبة مكوّنات React: عناصر تحكم النماذج، والتخطيط، وطبقات التراكب، والجدول، والتبويبات، والرفع، ومنتقي تاريخ ووقت متعدد التقاويم |
| [`@hxbl/page`](/page/overview) | DSL صفحات شجري مقروء لبناء صفحات HX من بيانات عادية |

## البدء السريع

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

التسميات المضمّنة (أزرار الحوار، ورسائل الرفع، والعناصر النائبة) مفاتيح i18n. ولا تُثبّت المكتبة حزمة لغة افتراضية: ثبّت واحدة قبل العرض، مثل `StdHxLanguages.install('en', HxI18NDefaults)`. انظر [I18n](/components/i18n).

## فهرس المكوّنات

| المكوّن | الصفحة | الوصف |
|-----------|------|-------------|
| **النماذج** | | |
| Button | [→](/components/button) | مشغّل إجراء مع نظام لون/واجهة |
| Input | [→](/components/input) | إدخال نص/كلمة مرور مع بادئة/لاحقة |
| FormatInput | [→](/components/format-input) | إدخال رقم/تاريخ/وقت منسّق |
| Textarea | [→](/components/textarea) | نص متعدد الأسطر مع نمو تلقائي |
| Checkbox | [→](/components/checkbox) | مربع اختيار فردي مع زوج قيم |
| Radio | [→](/components/radio) | زر اختيار فردي مع دعم إلغاء التحديد |
| MCheckbox | [→](/components/mcheckbox) | مجموعة مربعات اختيار متعددة |
| MRadio | [→](/components/mradio) | مجموعة أزرار اختيار |
| Select | [→](/components/select) | قائمة منسدلة مع تصفية/فرز/مسح |
| MSelect | [→](/components/mselect) | قائمة منسدلة متعددة التحديد مع شارات قابلة للإزالة |
| DateTimePicker | [→](/components/date-time-picker) | منتقي تاريخ/وقت مع نافذة تقويم منبثقة ودعم تقاويم متعددة |
| Upload | [→](/components/upload) | رفع ملفات مع تتبّع التقدم |
| Table | [→](/components/table) | شبكة بيانات مع فرز وتصفية وتحديد |
| WithLabel | [→](/components/with-label) | HOC لصف التسمية لأي مكوّن |
| **التخطيط** | | |
| Box | [→](/components/box) | حاوية بحدود/حشوة |
| Flex | [→](/components/flex) | Flexbox مع اتجاه/محاذاة/فجوة |
| Grid | [→](/components/grid) | CSS Grid بـ 12/15/16 عمودًا |
| Separator | [→](/components/separator) | فاصل أفقي/عمودي |
| PenetrableBasic | [→](/components/penetrable-basic) | أغلفة HTML دلالية (HxDiv, HxH1, ...) |
| **العرض** | | |
| Badge | [→](/components/badge) | شارة/وسم حالة |
| Label | [→](/components/label) | نص منسّق مع حالتي التمرير/التنشيط |
| Options Label | [→](/components/options-label) | تحليل القيم المرتبطة إلى تسميات خيارات |
| Callout | [→](/components/callout) | رسالة تنبيه مضمّنة |
| Icons | [→](/components/icons) | 62 مكوّن أيقونة SVG |
| **التراكب** | | |
| Overlay | [→](/components/overlay) | نظام حوار/درج/toast قائم على البوابة |
| Alert | [→](/components/alert) | حوار تنبيه منبثق |
| Toast | [→](/components/toast) | إشعار غير حاجب |
| Popup | [→](/components/popup) | طبقة نافذة منبثقة مرساة |
| Actions | [→](/components/actions) | قائمة إجراءات منسدلة |
| **البنية** | | |
| Tabs | [→](/components/tabs) | محتوى بتبويبات مع تنقّل في الرأس |
| Panel | [→](/components/panel) | لوحة قابلة للطي مع رأس |
| Pagination | [→](/components/pagination) | تنقّل بين الصفحات مع محدد حجم |
| ButtonBar | [→](/components/button-bar) | تجميع أفقي للأزرار |
| **التحقق** | | |
| WithCheck | [→](/components/with-check) | HOC للتحقق + متغيّرات جاهزة |
| **المشتركة** | | |
| Common | [→](/components/common) | التكوين العام، واصطلاح التنسيق، وتمرير الأحداث |
| Design | [→](/components/design) | فلسفة تصميم شيفرة المكوّنات ومزاياها |
| Styling | [→](/components/styling) | الرموز والفتحات وCSS الموجهة بسمات البيانات |
| Theming | [→](/components/theming) | تبديل السمة ولوحات الألوان المخصّصة |
| I18n | [→](/components/i18n) | نظام التدويل والمفاتيح المضمّنة |
| Data Attributes | [→](/components/data-attributes) | جميع سمات `data-hx-*` لكل مكوّن |
| Hooks | [→](/components/hooks) | useHxPopup، usePopupVisibleRef، خطافات داخلية مشتركة |
| Utilities | [→](/components/utilities) | readPaginationData، parseFileName، توطين التاريخ، ... |
| Tooltip | [→](/components/tooltip) | الخاصية المشتركة `tooltip` وسياق التلميح |

## البنية المعمارية

- **الربط التفاعلي** — نمط `$model` + `$field` عبر `ERO.getValue()`/`ERO.setValue()`. وينتشر `$model` تلقائيًا إلى الأبناء.
- **رموز التصميم** — التنسيق عبر سمات `data-*` (`data-hx-button`، `data-hx-color`). دون CSS-in-JS.
- **التكوين العام** — تُتيح كل مجموعة مكوّنات `configHx*()` للقيم الافتراضية، تُقرأ في وقت العرض.
- **قائم على الأحداث** — تستخدم النوافذ المنبثقة والتراكبات والتبويبات وعمليات الرفع `EventEmitter` الداخلي للتواصل بين المكوّنات.

## الترخيص

الاستخدام غير التجاري مرخّص بشروط MIT. أما الاستخدام التجاري فيتطلب تسجيلًا وشهادة مجانيين. ويجب تسجيل كل مشروع تجاري على حدة. انظر [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

للتسجيل، اختر أحد الخيارين:

- **WeChat (أسرع)**: ابحث عن الحساب `bradwoo8621` وضع "request for HXBL" في طلب الصداقة.
- **مشكلة على GitHub**: افتح مشكلة على [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). تُراجَع المشكلات من حين لآخر، لذا عادةً ما يكون طريق WeChat أسرع.

جهة اتصال الترخيص التجاري: [bradwoo8621](https://github.com/bradwoo8621).
