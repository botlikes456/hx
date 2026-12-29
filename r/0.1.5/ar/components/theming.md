# السمات

كل الألوان في مكوّنات hx هي خصائص CSS مخصّصة معلنة على `div[data-hx-root]` و`div[data-hx-portal-root]`. السمة ليست سوى مجموعة قيم لتلك الخصائص، تُفعَّل بواسطة السمة `data-hx-theme` على العناصر الجذرية. لا يوجد CSS-in-JS ولا حساب تنسيق في زمن التشغيل — تبديل السمة يكتب سمة واحدة ويتبع كل شيء.

> **السمات المرفقة أمثلة لا بيان تصميم.** اللوحتان `dark` و`fresh` موجودتان لإثبات أن نظام الرموز يعمل من طرف إلى طرف. الرموز هي المنتج؛ عامل كل لون مشحون كعنصر مؤقت وأعد تنسيقه حسب ذوقك — اللوحة المخصّصة الكاملة هي ملف CSS واحد.

---

## السمات المدمجة

| الرمز | اللوحة | ملاحظات |
|------|---------|-------|
| `light` | الأساسية | الافتراضية؛ لا حاجة إلى ملف سمة، الرموز موجودة في `styles/variables/` |
| `dark` | «الغرافيت» | أسطح غرافيتية، لمسات بوزن 400، حبر داكن على تعبئات اللون المميز |
| `fresh` | «النعناع» | أساسي بلون البط البري، محايدات رمادية خضراء، أسطح شبه بيضاء |
| `system` | — | يتبع `prefers-color-scheme`، ويُحلّ إلى `light` أو `dark` |

### التبديل

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

تقبل `switchTo` أي سلسلة، لذا يعمل رمز سمة مخصّص بالطريقة نفسها. يُحدِّث التبديل سمة `data-hx-theme` على **كل** `div[data-hx-root]` و`div[data-hx-portal-root]` في المستند — بما في ذلك البوابات — دون إعادة عرض أي شيء. يُحفظ الاختيار في `localStorage` (المفتاح `HX-THEME`) ويتزامن عبر علامات تبويب المتصفح.

يمكن ضبط الافتراضي عامًّا:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

داخل شجرة React، تكشف `useHxTheme()` الطرق نفسها.

---

## سمات مخصّصة

ملف السمة هو ملف CSS بسيط محكوم بالسمة. انسخ `styles/variables/theme-dark.css` كهيكل واستبدل القيم:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

استورده في أي مكان بعد أنماط المكوّنات وبدّل: `HxThemeContext.switchTo('my-brand')`.

تجاوز فقط الرموز الطرفية التي تريد تغييرها — تتبع الرموز المشتقة تلقائيًا. مثلًا `--hx-border-color-hover` مشتق من `--hx-border-color-hover-primary`، وتُمزج ألوان حدود التعطيل/القراءة فقط من `--hx-border-color` + `--hx-text-color-disabled` في زمن التشغيل.

إذا كانت أسطحك داكنة، فارفع `--hx-opacity-muted` (الافتراضي في الفاتح هو `0.5`؛ ويأتي في الداكن `0.75`). تمتزج العتامة نحو أي سطح خلفها، لذا تصبح العناصر الباهتة عند السكون (أيقونات المسح في select / datetime-picker) غير مقروءة على الأسطح الداكنة ما لم تُرفع.

### تجاوزات الشجرة الفرعية

الرموز خصائص مخصّصة موروثة، لذا يمكنك إعادة تلبيس منطقة دون سمة:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

يلتقط كل عنصر hx داخل `aside.cool-region` هذه القيم. لاحظ أن `--hx-bg-color` يرسم أيضًا لوحة الجذر نفسها، لذا فإن تجاوزه على الجذر يُعيد تلوين السطح كله.

---

## مرجع الرموز

| المجموعة | الرموز |
|-------|--------|
| ألوان السمة ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`، `--hx-color-hover-{role}`، `--hx-color-focus-{role}`، `--hx-color-contrast-{role}`، `--hx-border-color-{role}`، `--hx-border-color-hover-{role}`، `--hx-border-color-focus-{role}` |
| الأسطح | `--hx-bg-color`، `-hover`، `-active`، `-disabled`، `-readonly`، `-empty-table-cell`، `-shade`، `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| النص | `--hx-text-color-strong`، `--hx-text-color`، `-placeholder`، `-assistant`، `-disabled`، `-readonly`، `-weekend` |
| الحدود | `--hx-border-color`، `-light`، `-fix` (مشتقة: `-atomic` / `-container` / `-disabled` / `-readonly`) |
| العتامة | `--hx-opacity-muted` |
| الخلفية (Backdrop) | `--hx-bg-color-backdrop`، `--hx-color-backdrop-contrast` |
| الظل | `--hx-color-box-shadow` (مشتق: `--hx-box-shadow`) |

رموز التباين لكل دور لون، وليست قيمة عامة واحدة — مثلًا يأتي warn بحبر داكن لأن الأبيض لا يصلح على الكهرماني. اختر تباين كل دور لتعبئته الخاصة.

---

## سمات البيانات

| السمة | تُضبط على | القيمة |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | رمز السمة المحلول (`"light"`، `"dark"`، أو رمز مخصّص) |

استخدمه لـ CSS الخاص بك المحكوم بالسمة:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## أمثلة حية

مكوّنات hx حقيقية تعمل في هذه الصفحة، أُعيد تنسيقها بالكامل بواسطة السمة النشطة. بدّل بين السمات المدمجة وشاهد كل لون يتبع — هذه هي واجهة `HxThemeContext.switchTo()` نفسها الموصوفة أعلاه، ويقودها العرض التوضيحي نفسه.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
