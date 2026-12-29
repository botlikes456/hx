# نظام التنسيق

تنسيقات hx هي خصائص CSS مخصّصة بسيطة، منظّمة كرموز (tokens) وخانات لكل عنصر وحالات مدفوعة بسمات البيانات. لا يوجد CSS-in-JS ولا توليد تنسيقات في زمن التشغيل ولا واجهة أسماء أصناف: سطح التنسيق العام للمكوّن هو **سمات البيانات** مضافًا إليها **الخصائص المخصّصة التي يقرأها**.

تشرح هذه الصفحة الآلية. لقيم الألوان وملفات السمات، انظر [Theming](/components/theming).

---

## التسلسل والنطاق

تُستورد كل ورقة أنماط في المكتبة داخل طبقة تسلسل:

```css
@layer hx;
```

داخل الطبقة، تُقسَّم `src/styles/` إلى أربعة أجزاء:

| الجزء | الدور |
|------|------|
| `variables/` | رموز التصميم المعلنة على `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | قواعد الخانات لكل عنصر المشتركة بين كل المكوّنات (اللون، الخلفية، الحد، الحشو، الهامش، الفجوة، العرض، الارتفاع، الانتقال، الظهور) |
| `components/<name>/` | وحدات لكل مكوّن (`base`، `hover`، `active`، `focus`، `disabled`، `readonly`، ...) |
| `reset/` | إعادة ضبط محصورة للجذرين، إضافةً إلى إعادة ضبط اختيارية للصفحة تُفعَّل بـ `data-hx-reset-styles` |

لأن المكتبة تعيش في `@layer hx`، فإن أي قاعدة تطبيق **غير طبّقية** تفوز على أي قاعدة hx دون حيل تخصيص أو `!important`. إذا كان تطبيقك يستخدم طبقات أيضًا، فأعلنها بعد `hx` للحصول على النتيجة نفسها.

لا شيء خارج `div[data-hx-root]` و`div[data-hx-portal-root]` يُنسَّق بواسطة المكتبة، وتُنسَّق البوابات مع الجذر معًا.

---

## الرموز (Tokens)

كل قرارات التصميم هي رموز. إنها خصائص مخصّصة بسيطة معلنة على الجذرين، لذا فهي موروثة في كل مكان ويمكن قراءتها أو تجاوزها من أي سلف.

| المجموعة | أمثلة |
|-------|----------|
| ألوان السمة ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`، `--hx-color-hover-danger`، `--hx-color-contrast-warn`، `--hx-border-color-focus-info` |
| الأسطح | `--hx-bg-color`، `-hover`، `-active`، `-disabled`، `-readonly`، `-empty-table-cell`، `-shade` |
| النص | `--hx-text-color`، `-strong`، `-placeholder`، `-assistant`، `-disabled`، `-readonly`، `-weekend` |
| الحدود ونصف القطر | `--hx-border-color`، `-light`، `-fix`، `--hx-border-radius-*`، `--hx-border-width-*` |
| التباعد | `--hx-padding-x-*`، `--hx-padding-y-*`، `--hx-margin-*`، `--hx-gap-*` |
| الحجم | `--hx-size-*`، `--hx-width-*`، `--hx-height-*` |
| الطباعة | `--hx-font-*`، `--hx-line-height-*`، `--hx-text-height-*` |
| الحركة | `--hx-transition-*`، `--hx-animation-*` |
| التراكب | `--hx-bg-color-backdrop`، `--hx-color-backdrop-contrast`، `--hx-color-box-shadow` |

تتبع الرموز المشتقة مدخلاتها تلقائيًا: `--hx-border-color-hover` معرّف كـ `var(--hx-border-color-hover-primary)`، وتُمزج ألوان حدود التعطيل/القراءة فقط من `--hx-border-color` و`--hx-text-color-disabled` في زمن التشغيل.

---

## الخانات: `--hx-*-this` و`--hx-*-this-default`

كل عنصر يشارك في خانة تنسيق يستمد الخانة من ثلاثة مستويات، تُفحص بهذا الترتيب:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **تجاوز المستهلك**. اضبطه على العنصر (مضمّنًا أو عبر صنف) لتجاوز عنصر واحد دون المساس بـ CSS المكوّن.
2. `--hx-color-this-default` — **افتراضي المكوّن**. تضبطه قواعد المكوّن نفسه؛ وهذه هي التي تجعل زر `primary` أزرق.
3. القيمة الاحتياطية — `revert` للون (توريث)، و`transparent` للخلفية، و`0` للتباعد، وهكذا.

النمط نفسه موجود للخلفية (`--hx-bg-color-this`)، ولون الحد (`--hx-border-color-this`)، والحشو، والهامش، والفجوة، والعرض، والارتفاع، ونصف قطر الحد، وعرض الحد، والانتقال، والعرض (display). تستخدم الأجزاء الداخلية الشبيهة بالأيقونات خانات حجم.

نتيجتان جديرتان بالتذكر:

- متغير المكوّن هو مجرد قاعدة تُسند `-this-default`؛ وتجاوز `-this` على العنصر يفوز بغض النظر عن المتغير.
- تستخدم حالة التعطيل زوجها الخاص، `--hx-color-disabled-this` / `-default`، لذا فإن تعطيل عنصر لا يفقد الألوان الممكَّنة أبدًا.

---

## الحالات تأتي من سمات البيانات

تُترجم الخصائص إلى سمات `data-hx-*` بواسطة `HxDataPropToAttrValueComputer` الخاص بكل مكوّن. لا تقرأ CSS أسماء الأصناف أبدًا؛ بل تعتمد على السمات:

| السمة | تُكتب بواسطة | تُستهلك كـ |
|-----------|------------|------------|
| `data-hx-color`، `data-hx-variant` | خصائص `color` / `variant` | تربط `--hx-color-polychrome-this` برموز الأدوار المطابقة |
| `data-hx-padding-x`، `-padding-y`، `-padding-t`، `-padding-b`، `-margin-*`، `-gap-*` | خصائص التباعد | تُسند قيم الخانة لذلك العنصر |
| `data-hx-disabled`، `data-hx-readonly` | `$disabled` / `$readonly` | تبدّل قيم خانة التعطيل/القراءة فقط |
| `data-hx-visible` | `$visible` | يخفي دون إلغاء التركيب |
| `data-hx-focus` | إدارة التركيز | قواعد حلقة التركيز |
| `data-hx-theme` | سياق السمة | يختار كتلة رموز ملف السمة |

عقد السمات أحادي الاتجاه: المكتبة تضبطها، وقد تطابقها CSS التطبيق. لا تُعِد تسميتها في كود التطبيق.

الحالات التفاعلية مدفوعة بسمات أو أصناف زائفة: `:hover`، `:focus`، `:active`، `[data-hx-disabled]`، `[data-hx-readonly]`، `[data-hx-focus]`. توجد وحدات الحالات لكل مكوّن بجوار `base.css` (`hover.css`، `active.css`، `focus.css`، `disabled.css`، `readonly.css`).

---

## التجاوز: ثلاثة مستويات

اختر أضيق مستوى يفي بالغرض.

**1. مستوى الرموز (عام أو شجرة فرعية).** الخصائص المخصّصة موروثة، لذا فإن غلافًا واحدًا يُعيد تلوين كل ما بداخله:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. مستوى الخانة (عنصر واحد).** تجاوز خانة `-this` مباشرةً عندما يجب أن يتغير عنصر واحد فقط:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. مستوى القاعدة (البنية).** للأشياء التي لا تغطيها الرموز، اكتب CSS غير طبّقي يطابق سمات البيانات:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

فضّل الأولين: الرموز والخانات تصمد أمام تغييرات الترميز الداخلي، أما محدِّدات مستوى القاعدة فقد لا تصمد.

---

## الإعدادات الافتراضية العامة عبر `configHx*`

قيم المكوّنات الافتراضية قابلة للتكوين أيضًا دون CSS. يُصدِّر كل مكوّن دالة `configHx<Name>`؛ وتُطبَّق الافتراضيات الخاصة بالتخطيط/التنسيق على حاسبة السمات:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

استخدم هذا لأعراف المشروع ككل، والرموز/الخانات للقيم البصرية.

---

## RTL والخصائص المنطقية

تستخدم كل قواعد التباعد والتموضع خصائص منطقية (`margin-inline-start`، `padding-block-end`، `inset-inline-end`، ...). ورقة الأنماط نفسها تقود LTR وRTL؛ يأتي اتجاه الكتابة من المستند (`dir`) وترثه البوابة. لا تُضمِّن ملفات السمات وقواعد المكوّنات اليسار/اليمين بشكل صريح.

---

## نقطة وصل السمات

السمة هي كتلة من تجاوزات الرموز محكومة بـ `data-hx-theme`. لأن الخانات تقرأ الرموز بشكل كسول، فإن تبديل السمة يُعيد تلوين كل مكوّن دون إعادة عرض React. انظر [Theming](/components/theming) للسمات المدمجة، وهيكل السمة المخصّصة، و`HxThemeContext`.

---

## مزالق

- لا تستخدم `!important`؛ فطبقة التسلسل تمنح قواعدك غير الطبّقية الأولوية أصلًا.
- لا تعتمد على بنية DOM الداخلية (الأصناف، عمق التداخل)؛ استهدف سمات البيانات بدلًا من ذلك.
- تُحجَب خصائص الاختصار `paddingY` / `marginY` حيث يعلن مكوّن عن افتراضيات علوية/سفلية خاصة به — استخدم `paddingT` مع `paddingB` في `HxBox`.
- ملفات رموز السمات تتجاوز القيم فقط؛ إذا ضمّن مكوّن قيمة حرفية خارج `variables/`، فلا تستطيع السمة الوصول إليها. أبلِغ عن هذه التسريبات بدلًا من ترقيعها لكل سمة.


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
